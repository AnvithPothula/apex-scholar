// Lightweight PDF utilities using pdfjs-dist for client-side text extraction
// Lazy loads pdfjs-dist only when PDF extraction is needed

// Cache for loaded pdfjs library
let pdfjsLib = null;

/**
 * Lazy load pdfjs-dist library
 * @returns {Promise} pdfjs library instance
 */
async function loadPdfJs() {
  if (pdfjsLib) {
    return pdfjsLib;
  }

  try {
    // Dynamically import pdfjs-dist
    const pdfjs = await import('pdfjs-dist');
    pdfjsLib = pdfjs;

    // Use unpkg CDN which has the latest versions available
    // pdfjs-dist v4+ uses .mjs extension for workers
    const version = pdfjsLib.version || '5.4.394';
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`;

    if (process.env.NODE_ENV === 'development') {
      console.log('[PDF] pdfjs-dist loaded successfully');
    }

    return pdfjsLib;
  } catch (error) {
    console.error('[PDF] Failed to load pdfjs-dist:', error);
    throw new Error('Failed to load PDF library');
  }
}

// PDFs set maths in the Symbol font, whose glyphs pdf.js returns as Private
// Use characters (U+F020-F0FF) that render as boxes: map them to real ones.
const SYMBOL = new Map([
  ...[...' !∀#∃%&∋()∗+,−./0123456789:;<=>?≅ΑΒΧΔΕΦΓΗΙϑΚΛΜΝΟΠΘΡΣΤΥςΩΞΨΖ[∴]⊥_‾αβχδεφγηιϕκλμνοπθρστυϖωξψζ{|}∼'].map((c, i) => [0x20 + i, c]),
  ...[...'ϒ′≤⁄∞ƒ♣♦♥♠↔←↑→↓°±″≥×∝∂•÷≠≡≈…'].map((c, i) => [0xA1 + i, c]),
  ...[...'∠∇®©™∏√⋅¬∧∨'].map((c, i) => [0xD0 + i, c]),
  [0xB8, '÷'], [0xE5, '∑'], [0xE6, '('], [0xE9, '['], [0xEC, '{'], [0xF2, '∫'], [0xF3, '∫'], [0xF6, ')'], [0xF9, ']'], [0xFC, '}'],
]);

/** Symbol-font characters as real ones; pieces of tall brackets and unknowns dropped. */
export const symbolChars = (s) => s.replace(/[\uF020-\uF0FF]/g, (c) => SYMBOL.get(c.charCodeAt(0) - 0xF000) || '');

/** Every text line of a PDF (Uint8Array or ArrayBuffer), in reading order. */
export async function extractPdfLines(data) {
  const pdfjs = await loadPdfJs();
  const doc = await pdfjs.getDocument({ data: data instanceof Uint8Array ? data : new Uint8Array(data) }).promise;
  const lines = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const { items } = await (await doc.getPage(p)).getTextContent();
    let cur = '';
    for (const it of items) {
      if (!('str' in it)) continue;
      cur += symbolChars(it.str);
      if (it.hasEOL) {
        if (cur.trim()) lines.push(cur.trim());
        cur = '';
      } else if (it.str && !/\s$/.test(it.str)) cur += ' ';
    }
    if (cur.trim()) lines.push(cur.trim());
  }
  return lines;
}

export function base64ToUint8Array(b64) {
  try {
    const raw = atob(b64);
    const len = raw.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = raw.charCodeAt(i);
    return bytes;
  } catch (_) {
    return new Uint8Array();
  }
}

/** A PDF's text with page markers: { text, pagesRead, totalPages, cut }. A scan
 *  has no text ('' back). `cut` is true when pages or characters were left out. */
export async function extractPdfTextFromBase64(base64Data, opts = {}) {
  // Lazy load pdfjs when actually needed
  const pdfjs = await loadPdfJs();

  const { maxPages = 60, maxChars = 60000 } = opts;
  const data = base64ToUint8Array(base64Data);
  const loadingTask = pdfjs.getDocument({ data });
  const doc = await loadingTask.promise;
  const total = doc.numPages;
  const pagesToRead = Math.min(maxPages, total);
  let text = '';
  let pagesRead = 0;
  for (let p = 1; p <= pagesToRead && text.length < maxChars; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    const body = content.items.map((it) => ('str' in it ? it.str : '')).filter(Boolean).join(' ').trim();
    if (body) text += `[Page ${p}]\n${body}\n\n`;
    pagesRead = p;
  }
  const cut = pagesRead < total || text.length > maxChars;
  return { text: text.slice(0, maxChars).trim(), pagesRead, totalPages: total, cut };
}

export async function extractCitationsFromPdfUrl(url, query, opts = {}) {
  // Lazy load pdfjs when actually needed
  const pdfjs = await loadPdfJs();

  const { maxSnippets = 2 } = opts;
  try {
    const loadingTask = pdfjs.getDocument(url);
    const doc = await loadingTask.promise;
    const total = doc.numPages;
    const q = (query || '').toLowerCase();
    const hits = [];
    for (let p = 1; p <= total; p++) {
      const page = await doc.getPage(p);
      const content = await page.getTextContent();
      const text = content.items.map((it) => ('str' in it ? it.str : '')).join(' ');
      if (!q || text.toLowerCase().includes(q)) {
        const idx = q ? text.toLowerCase().indexOf(q) : 0;
        const start = Math.max(0, idx - 160);
        const end = Math.min(text.length, idx + q.length + 160);
        const snippet = text.slice(start, end).replace(/\s+/g, ' ').trim();
        hits.push({ page: p, snippet });
        if (hits.length >= maxSnippets) break;
      }
    }
    return hits;
  } catch (e) {
    console.warn('[CED] extractCitationsFromPdfUrl error', e);
    return [];
  }
}

/**
 * Extract the full concatenated text of a PDF served at `url` (e.g. a file
 * under /public). Reads every page (up to maxPages) and joins the text with
 * page markers. Used by the curriculum content pipeline to feed noteguide /
 * MCQ PDFs into the AI. Returns '' on failure.
 */
export async function extractPdfTextFromUrl(url, opts = {}) {
  const pdfjs = await loadPdfJs();
  const { maxPages = 60, maxChars = 120000 } = opts;
  try {
    const loadingTask = pdfjs.getDocument(url);
    const doc = await loadingTask.promise;
    const pagesToRead = Math.min(maxPages, doc.numPages);
    let text = '';
    for (let p = 1; p <= pagesToRead; p++) {
      const page = await doc.getPage(p);
      const content = await page.getTextContent();
      const strings = content.items.map((it) => ('str' in it ? it.str : '')).filter(Boolean);
      text += `\n[page ${p}]\n` + strings.join(' ');
      if (text.length > maxChars) {
        text = text.slice(0, maxChars) + '\n...[truncated]';
        break;
      }
    }
    return text.trim();
  } catch (e) {
    console.warn('[PDF] extractPdfTextFromUrl error', e);
    return '';
  }
}

const pdfUtils = { base64ToUint8Array, extractPdfTextFromBase64, extractCitationsFromPdfUrl, extractPdfTextFromUrl };
export default pdfUtils;
