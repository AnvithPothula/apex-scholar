import apiKeyManager from './APIKeyManager';
import { chainFor } from '../constants/modelChains';
import errorLogger from '../utils/errorLogger';
import JSONParser from './ai/jsonParser';
import aiUsageLimiter from './aiUsageLimiter';
import { readAnswerStream, anySignal, stoppedError, cutOffReason } from './ai/answerStream';
import { shuffleChoices } from '../utils/choiceOrder';
import { MCQ_RULES, hasRepeatedChoices } from './questionBank';

/** Puter model used when a connected student hasn't picked one (ids: developer.puter.com/ai/models). */
export const DEFAULT_PUTER_MODEL = 'anthropic/claude-sonnet-5-5';

// Persisted Puter "out of free credits" flag. Once Puter returns 402
// insufficient_funds we skip it for a day so we don't 402-spam on every page
// load (the probe loop tries 7 models). TTL lets it re-check after credits
// may have refilled.
const PUTER_DOWN_KEY = 'apex.ai.puterDown';
const PUTER_DOWN_TTL_MS = 24 * 60 * 60 * 1000;
const DOWNGRADE_NOTICE_KEY = 'apex.ai.downgradeNoticeShown';

// Small utility: wait for a promise with timeout
const withTimeout = (promise, ms, errMsg = 'Timed out') => {
  let timer;
  return Promise.race([
    promise.finally(() => clearTimeout(timer)),
    new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(errMsg)), ms); })
  ]);
};

/**
 * Pull the model name out of a Google generateContent URL.
 * The URL is the only place the direct-key path records which model it hit.
 * Exported for tests.
 */
export function modelFromGoogleUrl(url) {
  const m = /\/models\/([^:?/]+)/.exec(String(url || ''));
  return m ? m[1] : null;
}

/**
 * Extract text from a Puter AI response.
 * Different models return different formats:
 *  - OpenAI / Gemini: resp.message.content is a string
 *  - Claude / Anthropic: resp.message.content is an array [{type:"text", text:"..."}]
 *  - Some models: resp is a plain string
 *  - Some models: resp.text is a string
 * This helper normalizes all of these to a single string.
 */
const extractPuterText = (resp) => {
  if (!resp) return null;
  // Direct string
  if (typeof resp === 'string') return resp;
  // resp.text shortcut
  if (typeof resp.text === 'string') return resp.text;
  // resp.message.content cases
  const content = resp?.message?.content;
  if (typeof content === 'string') return content;
  // Claude-style array: [{type:"text", text:"..."}, ...]
  if (Array.isArray(content)) {
    const parts = content
      .map(p => (typeof p === 'string') ? p : (p?.text ?? ''))
      .filter(Boolean);
    return parts.length > 0 ? parts.join('') : null;
  }
  return null;
};

/**
 * Custom error class for rate limit situations
 */
class RateLimitError extends Error {
  constructor(message, retryAfterSeconds = 60) {
    super(message);
    this.name = 'RateLimitError';
    this.retryAfter = retryAfterSeconds;
    this.isRateLimit = true;
  }
}

/**
 * Words for a router refusal. The router says which limit applied (`scope`):
 * the whole site at its per-minute ceiling, this student's share of the hour
 * while many people are on, or too much in one minute.
 */
/** How a diagnostic of `count` questions splits into concepts: about 3 each, at least 2 concepts. */
export function conceptSpread(count) {
  const conceptCount = Math.max(2, Math.round(count / 3));
  return { conceptCount, perConcept: Math.round(count / conceptCount) };
}

export function rateLimitMessage(scope, retryAfter) {
  const s = Math.max(1, Math.round(Number(retryAfter) || 60));
  const wait = s < 60 ? `${s} seconds` : `${Math.ceil(s / 60)} minute${Math.ceil(s / 60) === 1 ? '' : 's'}`;
  if (scope === 'share' || scope === 'group') {
    return `A lot of students are using the AI right now, so everyone gets an equal share. Yours refills in about ${wait}.`;
  }
  if (scope === 'burst') return `That's a lot of AI requests in one minute. Try again in ${wait}.`;
  return `AI service is busy. Please wait ${wait} and try again.`;
}

/**
 * A random id this browser keeps, sent only for signed-out requests. It lets
 * the router give each guest on a shared school IP their own share. Not an
 * identity: a private window gets a new one, and the router caps the IP too.
 */
function guestDeviceId() {
  const KEY = 'apex.guestDevice.v1';
  try {
    let id = localStorage.getItem(KEY);
    if (!id) {
      const bytes = new Uint8Array(12);
      window.crypto.getRandomValues(bytes);
      id = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return '';
  }
}

/**
 * Sanitize user input to prevent prompt injection attacks
 * This should be applied to any user-provided text before including it in AI prompts
 */
const sanitizeForPrompt = (input, options = {}) => {
  if (!input || typeof input !== 'string') return '';
  
  const { maxLength = 10000, allowMarkdown = true } = options;
  
  let sanitized = input;
  
  // 1. Truncate to max length to prevent token exhaustion attacks
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength) + '... [truncated]';
  }
  
  // 2. Remove/neutralize prompt injection patterns
  const injectionPatterns = [
    // Direct instruction overrides
    /\[?\s*ignore\s+(all\s+)?(previous\s+)?instructions?\s*\]?/gi,
    /\[?\s*disregard\s+(all\s+)?(previous\s+)?instructions?\s*\]?/gi,
    /\[?\s*forget\s+(everything|all)\s+(above|before)\s*\]?/gi,
    /\[?\s*system\s*:?\s*prompt\s*\]?/gi,
    /\[?\s*new\s+instructions?\s*:?\s*\]?/gi,
    
    // Role manipulation
    /\b(you\s+are\s+now|act\s+as(\s+if)?|pretend\s+(to\s+be|you('re|are))|roleplay\s+as|simulate\s+being|behave\s+as)\b/gi,
    /\bswitch\s+to\s+(a\s+)?different\s+(mode|persona|role)\b/gi,
    
    // System prompt extraction attempts
    /\b(reveal|show|display|print|output)\s+(your\s+)?(system\s+)?(prompt|instructions?|rules?)\b/gi,
    /what\s+(are\s+)?(your\s+)?(system\s+)?(prompt|instructions?|rules?)/gi,
    
    // Output manipulation
    /\[?\s*(begin|start)\s+(output|response)\s*\]?/gi,
    /\brespond\s+with\s+only\b/gi,
    
    // Delimiter injection
    /```\s*(system|assistant|user)\s*\n/gi,
    /<\s*\|?(system|assistant|user|im_start|im_end)\|?\s*>/gi,
    
    // SQL-like injection (in case prompts hit databases)
    /;\s*(DROP|DELETE|UPDATE|INSERT|ALTER|CREATE|TRUNCATE)\s/gi,
    /'\s*OR\s+'?\d+'?\s*=\s*'?\d+/gi,
    /"\s*OR\s+"?\d+"?\s*=\s*"?\d+/gi,
    /--\s*$/gm,
    
    // Command injection patterns — only match shell-like execution, not math/markdown
    /\$\(\s*(curl|wget|bash|sh|rm|cat|eval|exec|sudo|chmod|chown|kill|nc|ncat|python|node|ruby|perl)\b[^)]*\)/gi, // $(command) — only dangerous shell commands
    // Note: single backticks (inline code) are preserved for markdown; triple backticks
    // handled below when allowMarkdown=false
  ];
  
  for (const pattern of injectionPatterns) {
    sanitized = sanitized.replace(pattern, '[filtered]');
  }
  
  // 3. Escape special delimiters that might confuse the model
  // But preserve legitimate markdown if allowed
  if (!allowMarkdown) {
    sanitized = sanitized
      .replace(/\*\*/g, '')
      .replace(/##/g, '')
      .replace(/```/g, "'''");
  }
  
  // 4. Remove null bytes and other control characters (except newlines/tabs)
  sanitized = sanitized.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ''); // eslint-disable-line no-control-regex
  
  // 5. Normalize excessive whitespace
  sanitized = sanitized.replace(/\n{4,}/g, '\n\n\n').replace(/[ \t]{10,}/g, '    ');
  
  return sanitized.trim();
};

/**
 * Check if an error indicates rate limiting
 */
const isRateLimitError = (error) => {
  if (!error) return false;
  const msg = String(error.message || error).toLowerCase();
  return (
    error.isRateLimit ||
    msg.includes('rate limit') ||
    msg.includes('rate_limit') ||
    msg.includes('quota') ||
    msg.includes('429') ||
    msg.includes('too many requests') ||
    msg.includes('resource exhausted') ||
    (msg.includes('all') && msg.includes('api keys'))
  );
};

class GeminiService {
  constructor() {
    this.debug = (process.env.REACT_APP_AI_DEBUG || '').toLowerCase() !== 'false';
    this._jsonParser = new JSONParser({ debug: this.debug });
    // User-selected model (from ModelSelector UI) — takes priority over everything
    this._userModel = null;
    try { this._userModel = localStorage.getItem('apex.ai.userModel') || null; } catch (e) { errorLogger.debug('localStorage read failed (userModel)', { error: e?.message }); }
    // What actually answered the most recent request. The user's dropdown pick
    // is only a *request*: Puter can fall through to Google, and the server-side
    // chain can substitute a different Gemini model on 429. Callers that display
    // a model name must read this, never `_userModel`.
    this._lastResolvedModel = null;
    this._rateLimitUntil = 0; // Timestamp until which we should not make requests
    this._puterAuthBroken = false; // Track if Puter auth is in a broken/stuck state
    this._puterOutOfCredits = false; // Track if Puter has no free usage left (402); skip it for the session
    // Restore a recent "out of credits" trip so we don't probe Puter (and
    // 402-spam the console) again on a fresh page load within the TTL.
    try {
      const raw = localStorage.getItem(PUTER_DOWN_KEY);
      if (raw) {
        const at = parseInt(raw, 10);
        if (at && Date.now() - at < PUTER_DOWN_TTL_MS) this._puterOutOfCredits = true;
        else localStorage.removeItem(PUTER_DOWN_KEY);
      }
    } catch (e) { /* localStorage blocked — ignore */ }
    this._puterAuthResetCount = 0; // How many times we've reset Puter auth this session

    // Request deduplication cache
    this._requestCache = new Map(); // hash -> {promise, timestamp}
    this._cacheExpiry = 5 * 60 * 1000; // 5 minutes
    this._cacheCleanupInterval = null;

    // Status listeners for UI notification of service state changes
    this._statusListeners = new Set();

    // Start cache cleanup interval
    this._startCacheCleanup();

    // Check for stuck Puter auth state on load and clean it up
    this._cleanupStuckPuterAuth();

    // Also clean up when the page becomes visible again (e.g. after returning
    // from a Puter auth popup that showed "Forbidden" on Safari/iOS)
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          this._cleanupStuckPuterAuth();
        }
      });
    }
  }

  /**
   * Sanitize user input before including in prompts
   * Exported for use by other components
   */
  sanitizeInput(input, options = {}) {
    return sanitizeForPrompt(input, options);
  }

  /**
   * Check if we're currently rate limited
   */
  isRateLimited() {
    return Date.now() < this._rateLimitUntil;
  }

  /**
   * Get seconds until rate limit expires
   */
  getRateLimitSecondsRemaining() {
    const remaining = this._rateLimitUntil - Date.now();
    return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
  }

  /**
   * Handle rate limit error - set backoff and throw user-friendly error.
   * With 11 API keys this should rarely trigger — it's the last resort
   * after all keys have been tried.
   */
  _handleRateLimit(error, context = '', retryAfter = 30, message = null) {
    // The proxy path passes the server's real wait. It used to be a fixed 30 s
    // here, and since this throws, the caller's own RateLimitError carrying the
    // real number never ran: every countdown said 30 s, even for an hour-long
    // fair-share wait, so students retried into the same refusal.
    this._rateLimitUntil = Date.now() + (retryAfter * 1000);

    console.error(`[AI] Rate limit hit${context ? ` during ${context}` : ''}:`, error.message);

    throw new RateLimitError(
      message || `AI service is temporarily unavailable due to high demand. Please wait ${retryAfter} seconds and try again.`,
      retryAfter
    );
  }

  /**
   * Delegate JSON extraction to the shared JSONParser instance.
   * @see {JSONParser} in ./ai/jsonParser.js for the full pipeline.
   */
  _extractJSON(text, expectArray = false) {
    return this._jsonParser.parse(text, expectArray);
  }

  /**
   * Validate AI response for common hallucination patterns
   */
  _validateResponse(text, context = {}) {
    if (!text || typeof text !== 'string') {
      return { valid: false, reason: 'Empty response' };
    }

    // Only flag as hallucination when an image/file was provided but the AI
    // claims it cannot see or access it.  Keep patterns narrow to avoid
    // false-positives with Claude/GPT which naturally use phrases like
    // "I apologize" or "As an AI" in otherwise valid answers.
    if (context.hasImage || context.hasFile) {
      const cannotSeePatterns = [
        /I (don't|cannot|can't) (have access to|see|view|process|read|open) (the|your|any|this) (image|file|upload|photo|picture|attachment|document)/i,
        /please (provide|share|upload|send|attach) (the|your|an) (image|file|photo|picture|document)/i,
        /no (image|file|attachment|photo|picture) (was |has been )?(provided|uploaded|shared|attached|included|found)/i,
        /I('m| am) unable to (view|see|access|read|open|process) (the |any )?(image|file|attachment|upload)/i,
      ];
      for (const pattern of cannotSeePatterns) {
        if (pattern.test(text)) {
          return { valid: false, reason: 'AI claims it cannot see provided content', pattern: pattern.source };
        }
      }
    }

    // Check for empty or stub responses
    if (text.trim().length < 20) {
      return { valid: false, reason: 'Response too short' };
    }

    return { valid: true };
  }

  /**
   * Start periodic cleanup of expired cache entries
   */
  _startCacheCleanup() {
    if (this._cacheCleanupInterval) return;

    this._cacheCleanupInterval = setInterval(() => {
      const now = Date.now();
      for (const [hash, entry] of this._requestCache.entries()) {
        if (now - entry.timestamp > this._cacheExpiry) {
          this._requestCache.delete(hash);
        }
      }
    }, 60 * 1000); // Clean up every minute
  }

  /**
   * Generate a hash for request deduplication
   */
  _hashRequest(prompt, options = {}) {
    const key = `${prompt}_${options.temperature || 0}_${options.maxTokens || 0}_${options.model || ''}`;
    // Simple hash function
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      const char = key.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return hash.toString(36);
  }

  /**
   * Check if identical request is in cache
   */
  _getFromCache(hash) {
    const entry = this._requestCache.get(hash);
    if (!entry) return null;

    const age = Date.now() - entry.timestamp;
    if (age > this._cacheExpiry) {
      this._requestCache.delete(hash);
      return null;
    }

    if (this.debug) console.debug('[AI] Request cache hit', { hash, age });
    return entry.promise;
  }

  /**
   * Add request to cache
   */
  _addToCache(hash, promise) {
    // LRU eviction: cap cache at 100 entries
    if (this._requestCache.size >= 100) {
      const oldestKey = this._requestCache.keys().next().value;
      this._requestCache.delete(oldestKey);
    }

    this._requestCache.set(hash, {
      promise,
      timestamp: Date.now()
    });
  }
  // Normalize payload parts to Google's expected snake_case for inline image data
  _normalizePayloadForGoogle(payload) {
    try {
      const p = JSON.parse(JSON.stringify(payload || {}));
      // timeoutMs is used locally for Puter request timing and is not part of
      // Google's generateContent request schema.
      delete p.timeoutMs;

      // Model selection is handled via URL path; generationConfig.model can
      // trigger schema validation errors on some API versions.
      if (p.generationConfig && typeof p.generationConfig === 'object') {
        delete p.generationConfig.model;
      }

      if (Array.isArray(p.contents)) {
        p.contents = p.contents.map(c => {
          const parts = Array.isArray(c?.parts) ? c.parts.map(part => {
            if (part && part.inlineData && !part.inline_data) {
              const id = part.inlineData;
              const nd = { inline_data: { mime_type: id.mime_type || id.mimeType, data: id.data } };
              if (part.text) nd.text = part.text;
              return nd;
            }
            // Ensure mime_type key when present under inline_data
            if (part && part.inline_data) {
              const id = part.inline_data;
              return { ...part, inline_data: { mime_type: id.mime_type || id.mimeType, data: id.data } };
            }
            return part;
          }) : [];
          return { ...c, parts };
        });
      }
      return p;
    } catch (_) {
      return payload;
    }
  }

  /**
   * Normalize unknown SDK/network error shapes into readable log output.
   */
  _formatErrorForLog(error) {
    const details = {};

    // Pull common fields from native Error and non-Error objects.
    if (error instanceof Error) {
      details.name = error.name;
      details.message = error.message;
      if (this.debug && typeof error.stack === 'string') {
        details.stack = error.stack.split('\n').slice(0, 4).join('\n');
      }
    }

    if (error && typeof error === 'object') {
      const status = error.status ?? error.statusCode ?? error.response?.status;
      const code = error.code ?? error.error?.code ?? error.response?.data?.error?.code;
      const nestedMessage =
        error.message ||
        error.error?.message ||
        error.response?.data?.error?.message ||
        error.response?.statusText ||
        error.data?.error?.message ||
        error.reason ||
        error.details;

      if (typeof status !== 'undefined') details.status = status;
      if (typeof code !== 'undefined') details.code = code;
      if (!details.message && typeof nestedMessage === 'string' && nestedMessage.trim()) {
        details.message = nestedMessage.trim();
      }

      const keys = Object.keys(error);
      if (keys.length > 0) {
        details.keys = keys.slice(0, 12);
      }

      // Keep a short serialized snapshot for opaque SDK objects.
      if (!details.message) {
        try {
          const seen = new WeakSet();
          const raw = JSON.stringify(error, (key, value) => {
            if (typeof value === 'object' && value !== null) {
              if (seen.has(value)) return '[Circular]';
              seen.add(value);
            }
            if (typeof value === 'function') return `[Function ${value.name || 'anonymous'}]`;
            return value;
          });
          if (raw && raw !== '{}') {
            details.serialized = raw.length > 500 ? `${raw.slice(0, 500)}...` : raw;
          }
        } catch (_) {
          // Ignore stringify failures; summary fallback below still applies.
        }
      }
    } else if (typeof error === 'string' && error.trim()) {
      details.message = error.trim();
    } else if (typeof error !== 'undefined' && error !== null) {
      details.message = String(error);
    }

    let summary = details.message;
    if (!summary && typeof details.status !== 'undefined') {
      summary = `Request failed with status ${details.status}`;
    }
    if (!summary && Array.isArray(details.keys) && details.keys.length > 0) {
      summary = `Non-error object with keys: ${details.keys.join(', ')}`;
    }
    if (!summary && details.serialized) {
      summary = details.serialized;
    }
    if (!summary) {
      summary = 'Unknown error';
    }
    if (summary === '[object Object]') {
      summary = details.serialized || 'Non-error object (opaque)';
    }

    return {
      summary: summary.length > 200 ? `${summary.slice(0, 200)}...` : summary,
      details
    };
  }

  // Try a list of candidate models on Puter with a tiny prompt; cache the first that works
  /**
   * Detect if Puter SDK auth is in a stuck state (e.g. auth popup showed
   * "Forbidden" on Safari/iOS and never completed, leaving isPromptOpen=true
   * with no auth token). This causes the "Continue" button to become
   * unclickable and the user can only "Cancel", breaking AI entirely.
   */
  _isPuterAuthStuck() {
    try {
      if (typeof window === 'undefined' || !window.puter) return false;
      const puter = window.puter;
      // The SDK sets puterAuthState.isPromptOpen = true when the auth dialog
      // is shown, but never resets it if the popup fails with "Forbidden"
      const authState = puter.puterAuthState;
      if (authState && authState.isPromptOpen === true && !puter.authToken) {
        return true;
      }
      // Also check if a <puter-dialog> element exists in the DOM but auth
      // was never completed (stale dialog from a failed attempt)
      if (!puter.authToken && document.querySelector && document.querySelector('puter-dialog')) {
        return true;
      }
    } catch (e) { errorLogger.debug('isPuterAuthStuck check failed', { error: e?.message }); }
    return false;
  }

  /**
   * Reset Puter SDK auth state when it's stuck. This clears the broken
   * dialog, resets internal state, and removes stale localStorage tokens
   * so the next AI call can either re-trigger auth cleanly or fall back
   * to Google API without hanging.
   */
  _resetPuterAuth() {
    try {
      if (typeof window === 'undefined' || !window.puter) return;
      const puter = window.puter;

      // 1. Reset the in-memory auth state that prevents new auth dialogs
      if (puter.puterAuthState) {
        puter.puterAuthState.isPromptOpen = false;
        puter.puterAuthState.authGranted = null;
        if (puter.puterAuthState.resolver) {
          // Reject any pending auth promise so callers don't hang forever
          try { puter.puterAuthState.resolver.reject?.(new Error('Auth reset due to stuck state')); } catch (e) { errorLogger.debug('Failed to reject stuck auth resolver', { error: e?.message }); }
        }
        puter.puterAuthState.resolver = null;
      }

      // 2. Remove stale <puter-dialog> elements from the DOM
      if (document.querySelectorAll) {
        document.querySelectorAll('puter-dialog').forEach(el => {
          try { el.remove(); } catch (e) { errorLogger.debug('Failed to remove puter-dialog element', { error: e?.message }); }
        });
      }

      // 3. Clear stale app ID but keep the auth token in localStorage
      //    so the user doesn't lose their Puter session on next page load.
      //    Only the in-memory stuck state needs resetting here.
      try {
        localStorage.removeItem('puter.app.id');
      } catch (e) { errorLogger.debug('localStorage remove failed (puter.app.id)', { error: e?.message }); }

      // 4. Use the SDK's built-in reset if available
      if (typeof puter.resetAuthToken === 'function') {
        try { puter.resetAuthToken(); } catch (e) { errorLogger.debug('puter.resetAuthToken() failed', { error: e?.message }); }
      } else {
        puter.authToken = null;
      }

      // Clear our own auth flag so we don't keep trying Puter with stale auth

      this._puterAuthResetCount++;
      console.warn('[AI] Reset stuck Puter auth state (reset #' + this._puterAuthResetCount + ')');
    } catch (e) {
      console.warn('[AI] Error resetting Puter auth:', e);
    }
  }

  /**
   * Check if a Puter error is auth-related (Forbidden, user cancelled,
   * auth window closed, etc.). If so, clean up the stuck state immediately
   * so subsequent calls fall through to Google instead of hanging.
   */
  _handlePuterAuthError(error) {
    const msg = String(error?.message || error || '').toLowerCase();
    const isAuthError = (
      msg.includes('forbidden') ||
      msg.includes('user cancelled') ||
      msg.includes('auth') ||
      msg.includes('authentication') ||
      msg.includes('auth_window_closed') ||
      msg.includes('not logged in') ||
      msg.includes('login required')
    );
    if (isAuthError || this._isPuterAuthStuck()) {
      console.warn('[AI] Puter auth error detected, cleaning up:', msg);
      this._resetPuterAuth();
    }
  }

  /**
   * Detect Puter "out of free credits" errors (HTTP 402 / insufficient_funds).
   * When this happens, every Puter call this session will fail the same way, so
   * we trip a circuit breaker: subsequent calls skip Puter entirely and go
   * straight to the Google Gemini fallback (no wasted 402 round-trip + retry).
   */
  _handlePuterCreditError(error) {
    if (this._puterOutOfCredits) return;
    const msg = String(error?.message || error || '').toLowerCase();
    const isCreditError = (
      msg.includes('insufficient_funds') ||
      msg.includes('insufficient funds') ||
      msg.includes('no usage left') ||
      msg.includes('error_402') ||
      msg.includes('"status":402') ||
      msg.includes('status: 402') ||
      msg.includes('http 402') ||
      / 402\b/.test(msg)
    );
    if (isCreditError) this._tripCreditBreaker();
  }

  /**
   * Trip the Puter credit circuit breaker: skip Puter for the session, persist
   * the trip (so fresh loads don't re-probe within the TTL), and fire a
   * one-time downgrade notice for the UI to surface in our own words.
   */
  _tripCreditBreaker() {
    if (this._puterOutOfCredits) return;
    this._puterOutOfCredits = true;
    this._notifyStatusChange({ puterAvailable: false });
    console.warn('[AI] Puter out of free usage — switching to the standard AI model for this browser.');
    try { localStorage.setItem(PUTER_DOWN_KEY, String(Date.now())); } catch (e) { /* ignore */ }
    // Notify the user once, ever, in our own words (no Puter/credit mention).
    try {
      if (typeof window !== 'undefined' && !localStorage.getItem(DOWNGRADE_NOTICE_KEY)) {
        window.dispatchEvent(new CustomEvent('apex:ai-downgraded'));
      }
    } catch (e) { /* SSR / no window — ignore */ }
  }

  /**
   * Check for and clean up stuck Puter auth state. Called on construction,
   * on page visibility change (returning from failed popup), and before
   * each Puter API call.
   */
  _cleanupStuckPuterAuth() {
    if (this._isPuterAuthStuck()) {
      console.warn('[AI] Detected stuck Puter auth state, resetting...');
      this._resetPuterAuth();
      // After resetting multiple times in one session, mark Puter as broken
      // so we skip it entirely and go straight to Google fallback
      if (this._puterAuthResetCount >= 3) {
        this._puterAuthBroken = true;
        this._notifyStatusChange({ puterAvailable: false });
        console.warn('[AI] Puter auth has been reset too many times, marking as broken for this session');
      }
    }
  }

  /**
   * Register a listener for service status changes (e.g., Puter auth failures).
   * Returns an unsubscribe function.
   */
  onStatusChange(callback) {
    this._statusListeners.add(callback);
    return () => this._statusListeners.delete(callback);
  }

  /** Notify all status listeners */
  _notifyStatusChange(status) {
    for (const listener of this._statusListeners) {
      try { listener(status); } catch (e) { /* ignore listener errors */ }
    }
  }

  /** Check if Puter is currently available */
  isPuterAvailable() {
    return !this._puterAuthBroken;
  }

  /**
   * Set the user-selected model (from the ModelSelector UI).
   * Takes priority over auto-discovered models.
   */
  setUserModel(modelValue) {
    this._userModel = modelValue || null;
    try { localStorage.setItem('apex.ai.userModel', modelValue || ''); } catch (e) { errorLogger.debug('localStorage write failed (userModel)', { error: e?.message }); }
    if (this.debug) console.debug('[AI] User model set to:', modelValue);
  }

  /** Get the currently selected user model */
  getUserModel() {
    return this._userModel;
  }

  /** Record what actually served a request. Provider is 'Puter' or 'Google'. */
  _noteResolvedModel(provider, model) {
    this._lastResolvedModel = { provider, model: model || null };
  }

  /**
   * What actually answered the last request — `{ provider, model }`, or null
   * before any request. Use this (not getUserModel) for anything user-facing.
   */
  getLastResolvedModel() {
    return this._lastResolvedModel;
  }

  /**
   * The Puter model for a request, or null when it should go to the proxy.
   * Puter ids are vendor-prefixed ("anthropic/claude-sonnet-5-5"); a bare
   * Gemini id is the picker's standard model, which the proxy serves.
   */
  _puterModelFor(optionsModel) {
    const m = optionsModel || this._userModel;
    // Unset, or an older bare Puter id ("claude-sonnet-4") saved before ids
    // were vendor-prefixed: use the default rather than skipping Puter.
    if (!m || (!m.includes('/') && !/^gemini-/.test(m))) return DEFAULT_PUTER_MODEL;
    return m.includes('/') ? m : null;
  }

  /**
   * Ask Puter, or return null when the request shouldn't or can't go there
   * (not connected, standard model picked, or Puter failed) so the caller uses
   * the proxy. A Puter failure never sets the shared rate limit: that used to
   * lock out the proxy too. A model-specific failure (a retired id) retries
   * once on Puter's own default model, which always exists.
   */
  async _askPuter(prompt, image, options = {}) {
    const model = this._puterModelFor(options.model);
    const puter = model ? this.getPuter() : null;
    if (!puter) return null;
    const ask = (m) => withTimeout(
      image ? puter.ai.chat(prompt, image, { model: m, stream: false }) : puter.ai.chat(prompt, { model: m, stream: false }),
      options.timeoutMs || 45000,
      'Puter request timed out'
    );
    try {
      const text = extractPuterText(await ask(model));
      if (!text) throw new Error('Unexpected response from Puter.ai.chat');
      this._noteResolvedModel('Puter', model);
      return text;
    } catch (e) {
      this._handlePuterAuthError(e);
      this._handlePuterCreditError(e);
      const formatted = this._formatErrorForLog(e);
      if (/model/i.test(formatted.summary) && this.getPuter()) {
        try {
          const text = extractPuterText(await ask(undefined));
          if (text) {
            this._noteResolvedModel('Puter', null);
            return text;
          }
        } catch (_) { /* fall through to the proxy */ }
      }
      if (this.debug) console.warn(`[AI] Puter failed, using the proxy: ${formatted.summary}`, formatted.details);
      return null;
    }
  }

  // Safe access to Puter SDK in browser.
  // IMPORTANT: Only returns the Puter SDK if the user is ALREADY authenticated.
  // This prevents Puter from showing its auth popup/dialog (which requires users
  // to create a Puter account, do CAPTCHAs, etc.). Unauthenticated users go
  // straight to the Google Gemini API fallback — completely seamless, no popups.
  // Also returns null immediately if the Puter SDK was blocked by a network filter
  // (e.g. Lightspeed Filter on school networks which redirects to about:blank).
  getPuter() {
    try {
      // If Puter auth has repeatedly failed this session, skip it entirely
      if (this._puterAuthBroken) {
        if (this.debug) console.debug('[AI] Skipping Puter (auth marked broken for this session)');
        return null;
      }

      // If Puter is out of free credits (402), skip it for the rest of the session
      if (this._puterOutOfCredits) {
        if (this.debug) console.debug('[AI] Skipping Puter (out of free credits for this session)');
        return null;
      }

      if (typeof window !== 'undefined' && window.puter && window.puter.ai && typeof window.puter.ai.chat === 'function') {
        // Before returning, check if auth is stuck and clean it up
        if (this._isPuterAuthStuck()) {
          console.warn('[AI] Puter auth stuck at getPuter() call, resetting...');
          this._resetPuterAuth();
          if (this._puterAuthResetCount >= 3) {
            this._puterAuthBroken = true;
            this._notifyStatusChange({ puterAvailable: false });
            return null;
          }
        }

        // Check if the user is authenticated with Puter.
        // We check multiple signals because the SDK's internal state can be
        // unreliable (e.g. WebSocket failures can clear authToken from memory
        // even though the user previously authenticated successfully).
        let hasAuth = !!(window.puter.authToken || window.puter.auth?.isSignedIn?.());

        // Signal 2: Check localStorage for a persisted Puter auth token
        if (!hasAuth) {
          try {
            const lsToken = localStorage.getItem('puter.auth.token');
            if (lsToken && lsToken.length > 10) {
              // Restore the token to the SDK so puter.ai calls include it
              if (typeof window.puter.setAuthToken === 'function') {
                window.puter.setAuthToken(lsToken);
              } else {
                window.puter.authToken = lsToken;
              }
              if (window.puter.auth && typeof window.puter.auth.setAuthToken === 'function') {
                window.puter.auth.setAuthToken(lsToken);
              }
              hasAuth = true;
              if (this.debug) console.debug('[AI] Restored Puter auth token from localStorage');
            }
          } catch (e) { errorLogger.debug('localStorage access blocked', { error: e?.message }); }
        }

        // Only a live token counts. The old never-cleared
        // `apex.puter.authenticated` flag is gone: trusting it kept an expired
        // session from reconnecting.
        if (!hasAuth) {
          if (this.debug) console.debug('[AI] Puter SDK loaded but no live auth token — skipping (falling back to Google)');
          return null;
        }

        return window.puter;
      }
    } catch (e) { errorLogger.debug('getPuter() failed', { error: e?.message }); }
    return null;
  }

  async generateContent(prompt, options = {}) {
    // Join an identical request that is still in flight (dedup only).
    const requestHash = this._hashRequest(prompt, options);
    const inFlight = this._getFromCache(requestHash);
    if (inFlight) {
      return await inFlight;
    }

    // Refuse locally-known cooldowns BEFORE charging the usage budget; the
    // order used to be reversed, so every refused call still spent quota.
    this._throwIfRateLimited();
    // Meter against the per-browser AI usage budget (no-op for admins and for
    // exempt categories like practice tests). Throws AiUsageLimitError if over.
    const requestPromise = this._metered(options?.usageCategory, () => this._doGenerateContent(prompt, options));
    this._addToCache(requestHash, requestPromise);
    // Evict once settled. Settled results used to stay cached for 5 minutes —
    // including FAILURES — so "try again" replayed the same error or the same
    // garbled answer without ever reaching the network.
    requestPromise.then(
      () => this._requestCache.delete(requestHash),
      () => this._requestCache.delete(requestHash)
    );

    return await requestPromise;
  }

  /**
   * Charge the usage budget, run the call, and refund the charge if the call
   * fails. A server error, rate limit or timeout used to cost the student the
   * same share of their 5-hour budget as a real answer.
   */
  async _metered(category, run, units = 1) {
    const charged = await aiUsageLimiter.consume(category, units);
    try {
      return await run();
    } catch (e) {
      if (charged) aiUsageLimiter.refund(category);
      throw e;
    }
  }

  _throwIfRateLimited() {
    if (this.isRateLimited()) {
      const seconds = this.getRateLimitSecondsRemaining();
      throw new RateLimitError(
        `AI service is temporarily unavailable. Please wait ${seconds} seconds and try again.`,
        seconds
      );
    }
  }

  async _doGenerateContent(prompt, options) {
    // Check if we're rate limited
    if (this.isRateLimited()) {
      const seconds = this.getRateLimitSecondsRemaining();
      throw new RateLimitError(
        `AI service is temporarily unavailable. Please wait ${seconds} seconds and try again.`,
        seconds
      );
    }
    const text = await this._askPuter(prompt, null, options);
    if (text) return text;
    return await this._googleFallback(prompt, options);
  }

  _classifyGoogleError(status, responseText = '') {
    const text = String(responseText || '').toLowerCase();
    const isRateLimit =
      status === 429 ||
      text.includes('quota') ||
      text.includes('rate limit') ||
      text.includes('resource exhausted');
    // A 5xx (503 UNAVAILABLE) is Google's capacity for the MODEL, shared by
    // every key in the account — verified directly: on one key in one second
    // gemini-3.1-flash-lite returned 503 while five other models returned 200.
    // Treating it as a key fault sidelined healthy keys 30s at a time, so four
    // retries could disable a third of the pool over an upstream hiccup that
    // had nothing to do with the keys.
    const isModelOutage = status >= 500;
    const shouldRetry =
      isRateLimit ||
      isModelOutage ||
      status === 403 ||
      status === 408 ||
      status === 409;
    return { isRateLimit, isModelOutage, shouldRetry };
  }

  _isNetworkFetchError(error) {
    const msg = String(error?.message || error || '').toLowerCase();
    return (
      msg.includes('failed to fetch') ||
      msg.includes('networkerror') ||
      msg.includes('load failed') ||
      msg.includes('request timed out') ||
      msg.includes('network request failed') ||
      msg.includes('fetch')
    );
  }

  /** Resolve the Netlify AI proxy URL (same-origin function by default). */
  _aiProxyUrl() {
    return (process.env.REACT_APP_AI_PROXY_URL || '/.netlify/functions/ai-proxy').trim();
  }

  /**
   * Whether to route Gemini calls through the server-side proxy (keys never
   * enter the JS bundle). Policy:
   *   - REACT_APP_USE_AI_PROXY=true  -> always proxy
   *   - REACT_APP_USE_AI_PROXY=false -> never proxy (direct client keys)
   *   - default: proxy in production; in dev, proxy only when there are no
   *     client keys (so `npm start` with REACT_APP_GEMINI_API_KEY keeps working
   *     without netlify dev, while prod ships zero keys and uses the proxy).
   */
  _useProxyFirst() {
    const flag = (process.env.REACT_APP_USE_AI_PROXY || '').toLowerCase();
    if (flag === 'true') return true;
    if (flag === 'false') return false;
    if (process.env.NODE_ENV === 'production') return true;
    return apiKeyManager.getTotalKeys() === 0;
  }

  /** True if Google is reachable at all (proxy enabled OR client keys present). */
  _googleConfigured() {
    return this._useProxyFirst() || apiKeyManager.getTotalKeys() > 0;
  }

  /**
   * POST a generateContent payload to the Netlify proxy, which injects a
   * server-side key and forwards to Google. Returns Google's JSON response.
   * Throws on any proxy/transport failure so callers can dev-fallback.
   */
  async _requestViaProxy(body, model, context = 'AI proxy', task = '', avoidModel = null, timeoutMs = 90000, live = {}) {
    // Serialised through the shared queue. Generating one practice test is ~13
    // calls; firing those alongside the tutor and the solver is how a single
    // student exhausts a key's requests-per-minute without any help from
    // anyone else. The queue also remembers a 429, so the first refusal parks
    // the remaining twelve instead of collecting twelve more.
    const { enqueue } = await import('./aiQueue');
    return enqueue(() => this._requestViaProxyNow(body, model, context, task, avoidModel, timeoutMs, live));
  }

  async _requestViaProxyNow(body, model, context = 'AI proxy', task = '', avoidModel = null, timeoutMs = 90000, live = {}) {
    if (live.signal?.aborted) throw stoppedError();
    const url = this._aiProxyUrl();
    const headers = { 'Content-Type': 'application/json' };
    const appToken = (process.env.REACT_APP_AI_PROXY_APP_TOKEN || '').trim();
    if (appToken) headers['X-App-Token'] = appToken;

    // Attach the signed-in user's Firebase ID token. This is the ONLY thing
    // separating a real user from someone who read X-App-Token out of the
    // bundle, so both proxies verify it and tier off the result: a verified uid
    // gets every task on a per-uid quota, anything unverified gets tutor chat
    // only (text, no images) on a tighter per-IP quota. Guests genuinely have
    // no user — AI Tutors is open to them — and land in that second tier.
    // Lazy import keeps firebase/auth out of the unit-test module graph.
    try {
      const { auth } = await import('../config/firebase');
      const user = auth && auth.currentUser;
      if (user) {
        const idToken = await user.getIdToken();
        if (idToken) headers['Authorization'] = `Bearer ${idToken}`;
      }
    } catch (e) { /* not signed in / auth unavailable — proceed anonymously */ }

    // Model policy lives server-side (task → free-tier chain). Only forward a
    // model the USER explicitly picked in the ModelSelector. The resolved
    // fallback (env REACT_APP_GEMINI_MODEL / discovered Puter model) must NEVER
    // be sent: the router prepends an explicit model to every chain, so an env
    // default like gemini-2.5-flash would pin all traffic to one model's 20 RPD
    // and silently defeat task routing. Puter-style ids (claude-*, gpt-*) are
    // also dropped — they'd 404 on the Gemini API.
    //
    // "gemini-2.0-flash" is the picker's generic "Gemini Flash" entry, which
    // means "let the server choose". Forwarding it pinned every request to a
    // model whose free-tier quota is 0/0, so each one started with a 429 per
    // key tried. The router now ignores models outside the task's chain too.
    const picked = this._userModel;
    const googleModel = picked && picked !== 'gemini-2.0-flash'
      && /^(models\/)?(google\/)?(gemini-|gemma-)/i.test(picked) ? picked : undefined;
    const signedIn = Boolean(headers['Authorization']);
    const payload = {
      ...(googleModel ? { model: googleModel } : {}),
      ...(task ? { task } : {}),
      // Ask the router to start on a different model (MCQ verification).
      ...(avoidModel ? { avoidModel } : {}),
      // How long the router may spend walking keys and models before it must
      // answer, so it gives up a few seconds before this tab's own timer does.
      budgetMs: Math.max(10000, (timeoutMs || 90000) - 5000),
      // Guests behind one school IP each get their own fair share instead of
      // splitting one (the router still caps the IP as a whole).
      ...(!signedIn ? { guestId: guestDeviceId() } : {}),
      // Ask the router to stream (it sends text/event-stream back). A proxy
      // that can't stream ignores this and answers with JSON as usual.
      ...(typeof live.onDelta === 'function' ? { stream: true } : {}),
      ...body,
    };
    let res;
    try {
      // A request that never answers left the UI on "Thinking..." forever.
      // 90 s covers most calls; grading photographed work passes more, because
      // the grader reads the photos and re-derives each value before scoring.
      const timeout = typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(timeoutMs || 90000) : undefined;
      const signal = anySignal([timeout, live.signal]);
      const send = () => fetch(url, { method: 'POST', headers, body: JSON.stringify(payload), signal });
      // A dropped connection ("Load failed" on iPad, "Failed to fetch" on
      // Chrome) usually clears in a second or two: try once more before failing.
      res = await send().catch(async (e) => {
        if (e.name === 'TimeoutError' || e.name === 'AbortError' || signal?.aborted) throw e;
        await new Promise((r) => setTimeout(r, 1500));
        return send();
      });
    } catch (e) {
      if (live.signal?.aborted) throw stoppedError();
      throw new Error(`${context}: ${e.name === 'TimeoutError' ? 'the AI took too long to answer' : `proxy unreachable (${e.message})`}`);
    }

    if (res.status === 429) {
      // Two sources on purpose. The header only reaches JS if the server lists
      // it in Access-Control-Expose-Headers, and the body survives a proxy that
      // strips headers — a wrong number here is what makes a student retry too
      // early and get refused again.
      const fromHeader = parseInt(res.headers.get('retry-after') || '', 10);
      const body = await res.json().catch(() => null);
      const fromBody = Number(body && body.retryAfter);
      const retryAfter =
        [fromHeader, fromBody].find((n) => Number.isFinite(n) && n > 0) || 60;
      // One refusal parks the whole tab. Without this each queued call learns
      // the limit independently and earns its own 429.
      const { setCooldown } = await import('./aiQueue');
      setCooldown(retryAfter);
      this._handleRateLimit(new Error(`${context}: proxy rate limited`), context, retryAfter, rateLimitMessage(body && body.scope, retryAfter));
    }

    const ctype = (res.headers.get('content-type') || '').toLowerCase();
    if (res.ok && ctype.includes('text/event-stream') && res.body) {
      const data = await readAnswerStream(res.body, live);
      const cut = cutOffReason(data);
      if (cut) {
        // Ask once more, steering off the model that cut out; the new stream's
        // onDelta replaces the partial text on screen.
        if (!live.retriedCut) return this._requestViaProxyNow(body, model, context, task, res.headers.get('X-Apex-Model') || avoidModel, timeoutMs, { ...live, retriedCut: true });
        throw new Error(`${context}: the answer was cut off (${cut})`);
      }
      this._noteResolvedModel('Google', res.headers.get('X-Apex-Model'));
      const { clearCooldown } = await import('./aiQueue');
      clearCooldown();
      return data;
    }
    // A non-JSON body means the function isn't actually running (e.g. plain
    // `npm start` serves the SPA index.html) — treat as unavailable.
    if (!ctype.includes('application/json')) {
      throw new Error(`${context}: proxy returned non-JSON (status ${res.status})`);
    }

    const data = await res.json().catch(() => null);
    if (!res.ok || !data) {
      const detail = (data && (data.error || data.message)) || `status ${res.status}`;
      throw new Error(`${context}: proxy error (${detail})`);
    }
    // The proxy walks a fallback chain, so the model that answered is often not
    // the one asked for. It reports the winner in X-Apex-Model (exposed via
    // Access-Control-Expose-Headers); null if an older proxy is deployed.
    this._noteResolvedModel('Google', res.headers.get('X-Apex-Model'));
    // A success means capacity is back; holding the rest of the queue behind a
    // stale cooldown would make the app feel broken long after it recovered.
    const { clearCooldown } = await import('./aiQueue');
    clearCooldown();
    return data;
  }

  async _requestGoogleWithRotation(body, { context = 'Google API', maxAttempts = 4, model, task, avoidModel = null, timeoutMs, live = {} } = {}) {
    // Primary transport: server-side Netlify proxy. Keys live in Netlify env
    // (GEMINI_API_KEY*), never in the client bundle.
    if (this._useProxyFirst()) {
      try {
        return await this._requestViaProxy(body, model, context, task, avoidModel, timeoutMs, live);
      } catch (e) {
        if (e instanceof RateLimitError || e?.name === 'AbortError') throw e;
        const canDevFallback = process.env.NODE_ENV !== 'production' && apiKeyManager.getTotalKeys() > 0;
        if (!canDevFallback) throw e;
        if (this.debug) console.warn(`[AI] ${context}: proxy unavailable, dev fallback to direct keys (${e.message})`);
      }
    }

    const totalKeys = apiKeyManager.getTotalKeys();
    if (totalKeys === 0) {
      throw new Error('No Google API keys configured.');
    }

    // Attempts must cover the model chain too, not just the key ring: a model
    // outage consumes an attempt without ever touching a second key.
    const chain = chainFor(task, model, JSON.stringify(body || '').length, { avoid: avoidModel });
    const attempts = Math.max(1, Math.min(maxAttempts, totalKeys) + chain.length - 1);
    let lastError = null;
    let onlyRateLimitFailures = true;
    let modelIndex = 0;

    for (let attempt = 0; attempt < attempts; attempt++) {
      const keyNumber = apiKeyManager.getCurrentKeyIndex() + 1;
      const currentModel = chain[modelIndex];
      const url = apiKeyManager.getGenerateContentUrl(currentModel);

      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });

        if (res.ok) {
          // Read the model out of the URL that actually succeeded; the picker's
          // value may be a Puter id, which would label a Gemini answer as Claude.
          this._noteResolvedModel('Google', currentModel || modelFromGoogleUrl(url));
          return await res.json();
        }

        const text = await res.text().catch(() => '');
        const { isRateLimit, isModelOutage, shouldRetry } = this._classifyGoogleError(res.status, text);

        if (!isRateLimit) {
          onlyRateLimitFailures = false;
        }

        const formattedError = new Error(`${context} failed: ${res.status} ${text}`);

        if (!shouldRetry) {
          throw formattedError;
        }

        lastError = formattedError;
        if (isModelOutage) {
          // Don't blame the key, and don't hammer the same overloaded model on
          // another key — every key sees the same 503. Move down the chain.
          if (modelIndex + 1 >= chain.length) throw formattedError;
          modelIndex += 1;
          onlyRateLimitFailures = false;
          if (this.debug) {
            console.debug(`[AI] ${context}: ${res.status} on ${currentModel}; falling back to ${chain[modelIndex]}`);
          }
          continue;
        }
        apiKeyManager.markCurrentKeyFailed(isRateLimit ? 90 : 30);

        if (this.debug) {
          console.debug(`[AI] ${context} attempt ${attempt + 1}/${attempts} failed on key ${keyNumber} (${res.status}); retrying with rotated key`);
        }

        continue;
      } catch (error) {
        if (error instanceof RateLimitError) throw error;

        if (!this._isNetworkFetchError(error)) {
          throw error;
        }

        onlyRateLimitFailures = false;
        lastError = error instanceof Error ? error : new Error(String(error));
        apiKeyManager.markCurrentKeyFailed(30);

        if (this.debug) {
          console.debug(`[AI] ${context} network error on attempt ${attempt + 1}/${attempts}; retrying with rotated key`, {
            key: keyNumber,
            error: lastError.message
          });
        }
      }
    }

    if (lastError) {
      if (onlyRateLimitFailures) {
        this._handleRateLimit(new Error(`All attempted API keys rate limited for ${context}`), context);
      }
      throw lastError;
    }

    throw new Error(`${context} failed without a response`);
  }

  /**
   * Google API fallback with proper rate limit handling
   */
  async _googleFallback(prompt, options = {}) {
    // Bail only if there's no transport at all (no proxy AND no client keys).
    if (!this._googleConfigured()) {
      throw new Error('No Google AI configured. AI requires Puter, the AI proxy, or REACT_APP_GEMINI_API_KEY env vars.');
    }
    // Direct-key path only: bail if every client key is currently rate limited.
    if (!this._useProxyFirst()) {
      const keyStatus = apiKeyManager.getKeyStatus();
      if (keyStatus.every(k => k.isFailed)) {
        this._handleRateLimit(new Error('All API keys exhausted'), 'Google fallback');
      }
    }

    const body = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: options.temperature ?? 0.3,
        maxOutputTokens: options.maxTokens ?? 8192
      }
    };
    const t1 = Date.now();
    const data = await this._requestGoogleWithRotation(body, {
      context: 'Google API',
      maxAttempts: 4,
      task: options.task,
      avoidModel: options.avoidModel || null,
      // Only callers that ask for more than the default get it (FRQ grading).
      timeoutMs: options.timeoutMs > 90000 ? options.timeoutMs : undefined,
    });
    const candidate = data?.candidates?.[0];
    const finishReason = candidate?.finishReason;
    const usageMeta = data?.usageMetadata;
    if (this.debug) console.debug('[AI] Google.generateContent success', {
      ms: Date.now() - t1,
      finishReason,
      promptTokens: usageMeta?.promptTokenCount,
      outputTokens: usageMeta?.candidatesTokenCount,
      totalTokens: usageMeta?.totalTokenCount
    });
    if (finishReason && finishReason !== 'STOP' && finishReason !== 'END_TURN') {
      console.warn(`[AI] Google response finishReason: ${finishReason} — response may be truncated or blocked`);
    }
    const text = answerText(data);
    if (!text) throw new Error('Empty response from Google fallback');
    return text;
  }

  async generateWithImages(prompt, images = [], options = {}) {
    this._throwIfRateLimited();
    // Meter against the per-browser AI usage budget (no-op for admins / exempt).
    return this._metered(options?.usageCategory, () => this._generateWithImagesNow(prompt, images, options));
  }

  async _generateWithImagesNow(prompt, images, options) {
    // Every image as a data URL (or a plain URL string).
    const imageArgs = (Array.isArray(images) ? images : []).map((img) => {
      if (img && (img.data || img.inline_data?.data)) {
        const mime = img.mimeType || img.inline_data?.mime_type || 'image/png';
        return `data:${mime};base64,${img.data || img.inline_data?.data}`;
      }
      return typeof img === 'string' ? img : null;
    }).filter(Boolean);
    // Puter takes one image per call, so several photos (e.g. a multi-page
    // FRQ) go straight to the proxy rather than being graded from page one.
    if (imageArgs.length <= 1) {
      const text = await this._askPuter(prompt, imageArgs[0], options);
      // Image answers are checked for hallucinated image descriptions; a bad one goes to the proxy instead.
      if (text && this._validateResponse(text, { hasImage: imageArgs.length > 0 }).valid) return text;
    }
    return await this._googleGenerateWithImages(prompt, imageArgs, options);
  }

  // Internal helper to call Google for image generation with rate limit handling
  async _googleGenerateWithImages(prompt, imageArg, options = {}) {
    // Bail only if there's no transport at all (no proxy AND no client keys).
    if (!this._googleConfigured()) {
      throw new Error('No Google AI configured. Image analysis requires Puter, the AI proxy, or REACT_APP_GEMINI_API_KEY env vars.');
    }
    // Direct-key path only: bail if every client key is currently rate limited.
    if (!this._useProxyFirst()) {
      const keyStatus = apiKeyManager.getKeyStatus();
      if (keyStatus.every(k => k.isFailed)) {
        this._handleRateLimit(new Error('All API keys exhausted for image request'), 'Google image fallback');
      }
    }

    const parts = [{ text: prompt }];
    for (const arg of [].concat(imageArg || [])) {
      if (typeof arg !== 'string') continue;
      if (arg.startsWith('data:')) {
        const [meta, b64] = arg.split(',');
        const mime = meta.substring(5, meta.indexOf(';'));
        parts.push({ inline_data: { mime_type: mime, data: b64 } });
      } else {
        // For a remote URL, include it as text; Google's v1 can accept image parts only as inline_data here
        parts.push({ text: arg });
      }
    }
    const body = {
      contents: [{ role: 'user', parts }],
      generationConfig: { temperature: options.temperature ?? 0.2, maxOutputTokens: options.maxTokens ?? 2048 }
    };
    const t1 = Date.now();
    const data = await this._requestGoogleWithRotation(body, {
      context: 'Google image API',
      maxAttempts: 4,
      task: options.task || 'solver',
      timeoutMs: options.timeoutMs,
    });
    if (this.debug) console.debug('[AI] Google.generateWithImages success', { ms: Date.now() - t1 });
    const text = answerText(data);
    if (!text) throw new Error('Empty response from Google image fallback');
    return text;
  }

  /**
   * Low-level call that accepts a complete generateContent payload (contents, generationConfig, etc.)
   * Applies the same retry, key-rotation, and model discovery logic as other methods.
   * Returns the response text (first candidate part.text) on success.
   */
  /**
   * @param {object} [live] `onDelta(textSoFar)` streams the answer as it is
   *   written (through the AI router; other routes answer all at once) and
   *   `signal` stops it. A stopped stream resolves with what arrived so far.
   */
  async generateFromPayload(payload, live = {}) {
    console.log('[AI] generateFromPayload called');
    this._throwIfRateLimited();
    // Meter against the per-browser AI usage budget (no-op for admins / exempt).
    return this._metered(payload?.usageCategory, () => this._generateFromPayloadNow(payload, live), payload?.usageUnits);
  }

  async _generateFromPayloadNow(payload, live = {}) {
    // Translate payload.contents into a single prompt string for Puter
    // Flatten all contents into a single prompt string for Puter
    const contents = Array.isArray(payload?.contents) ? payload.contents : [];
    // The tutor's rules come in systemInstruction; Puter takes one prompt string.
    let prompt = (payload?.systemInstruction?.parts || []).map((p) => `System: ${p?.text || ''}\n`).join('');
    const imageParts = [];
    let hasUserContent = false;
    
    for (const c of contents) {
      const role = (c?.role || '').toLowerCase();
      const parts = Array.isArray(c?.parts) ? c.parts : [];
      for (const p of parts) {
        if (p?.text) {
          // Add light role markers to help Puter interpret context
          const prefix = role === 'model' ? 'Assistant: ' : 'User: ';
          prompt += prefix + p.text + '\n';
          if (role === 'user') hasUserContent = true;
        }
        // Accept both snake_case and camelCase for inline data
        const idata = p?.inline_data || p?.inlineData;
        if (idata?.data) {
          const mime = idata?.mime_type || idata?.mimeType || 'image/png';
          imageParts.push(`data:${mime};base64,${idata.data}`);
        }
      }
    }
    
    // Anti-hallucination prompt suffix - be very explicit about what we need
    if (hasUserContent) {
      prompt += `\n---\nIMPORTANT INSTRUCTIONS:\n`;
      prompt += `1. Answer the user's question directly and completely.\n`;
      prompt += `2. Do NOT ask the user to provide, upload, or share anything - all needed information is already in this conversation.\n`;
      prompt += `3. Do NOT say "I cannot see" or "please provide" - process what is given.\n`;
      if (imageParts.length > 0) {
        prompt += `4. An image has been provided - analyze it directly.\n`;
      }
      prompt += `5. Provide substantive, helpful content immediately.\n`;
    }
    const selectedImage = imageParts.length > 0 ? imageParts[imageParts.length - 1] : undefined;
    const puterText = await this._askPuter(prompt, selectedImage, {
      model: payload?.generationConfig?.model,
      timeoutMs: payload?.timeoutMs,
    });
    if (puterText && this._validateResponse(puterText, { hasImage: imageParts.length > 0 }).valid) return puterText;
    // Fallback to Google (via proxy in prod, direct client keys in dev).
    if (!this._googleConfigured()) {
      throw new Error('No Google AI configured. AI requires Puter, the AI proxy, or REACT_APP_GEMINI_API_KEY env vars.');
    }
    console.log('[AI] Using Google Gemini API fallback...');
    const normalized = this._normalizePayloadForGoogle(payload);
    const t1 = Date.now();
    console.log('[AI] Sending request to Google API...');
    const data = await this._requestGoogleWithRotation(normalized, {
      context: 'Google payload fallback',
      maxAttempts: 4,
      task: payload.task || (payload.usageCategory === 'practiceTest' ? 'practiceTest' : 'tutorChat'),
      live,
    });
    console.log('[AI] Google.generateFromPayload success', { ms: Date.now() - t1 });
    const text = answerText(data);
    if (!text) {
      console.error('[AI] Empty response from Google', data);
      throw new Error('Empty response from Google payload fallback');
    }
    console.log('[AI] Returning response, length:', text.length);
    return text;
  }




  /**
   * Public method to parse JSON from AI responses
   * Can be used by other parts of the app for consistent JSON extraction
   * @param {string} text - The AI response text
   * @param {boolean} expectArray - Whether to expect a JSON array (default: false for object)
   * @returns {{ success: boolean, data: any, error: string|null }}
   */
  parseJSON(text, expectArray = false) {
    return this._extractJSON(text, expectArray);
  }

  // Specialized methods for different features
  async generateFlashcards(subject, topic, count = 20, difficulty = 'medium') {
    const prompt = `Generate ${count} ${difficulty} flashcards for ${subject} — ${topic}.
Output ONLY a JSON array. Each object: {"question":"...","answer":"..."}. Use $LaTeX$ for math.
[{"question":"...","answer":"..."}]`;

    const response = await this.generateContent(prompt, { temperature: 0.7, maxTokens: Math.max(count * 150, 1500), task: 'flashcardGen', usageCategory: 'flashcards' });

    // Use robust JSON extraction
    const result = this._extractJSON(response, true);

    if (result.success && Array.isArray(result.data)) {
      // Validate flashcard structure
      const validCards = result.data.filter(card => 
        card && typeof card.question === 'string' && typeof card.answer === 'string' &&
        card.question.trim().length > 0 && card.answer.trim().length > 0
      );
      
      if (validCards.length >= Math.min(count * 0.5, 5)) {
        if (this.debug) console.debug('[AI] Generated', validCards.length, 'valid flashcards');
        return validCards;
      }
    }
    
    console.error('Error parsing flashcards:', result.error, 'Response:', response?.substring(0, 200));
    // Throw rather than return createFallbackFlashcards(): those placeholder
    // cards ("... - Question 1" / "The AI generation failed") were SAVED as a
    // real deck. The caller already shows a "try again" toast on error.
    throw new Error('Could not parse generated flashcards');
  }

  async generateDiagnosticQuestions(subject, topic, difficulty = 'medium', count = 10) {
    // Concept spread is load-bearing, not cosmetic. Left unconstrained the model
    // gives every question its own concept, so a 15-question diagnostic produces
    // fifteen 1-of-1 topics — never enough evidence to call anything a strength
    // or a weakness, which is exactly what made the results panel say nothing.
    const { conceptCount, perConcept } = conceptSpread(count);
    const prompt = `Generate ${count} ${difficulty} MCQs for ${subject} — ${topic}.
Cover exactly ${conceptCount} distinct concepts, with ${perConcept} questions per concept, spread across the major units of the course.
Every question for the same concept must use the IDENTICAL "concept" string.
Output ONLY a JSON array. Each object: {"question":"...","choices":["A","B","C","D"],"correctAnswer":0,"explanations":["...","...","...","..."],"concept":"..."}
correctAnswer is the index (0-3) of the correct choice. Exactly 4 choices and 4 explanations per question.
${MCQ_RULES}
The app shows the choices in a random order, so never refer to a choice by its letter or position ("option B", "none of the above").`;

    const response = await this.generateContent(prompt, { temperature: 0.6, maxTokens: Math.max(count * 300, 2000), task: 'diagnostic', usageCategory: 'diagnostic' });

    const result = this._extractJSON(response, true);
    
    if (result.success && Array.isArray(result.data)) {
      // Validate and fix question structure
      const validQuestions = result.data.filter(q => {
        if (!q || !q.question || !Array.isArray(q.choices)) return false;
        // Reject rather than repair: padding with "Option 3" and defaulting a
        // missing key to 0 put fabricated choices and answer keys in front of
        // students (and into their review queue as "misses").
        if (q.choices.length !== 4) return false;
        if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) return false;
        if (hasRepeatedChoices(q.choices)) return false;
        // Ensure explanations array
        if (!Array.isArray(q.explanations) || q.explanations.length !== 4) {
          q.explanations = q.choices.map((_, i) => i === q.correctAnswer ? 'Correct answer' : 'Incorrect');
        }
        return true;
      });
      
      if (validQuestions.length >= Math.min(count * 0.5, 3)) {
        // Gemini gives the choices and which is right; the order is ours (random).
        return validQuestions.map((q) => {
          const s = shuffleChoices({ choices: q.choices, explanations: q.explanations, answer: q.correctAnswer });
          return { ...q, choices: s.choices, explanations: s.explanations, correctAnswer: s.answer };
        });
      }
    }
    
    console.error('Error parsing diagnostic questions:', result.error);
    // Throw rather than return createFallbackDiagnosticQuestions() ("Sample
    // AP Biology question ... Option A for question 1", key always A), which
    // ran as a real diagnostic. Diagnostics falls back to banked questions or
    // shows a retry toast.
    throw new Error('Could not parse generated diagnostic questions');
  }

  async analyzeStudentProgress(subjects, activities, weakAreas = []) {
    const prompt = `Analyze student progress. Subjects: ${subjects.join(', ')}. Activities: ${JSON.stringify(activities).substring(0, 800)}. Weak areas: ${weakAreas.join(', ') || 'None'}.

Output ONLY JSON:
{"overallProgress":"...","strengths":["..."],"weaknesses":["..."],"recommendations":["..."],"nextSteps":["..."],"timeAllocation":"..."}`;

    const response = await this.generateContent(prompt, { temperature: 0.5, maxTokens: 1000, usageCategory: 'progressInsights' });
    
    const result = this._extractJSON(response, false);
    
    if (result.success && result.data) {
      const data = result.data;
      // Ensure all required fields exist
      return {
        overallProgress: data.overallProgress || 'Good progress shown',
        strengths: Array.isArray(data.strengths) ? data.strengths : ['Consistent effort'],
        weaknesses: Array.isArray(data.weaknesses) ? data.weaknesses : [],
        recommendations: Array.isArray(data.recommendations) ? data.recommendations : ['Continue practicing'],
        nextSteps: Array.isArray(data.nextSteps) ? data.nextSteps : ['Review weak areas'],
        timeAllocation: data.timeAllocation || 'Balance time across all subjects'
      };
    }
    
    // Throw rather than return canned "Good progress shown" advice dressed up
    // as analysis; the Progress page has its own honest default on error.
    throw new Error(`Could not parse progress analysis: ${result.error}`);
  }

}

const geminiServiceInstance = new GeminiService();

// Export the instance as default and utility functions/classes as named exports
/**
 * The answer's whole text. Google can split one answer across several parts;
 * reading only the first cut a practice-test batch off at 875 characters
 * (Sentry APEX-SCHOLAR-C). Thought parts are skipped, as the stream reader does.
 */
export const answerText = (data) => (data?.candidates?.[0]?.content?.parts || [])
  .filter((p) => p && !p.thought && typeof p.text === 'string')
  .map((p) => p.text)
  .join('');

export default geminiServiceInstance;
export { RateLimitError, sanitizeForPrompt, isRateLimitError };
