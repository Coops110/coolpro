# AirProHQ — USA HVAC Directory (Astro)

A fast, static, SEO-first HVAC contractor directory + cost-guide site.
Built on **Astro**. Starts on the Texas Gulf Coast, architected to scale
**USA-wide**. Information is free; revenue comes from **display ads (AdSense)**
plus optional contractor listings.

---

## 1. Quick start

```bash
npm install
npm run dev      # local dev at http://localhost:4321
npm run build    # static output in /dist
npm run preview  # preview the production build
```

Deploy `/dist` to any static host (Vercel, Netlify, Cloudflare Pages).
You already deploy Astro to Vercel — same flow.

### Before you go live — edit these:
1. `src/lib/site.js` → `domain` (your real domain). This is the **single source of truth** — it drives canonicals, the sitemap, OG tags and all schema.org markup across every page and `astro.config.mjs`.
2. `src/lib/site.js` also holds brand name, email, and:
   - `adsensePublisherId` — paste your AdSense `ca-pub-...` ID once approved. Ads stay hidden (placeholders shown) until you do.
   - `GA_ID` in the same file — optional Google Analytics 4 ID.
3. `public/robots.txt` → sitemap URL (swap the domain — this one file can't auto-read `site.js` since it's a static asset, so update it by hand).
4. `src/pages/list-your-business.astro` → your Web3Forms access key (you already use Web3Forms on Hypnotic Bar).

---

## 2. What I changed vs. the single-file HTML version

The HTML mock was a good **look**. This is a **rankable business**:

| Single-file HTML | This Astro build |
|---|---|
| One page, JS-rendered cards | Every city + business is its **own static URL** Google can crawl & rank |
| No meta/schema | Full SEO: canonical, OG, Twitter, **JSON-LD** (HVACBusiness, ItemList, FAQPage, BreadcrumbList, Article) |
| No content = no ad revenue | **Pillar cost guides** — the actual money pages for AdSense |
| Texas-locked | State → city → business hierarchy that scales to all 50 states |
| Generic SaaS-blue design | Distinctive "utility editorial" theme (Fraunces + Archivo, ember/teal) |

---

## 3. Competitor research (what's out there)

I looked at the sites currently ranking for HVAC directory + cost terms:

- **Angi / HomeAdvisor / HomeGuide / Bob Vila** — dominate the *informational* "how much does X cost" queries with long cost guides. This is where the ad money is, and it's beatable with cleaner, faster, genuinely-helpful pages.
- **Directorii** — directory with a "$20,000 guarantee" trust hook and per-service landing pages (HVAC, roofing, etc.).
- **hvac.best** — "verified contractors across all 50 states," search by location/service. Direct structural competitor.
- **ACCA locator / BBB / Trane & Carrier dealer locators** — authority locators but clunky UX; they rank on brand, not helpfulness.
- **unitedhvacmotors / hvacinformed** — thin, high-volume directory pages. Easy to out-quality.

**Takeaways baked into this build:**
- Lead with **trust signals** (independent ratings, verified details, 24/7 flags) like Directorii/Trane do.
- Win the **cost-guide** SERPs (Angi's turf) with faster, cleaner pages and a "quick answer" box targeting featured snippets.
- Every city page is a real landing page with **unique copy + FAQ schema**, not a thin listing dump.

---

## 4. Keyword strategy

Two buckets, both handled:

### A. Transactional / local (directory pages)
- `hvac contractors [city]`, `ac repair [city]`, `hvac companies near me`, `[city] heating and cooling`
- Served by `/hvac/[state]/[city]/` and each `/hvac/[state]/[city]/[business]/`
- Each city page has a unique H1, intro paragraph, and 3 city-specific FAQ entries (with FAQPage schema).

### B. Informational / high-ad-value (pillar guides)
These are the proven, high-volume US queries (seen across Angi/Carrier/Bryant/HomeGuide SERPs). Each is a **pillar** in `src/lib/guides.js`:

| Pillar page | Target keyword |
|---|---|
| `/guides/hvac-replacement-cost/` | how much does a new hvac system cost |
| `/guides/ac-repair-cost/` | ac repair cost |
| `/guides/furnace-replacement-cost/` | furnace replacement cost |
| `/guides/hiring-an-hvac-contractor/` | how to choose an hvac contractor |

Each pillar has: a **quick-answer box** (snippet bait), a **cost table**, body sections, **FAQ schema**, related-guide internal links, and a "find a local pro" CTA that funnels back to the directory.

### The pillar/cluster model (your blog content plan)
Each guide lists a `cluster` array — the supporting blog posts to write. Example for the HVAC-cost pillar:
- "AC unit cost by tonnage (2, 3, 4, 5 ton)"
- "Gas vs electric furnace: cost comparison"
- "What SEER2 rating should I buy?"
- "HVAC financing & rebates by state"

**Rule:** every cluster post links *up* to its pillar; the pillar links *down* to a few clusters. That's how you build topical authority and rank the pillar. Write these as new guide entries (or a `blog/` collection) over time.

### Bringing in articles from Harbor (or any outside source)

Every guide is just an object in `src/lib/guides.js` — the page template
(`src/pages/guides/[slug].astro`) renders whatever fields are present, so a
new article never needs a code change, only a new data object. Supported
content blocks (all optional, mix and match per article):

| Field | Renders as |
|---|---|
| `quickAnswer` | Teal "quick answer" box — snippet-bait, above the fold |
| `heroImage` | Full-width infographic/photo under the H1 (`{src, alt, caption}`) |
| `statCards` | A comparison-card dashboard with progress bars (`{intro, cards:[{title, rows, barPercent, barColor, note}]}`) |
| `costTable` | Simple 2-column price table |
| `dataTable` | Multi-column table with custom headers (`{caption, headers, rows}`) |
| `sections` | Prose — `h2` + `body` (paragraphs) and/or `list` (bullets). Items may contain inline HTML like `<a href="/guides/...">` or `<strong>` — the template renders them as real links/formatting, not escaped text |
| `calloutBox` | Amber "expert tip" callout, visually distinct from the quick-answer box |
| `formula` | A decision-formula box, e.g. repair-vs-replace math — always include a worked `example` so the math is demonstrably correct, not just asserted |
| `faqs` | FAQ accordion + FAQPage schema (schema text is auto-stripped of HTML; links still work in the visible page) |
| `related` | Cross-links to other guides — **update the other guides' `related` arrays too**, so linking goes both ways |

When pasting in a Harbor (or other AI tool) article, strip its own
`<style>`/inline CSS entirely and re-express the content using these
fields — that's what keeps every article visually identical to the rest
of the site instead of shipping a one-off design. Also sanity-check any
formula, statistic, or claim the source generated — verify the math
actually works with a real example before publishing, the same way we
caught and fixed a broken repair-vs-replace formula from an early
Harbor draft.

Internal links inside `body`/`list`/`faqs` should be **relative** (e.g.
`/hvac/texas/league-city/`, `/guides/ac-repair-cost/`) so they work in
dev, preview, and production without edits — and worth a quick check
against `src/data/cities.json` / the `guides` array that the slugs you're
linking to actually exist.

For a hero infographic, keep it in your brand palette (navy `#17233A`,
ember `#E4572E`, teal `#0E7C86`, warm paper `#FBF9F4`) and save it under
`public/images/guides/`.

---

## 5. Site architecture / URLs

```
/                                     Homepage (hero, search, cities, guides)
/hvac/                                Browse all states
/hvac/[state]/                        State hub → cities + top pros
/hvac/[state]/[city]/                 City landing page (local SEO + FAQ)  ← key money-for-rankings page
/hvac/[state]/[city]/[business]/      Business profile (HVACBusiness schema, map, hours)
/guides/                              Guides hub
/guides/[slug]/                       Pillar cost guide (Article + FAQ schema)
/search/                              Instant client-side search (noindex)
/list-your-business/                  Contractor lead form
/sitemap.xml                          Auto-generated from src/data + guides
/robots.txt, /404
```

All pages are **static** (SSG) → fast Core Web Vitals, which AdSense and Google both reward.

---

## 6. Ad placement (AdSense-ready)

`src/components/AdSlot.astro` renders labelled **placeholders** until you add your publisher ID, then flips to live units. Slots are already placed at natural, policy-safe spots:
- Homepage (mid-page), city pages (after 6 listings), guide pages (below the quick answer + mid-article), directory pages.

**AdSense approval tips:** you need real content + traffic. The 4 pillar guides + city pages give you indexable content on day one, but expect to add 15–25 quality blog posts before applying. Keep ad density reasonable (2–3 units per page) to stay policy-compliant.

**Non-ad revenue later:** the `/list-your-business/` form + a "Featured" tier per city (sort featured pros to the top) is a natural upsell.

---

## 7. Adding data (scaling to new cities/states)

Everything is driven by two JSON files:
- `src/data/businesses.json` — one object per contractor
- `src/data/cities.json` — one object per city (counts/averages)

### The easy way — `scripts/add_businesses.py`

A reusable script does the whole ingest → normalize → merge → rebuild step
for you. It's safe to run against **any** new Outscraper export, for any
city or state — it never overwrites what's already there.

```bash
# from the project root
pip install pandas openpyxl --break-system-packages   # one-time setup

# Preview what would happen (writes nothing):
python3 scripts/add_businesses.py path/to/NewExport.xlsx --dry-run

# Apply it for real:
python3 scripts/add_businesses.py path/to/NewExport.xlsx

# Then rebuild the site:
npm run build
```

What it does:
1. Reads the new `.xlsx`, drops permanently-closed listings, dedupes by name.
2. Normalizes every record into the exact shape the site expects (slug,
   phoneRaw, hours, `open24`, etc — matching the original build).
3. **Merges, never overwrites** — a business already in the directory
   (matched on name + city + state) is skipped; only genuinely new
   businesses are appended.
4. Rebuilds `cities.json` from the full merged list, so new cities and
   states appear automatically.
5. Prints a summary: how many were added, how many were duplicates, and
   which new cities/states showed up.

Because state and city pages are generated entirely from this data (see
`src/lib/data.js`), adding a new state — say, Florida — is just: pull the
Outscraper export for a Florida metro, run the script, rebuild. The Florida
state hub, city pages, footer links and sitemap entries appear on their
own — no other code changes needed.

**Tip:** always run with `--dry-run` first. It's free, shows you the exact
diff (new businesses, new cities, skipped duplicates) before anything
touches your live data.

---

## 8. File map

```
src/
  lib/
    site.js       ← brand, domain, AdSense/GA IDs   (EDIT THIS)
    data.js       ← business/city/state accessors + formatting
    guides.js     ← pillar guide content            (ADD GUIDES HERE)
    schema.js     ← all JSON-LD builders
  components/     ← SEO, Header, Footer, BizCard, Stars, AdSlot, Breadcrumbs
  layouts/BaseLayout.astro
  pages/          ← routes (see architecture above)
  data/*.json     ← the directory data (REGENERATE to add cities)
  styles/global.css ← the design system
public/           ← robots.txt, favicon
astro.config.mjs  ← imports domain from lib/site.js (no edit needed here)
```

---

## 9. Suggested next steps

1. Point `SITE_URL` at your domain, deploy to Vercel, submit `sitemap.xml` in Google Search Console.
2. Write 2–3 cluster blog posts per pillar (12 posts) to earn AdSense approval.
3. Expand to 2–3 more Texas metros (Houston, San Antonio, Dallas) using fresh Outscraper pulls — high-volume, same state = fast authority.
4. Once Texas ranks, roll into a second state.
5. Apply for AdSense, paste the publisher ID, ads go live everywhere at once.
```
```
