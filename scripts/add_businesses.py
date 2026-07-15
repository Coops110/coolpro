#!/usr/bin/env python3
"""
add_businesses.py — CoolPro directory data pipeline
─────────────────────────────────────────────────────
Ingests a new Outscraper .xlsx export, normalizes it exactly like the
original build, and MERGES it into src/data/businesses.json +
src/data/cities.json — without duplicating existing listings.

USAGE
  python3 add_businesses.py path/to/Outscraper-export.xlsx

  Optional flags:
    --dry-run        Show what WOULD change, write nothing
    --draft          Add new businesses as DRAFT (published: false) — they
                      are written to businesses.json but excluded from
                      cities.json, so no page/route is generated for them
                      and they stay invisible on the live site. Use this
                      when expanding into a new city you don't want to go
                      live until the full dataset for that city is in.
                      Run publish_city.py once a city is ready to go live.
    --data-dir PATH  Path to the folder containing businesses.json /
                      cities.json (default: src/data)

WHAT IT DOES
  1. Reads the xlsx, drops permanently-closed listings, dedupes by name.
  2. Normalizes every record into the same shape used across the site
     (slug, phoneRaw, hours, open24, etc).
  3. Merges with the existing businesses.json:
       - A business already present (matched by name + city + state)
         is SKIPPED — existing data wins, nothing is overwritten.
       - Everything else is ADDED (as draft if --draft is passed).
  4. Rebuilds cities.json (counts / avg rating / total reviews) from
     only the PUBLISHED businesses in the merged list. A city with zero
     published businesses does not appear in cities.json at all, which
     means no city/state page or sitemap/llms.txt entry is generated for
     it — the standard way this site treats "not live yet".
  5. Prints a summary: how many rows read, how many were duplicates,
     how many were newly added (and whether as draft), which new
     cities/states appeared (live) or are staged as draft.

Because state/city pages are derived entirely from this data (see
src/lib/data.js), rebuilding the Astro site after running this script
is enough to publish new state hubs, city pages and business profiles.
No other code changes are required.
"""

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

import pandas as pd

REQUIRED_COLS = [
    'name', 'phone', 'website', 'address', 'city', 'state', 'state_code',
    'postal_code', 'rating', 'reviews', 'business_status', 'working_hours',
    'subtypes', 'description', 'website_description', 'email',
    'latitude', 'longitude', 'booking_appointment_link',
]


def slugify(s):
    s = str(s).lower().strip()
    s = re.sub(r"[''&/,.()]", '', s)
    s = re.sub(r'[^a-z0-9]+', '-', s)
    return re.sub(r'-+', '-', s).strip('-')


def clean_url(u):
    if not u or pd.isna(u):
        return ''
    return str(u).split('%3F')[0].split('?')[0]


def load_source(xlsx_path):
    df = pd.read_excel(xlsx_path)
    missing = [c for c in REQUIRED_COLS if c not in df.columns]
    if missing:
        print(f"⚠️  Source file is missing expected columns: {missing}")
        print("   (This can happen with a differently-configured Outscraper export.")
        print("    The script will continue and leave those fields blank.)")
    for c in REQUIRED_COLS:
        if c not in df.columns:
            df[c] = None

    df = df[df['business_status'] == 'OPERATIONAL'].copy()
    df['rating'] = pd.to_numeric(df['rating'], errors='coerce').fillna(0)
    df['reviews'] = pd.to_numeric(df['reviews'], errors='coerce').fillna(0)
    df = df.drop_duplicates(subset='name', keep='first')
    return df


def normalize_row(r, seen_slugs, draft=False):
    hours = None
    if pd.notna(r['working_hours']) and r['working_hours']:
        try:
            hours = json.loads(r['working_hours'])
        except (json.JSONDecodeError, TypeError):
            hours = None

    subtypes = ['HVAC contractor']
    if pd.notna(r['subtypes']):
        subtypes = [s.strip() for s in str(r['subtypes']).split(',')][:3]

    description = ''
    if pd.notna(r.get('website_description')):
        description = str(r['website_description'])[:220]
    elif pd.notna(r.get('description')):
        description = str(r['description'])[:220]

    city_slug = slugify(r['city'])
    state_slug = slugify(r['state'])
    base_slug = slugify(r['name'])
    key = f"{state_slug}/{city_slug}/{base_slug}"
    if key in seen_slugs:
        seen_slugs[key] += 1
        base_slug = f"{base_slug}-{seen_slugs[key]}"
    else:
        seen_slugs[key] = 1

    is_24 = bool(hours) and any(
        v and v[0] == 'Open 24 hours' for v in hours.values()
    )

    phone = str(r['phone']) if pd.notna(r['phone']) else ''

    record = {
        'slug': base_slug,
        'name': str(r['name']).strip(),
        'phone': phone,
        'phoneRaw': re.sub(r'[^0-9+]', '', phone),
        'website': clean_url(r['website']),
        'address': str(r['address']) if pd.notna(r['address']) else '',
        'city': str(r['city']).strip(),
        'citySlug': city_slug,
        'state': str(r['state']).strip(),
        'stateCode': str(r['state_code']).strip() if pd.notna(r['state_code']) else '',
        'stateSlug': state_slug,
        'postalCode': str(r['postal_code']) if pd.notna(r['postal_code']) else '',
        'rating': float(r['rating']),
        'reviews': int(r['reviews']),
        'subtypes': subtypes,
        'primaryType': subtypes[0],
        'description': description,
        'email': str(r['email']) if pd.notna(r['email']) else '',
        'lat': float(r['latitude']) if pd.notna(r['latitude']) else None,
        'lng': float(r['longitude']) if pd.notna(r['longitude']) else None,
        'booking': clean_url(r.get('booking_appointment_link')),
        'hours': hours,
        'open24': is_24,
    }
    if draft:
        record['published'] = False
    return record


def dedupe_key(biz):
    # Matches on name + city + state, case-insensitive — catches the same
    # business re-exported later even if minor formatting differs.
    return (biz['name'].strip().lower(), biz['citySlug'], biz['stateSlug'])


def is_published(biz):
    # Absence of the field means published (keeps all pre-existing
    # records, which never had this field, live with no migration needed).
    return biz.get('published', True) is not False


def rebuild_cities(businesses):
    """Rebuilds cities.json from PUBLISHED businesses only. A city with
    zero published businesses is omitted entirely, which is what keeps
    draft-only cities off every generated page, the sitemap, and llms.txt
    (all of which derive from cities.json / getAllCities())."""
    grouped = defaultdict(lambda: {'count': 0, 'ratings': [], 'reviews': 0})
    for b in businesses:
        if not is_published(b):
            continue
        k = (b['stateSlug'], b['stateCode'], b['state'], b['citySlug'], b['city'])
        g = grouped[k]
        g['count'] += 1
        if b['rating'] > 0:
            g['ratings'].append(b['rating'])
        g['reviews'] += b['reviews']

    cities = []
    for (ss, sc, sn, cs, cn), v in grouped.items():
        avg = round(sum(v['ratings']) / len(v['ratings']), 1) if v['ratings'] else 0
        cities.append({
            'stateSlug': ss, 'stateCode': sc, 'state': sn,
            'citySlug': cs, 'city': cn,
            'count': v['count'], 'avgRating': avg, 'totalReviews': v['reviews'],
        })
    cities.sort(key=lambda x: -x['count'])
    return cities


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('xlsx_path', help='Path to the new Outscraper .xlsx export')
    ap.add_argument('--data-dir', default='src/data', help='Folder with businesses.json / cities.json')
    ap.add_argument('--dry-run', action='store_true', help='Preview changes without writing files')
    ap.add_argument('--draft', action='store_true',
                     help='Add new businesses as draft (published: false) — invisible on the live '
                          'site until you run publish_city.py')
    args = ap.parse_args()

    data_dir = Path(args.data_dir)
    biz_path = data_dir / 'businesses.json'
    city_path = data_dir / 'cities.json'

    if not biz_path.exists():
        print(f"❌ {biz_path} not found. Run this from the project root, or pass --data-dir.")
        sys.exit(1)

    existing = json.loads(biz_path.read_text())
    existing_keys = {dedupe_key(b) for b in existing}
    print(f"📂 Existing directory: {len(existing)} businesses across "
          f"{len({(b['stateSlug'], b['citySlug']) for b in existing})} cities")

    df = load_source(args.xlsx_path)
    print(f"📄 Source file: {len(df)} operational, deduplicated rows")

    # Slug uniqueness must consider EXISTING slugs too, not just the new batch
    seen_slugs = {}
    for b in existing:
        seen_slugs[f"{b['stateSlug']}/{b['citySlug']}/{b['slug']}"] = 1

    new_records = []
    skipped_dupes = []
    for _, row in df.iterrows():
        biz = normalize_row(row, seen_slugs, draft=args.draft)
        k = dedupe_key(biz)
        if k in existing_keys:
            skipped_dupes.append(biz['name'])
            continue
        existing_keys.add(k)  # prevent dupes within the same new batch too
        new_records.append(biz)

    merged = existing + new_records
    new_cities = rebuild_cities(merged)

    # Diff summary
    old_city_keys = {(c['stateSlug'], c['citySlug']) for c in json.loads(city_path.read_text())} if city_path.exists() else set()
    new_city_keys = {(c['stateSlug'], c['citySlug']) for c in new_cities}
    brand_new_cities = new_city_keys - old_city_keys
    old_state_keys = {c[0] for c in old_city_keys}
    new_state_keys = {c[0] for c in new_city_keys}
    brand_new_states = new_state_keys - old_state_keys

    # Cities touched by this batch that are STILL not live (all-draft, or
    # draft additions to a city that didn't exist before at all)
    touched_city_keys = {(b['stateSlug'], b['citySlug']) for b in new_records}
    draft_only_cities = touched_city_keys - new_city_keys

    print()
    print("── SUMMARY ─────────────────────────────────────")
    label = "DRAFT businesses" if args.draft else "new businesses"
    print(f"  Added:            {len(new_records)} {label}")
    print(f"  Skipped (dupes):  {len(skipped_dupes)} already in the directory")
    print(f"  Total after run:  {len(merged)} businesses ({sum(1 for b in merged if is_published(b))} published)")
    if brand_new_cities:
        names = sorted({b['city'] + ', ' + b['stateCode'] for b in new_records
                         if (b['stateSlug'], b['citySlug']) in brand_new_cities})
        print(f"  New cities (LIVE): {', '.join(names)}")
    if brand_new_states:
        names = sorted({b['state'] for b in new_records if b['stateSlug'] in brand_new_states})
        print(f"  New states (LIVE): {', '.join(names)}")
    if draft_only_cities:
        names = sorted({b['city'] + ', ' + b['stateCode'] for b in new_records
                         if (b['stateSlug'], b['citySlug']) in draft_only_cities})
        print(f"  Staged as DRAFT (not live yet): {', '.join(names)}")
        print(f"  → Run publish_city.py once each city's dataset is complete.")
    if skipped_dupes:
        preview = ', '.join(skipped_dupes[:5])
        more = f" (+{len(skipped_dupes) - 5} more)" if len(skipped_dupes) > 5 else ''
        print(f"  Duplicate names:  {preview}{more}")
    print("─────────────────────────────────────────────────")

    if args.dry_run:
        print("\n🔎 Dry run — no files were written. Remove --dry-run to apply.")
        return

    biz_path.write_text(json.dumps(merged, indent=2))
    city_path.write_text(json.dumps(new_cities, indent=2))
    print(f"\n✅ Wrote {biz_path} and {city_path}")
    print("   Run `npm run build` to publish the new pages.")


if __name__ == '__main__':
    main()

