# Apex Scholar AI router
This is the Cloudflare Worker that every AI request on Apex Scholar goes through. It is live at [ai.apex-scholar.com](https://ai.apex-scholar.com).

### What it does

This router basically sits between the app and Gemini and does four things:
- It sends each kind of request to the model that handles it best. It also moves on to the next key when one is rate-limited or hangs.
- It shares the free Gemini pool fairly between students using the Governor Durable Object ("AI capacity" in the [app README](../../README.md) explains how).
- It caches answers in Workers KV, so that a question that is repeated doesn't cost anything.
- It streams the tutor answers.

Here's what happens to one request:

```mermaid
flowchart TD
    A[Request from the app] --> T{Signed in?}
    T -->|Firebase token checks out| U[Counted as that student]
    T -->|no token| GU[Counted as a guest,<br/>by IP and browser]
    U --> C{In the KV cache?}
    GU --> C
    C -->|yes| HIT[Answer right away<br/>X-Apex-Cache: hit]
    C -->|no| GOV{Governor:<br/>site busy? student over<br/>their share?}
    GOV -->|over| R[429 + Retry-After]
    GOV -->|ok| CH[Try the task's model chain<br/>across the 11 keys]
    CH -->|rate-limited or too slow| CH
    CH -->|answer| OUT[Stream it back to the app]
    OUT -.-> SAVE[Save the finished answer to KV]
    OUT -.-> REP[Report the call to the Governor]
```
**Note:** I used AI to generate the chart above

It replaced netlify/functions/ai-proxy, which is now only used for local development. The app points at the router whenever REACT_APP_AI_PROXY_URL is set.

### How to set it up

You need a free Cloudflare account and Wrangler. Everything else happens in the terminal, and also you only have to do it once (do the things in quotes in the terminal):

- "npm i -g wrangler"
- "cd cloudflare/ai-router"
- "wrangler login" (opens the browser once)
- "wrangler kv namespace create CACHE" (Make the KV namespace, then paste the id it prints into wrangler.jsonc (the id field))

Add the Gemini keys as secrets (paste each one when it asks):
- "wrangler secret put GEMINI_API_KEY"
- "wrangler secret put GEMINI_API_KEY_2"

etc.
- "wrangler secret put STATS_TOKEN" (OPTIONAL: turns on GET /stats?token=... (any long random string))
- "wrangler deploy" (deploy)

Then in Netlify, set REACT_APP_AI_PROXY_URL to https://ai.apex-scholar.com and redeploy.

To check that it works, open the Network tab in DevTools and ask the tutor the same question twice. The second answer should have the header "X-Apex-Cache: hit". Every response also has "X-Apex-Load", which goes from 0 (quiet) to 1 (the hour's budget is all used).

To run it locally, put the keys in a .dev.vars file (remember to add it to .gitignore) next to wrangler.jsonc and run "wrangler dev" (port 8787).

### Tuning

All the limits are plain variables in wrangler.jsonc. DAILY_CAPACITY is the main one: raise it if keys are added or billing is turned on. The rest (RPM_CAPACITY, HOURLY_MAX/HOURLY_MIN, GUEST_HOURLY_MAX/GUEST_HOURLY_MIN, BURST_PER_MINUTE, GROUP_HOURLY_MAX) are explained in the app README.

APP_CHECK decides what happens to requests that don't come from the site in a real browser (they carry no Firebase App Check pass). "log" only writes "appCheck: ok / missing / ..." to the Worker logs, and "require" refuses them. Deploy the router and the site with "log" first, watch the logs for a few days, then change it to "require" and deploy the router again. After that, the key check in scripts/sync-ai-keys.mjs will get a 403 from the router, because a script has no pass.

There are two read-only endpoints:
- "GET /load" returns just { "load": 0..1 }, which is how busy the site is. Open tabs check it every 5 minutes, which is also how the Governor counts who's online, and the app's AI costs per task follow it (TASK_COST_RANGE in src/services/aiUsageLimiter.js).
- "GET /stats" shows the Governor's numbers, like the calls today, the current hourly cap for students and guests, the load, and how many key and model pairs are still cooling down.

### Free plan limits

- Workers: 100,000 requests a day, and 50 outgoing requests per request (the router stops after 12 Gemini attempts).
- KV: 100,000 reads and 1,000 writes a day. Caching is best-effort, so past the limit the router still answers, it just stops caching new answers.
- Durable Objects: 100,000 requests a day. Each call that isn't cached uses one check plus at most one report.

### What I left out

The cache only matches exact questions. A "semantic" cache that also matches reworded questions (with Workers AI embeddings) is worth adding only if the exact hit rate turns out to be low.
