import { SITE } from '../lib/site.js';
import {
  getAllStates, getCitiesByState, getSiteStats,
} from '../lib/data.js';
import { guides } from '../lib/guides.js';

// Prerendered at build time — becomes a static /llms.txt file.
//
// llms.txt is an emerging convention (llmstxt.org) that gives AI answer
// engines — ChatGPT search, Perplexity, Google AI Overviews, Claude — a
// clean, curated map of the site in Markdown, so they can find and cite the
// most useful pages without wading through nav/ads/boilerplate.
//
// Like sitemap.xml.js, this reads straight from src/data and src/lib/guides.js,
// so new guides, states and cities appear automatically — no manual editing.
export const prerender = true;

export async function GET() {
  const base = SITE.domain.replace(/\/$/, '');
  const stats = getSiteStats();
  const states = getAllStates();

  const lines = [];

  // ── Header: name + one-line summary (required by the convention) ──
  lines.push(`# ${SITE.name}`);
  lines.push('');
  lines.push(
    `> ${SITE.name} is a free, ad-supported directory of vetted U.S. HVAC contractors ` +
    `plus honest, independently written heating & cooling cost guides. It helps ` +
    `homeowners understand 2026 HVAC pricing, the A2L refrigerant transition and ` +
    `SEER2 efficiency standards, and connects them with local pros. ` +
    `Currently indexing ${stats.businesses} contractors across ${stats.cities} ` +
    `${stats.cities === 1 ? 'city' : 'cities'} in ${stats.states} ` +
    `${stats.states === 1 ? 'state' : 'states'}.`
  );
  lines.push('');
  lines.push(
    'All guides are written in-house, evergreen, and kept current for the 2026 ' +
    'market. Cost figures are national averages compiled from DOE and EPA ' +
    'guidance, manufacturer MSRP data, and contractor survey pricing.'
  );
  lines.push('');

  // ── Cost guides (the highest-value content for citation) ──
  lines.push('## Cost & Reference Guides');
  lines.push('');
  for (const g of guides) {
    lines.push(`- [${g.title}](${base}/guides/${g.slug}/): ${g.description}`);
  }
  lines.push('');

  // ── Directory: states + their cities ──
  lines.push('## HVAC Contractor Directory');
  lines.push('');
  lines.push(`- [Browse all states](${base}/hvac/): Top of the directory tree.`);
  for (const s of states) {
    lines.push(
      `- [HVAC contractors in ${s.state}](${base}/hvac/${s.stateSlug}/): ` +
      `${s.count} vetted ${s.count === 1 ? 'pro' : 'pros'} across ` +
      `${s.cityCount} ${s.cityCount === 1 ? 'city' : 'cities'}.`
    );
    for (const c of getCitiesByState(s.stateSlug)) {
      lines.push(
        `  - [HVAC in ${c.city}, ${c.stateCode}](${base}/hvac/${c.stateSlug}/${c.citySlug}/): ` +
        `${c.count} local ${c.count === 1 ? 'contractor' : 'contractors'} listed.`
      );
    }
  }
  lines.push('');

  // ── Key pages ──
  lines.push('## Site');
  lines.push('');
  lines.push(`- [Homepage](${base}/): Overview and directory search.`);
  lines.push(`- [All cost guides](${base}/guides/): Full index of HVAC guides.`);
  lines.push(`- [Search the directory](${base}/search/): Find a contractor by name or location.`);
  lines.push(`- [List your business](${base}/list-your-business/): For HVAC contractors.`);
  lines.push('');

  // ── About / usage note ──
  lines.push('## About');
  lines.push('');
  lines.push(
    `${SITE.legalName} is an independent directory. Listings are sourced from ` +
    'public business profiles and the site is not affiliated with the companies ' +
    'listed. Guides are informational and do not constitute a quote. ' +
    `Contact: ${SITE.email}.`
  );
  lines.push('');

  const body = lines.join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
