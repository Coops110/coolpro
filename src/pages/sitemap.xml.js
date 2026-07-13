import { SITE } from '../lib/site.js';
import {
  getAllStates, getAllCities, getAllBusinesses,
} from '../lib/data.js';
import { guides } from '../lib/guides.js';

// Prerendered at build time — this becomes a static /sitemap.xml file,
// same as @astrojs/sitemap would have produced, but with zero third-party
// dependency risk. New cities/states/guides appear automatically because
// this reads straight from src/data and src/lib/guides.js.
export const prerender = true;

function url(loc, changefreq, priority) {
  return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}

export async function GET() {
  const base = SITE.domain.replace(/\/$/, '');
  const entries = [];

  // Static top-level pages
  entries.push(url(`${base}/`, 'weekly', '1.0'));
  entries.push(url(`${base}/hvac/`, 'weekly', '0.9'));
  entries.push(url(`${base}/guides/`, 'weekly', '0.9'));
  entries.push(url(`${base}/list-your-business/`, 'monthly', '0.5'));

  // Guides (pillar pages — high priority, these earn the ad revenue)
  for (const g of guides) {
    entries.push(url(`${base}/guides/${g.slug}/`, 'monthly', '0.8'));
  }

  // States
  for (const s of getAllStates()) {
    entries.push(url(`${base}/hvac/${s.stateSlug}/`, 'weekly', '0.8'));
  }

  // Cities
  for (const c of getAllCities()) {
    entries.push(url(`${base}/hvac/${c.stateSlug}/${c.citySlug}/`, 'weekly', '0.7'));
  }

  // Business profiles
  for (const b of getAllBusinesses()) {
    entries.push(url(`${base}/hvac/${b.stateSlug}/${b.citySlug}/${b.slug}/`, 'monthly', '0.6'));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
