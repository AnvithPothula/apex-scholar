/**
 * Source maps go to Sentry, never to the public site.
 *
 * The build makes maps so Sentry can show real code in stack traces. With
 * SENTRY_AUTH_TOKEN set (Netlify env), they are tagged with debug IDs and
 * uploaded to Sentry. Either way every .map file and its sourceMappingURL
 * comment is then removed from build/, so visitors can't download the source.
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'build/static';

if (process.env.SENTRY_AUTH_TOKEN) {
  const cli = (...args) => execFileSync('node_modules/.bin/sentry-cli', args, {
    stdio: 'inherit',
    env: { ...process.env, SENTRY_ORG: 'apex-scholar', SENTRY_PROJECT: 'apex-scholar', SENTRY_URL: 'https://us.sentry.io' },
  });
  try {
    cli('sourcemaps', 'inject', DIR);
    cli('sourcemaps', 'upload', DIR);
  } catch (e) {
    // A Sentry outage must not fail the deploy; stack traces just stay minified.
    console.warn(`[sourcemaps] Sentry upload failed, continuing: ${e.message}`);
  }
} else {
  console.log('[sourcemaps] SENTRY_AUTH_TOKEN not set; skipping the Sentry upload.');
}

let removed = 0;
for (const entry of readdirSync(DIR, { recursive: true })) {
  const file = join(DIR, entry);
  if (file.endsWith('.map')) {
    rmSync(file);
    removed += 1;
  } else if (/\.(js|css)$/.test(file)) {
    const text = readFileSync(file, 'utf8');
    // Any line, not just the last: sentry-cli appends a //# debugId line after it.
    const stripped = text.replace(/^\/[*/]# sourceMappingURL=\S+(?: \*\/)?[ \t]*\r?\n?/gm, '');
    if (stripped !== text) writeFileSync(file, stripped);
  }
}
console.log(`[sourcemaps] removed ${removed} .map files from ${DIR}`);
