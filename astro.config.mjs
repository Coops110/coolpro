import { defineConfig } from 'astro/config';
import { SITE } from './src/lib/site.js';

// NOTE: We generate sitemap.xml ourselves at src/pages/sitemap.xml.js
// instead of using @astrojs/sitemap. That package had a version-compatibility
// bug (crashes on `undefined.reduce()` in astro:build:done) with certain
// Astro releases. A hand-written endpoint has no third-party dependency to
// go stale, and it's driven directly by src/data — new cities/states appear
// in the sitemap automatically, no extra config needed.
//
// ⚠️ To change the production domain, edit `domain` in src/lib/site.js —
// that's the single source of truth used here, in the sitemap, and in
// every page's canonical/OG tags.
export default defineConfig({
  site: SITE.domain,
  trailingSlash: 'always',
  build: {
    format: 'directory', // clean URLs: /hvac/texas/league-city/
  },
});

