#!/usr/bin/env python3
"""
publish_city.py — CoolPro directory: go live for one city
─────────────────────────────────────────────────────────
Flips every DRAFT business in a given city to published (removes the
`published: false` flag added by `add_businesses.py --draft`), then
rebuilds cities.json so the city's page, its state page, the sitemap,
and llms.txt all pick it up on the next build.

USAGE
  python3 publish_city.py --city "Houston" --state "Texas"

  Optional flags:
    --dry-run        Show what WOULD change, write nothing
    --data-dir PATH  Path to the folder containing businesses.json /
                      cities.json (default: src/data)

WHAT IT DOES
  1. Finds every business in businesses.json matching the given city
     (by slugified city + state name, so "Houston" / "houston" / "TX" /
     "Texas" all resolve the same way).
  2. Removes their `published: false` flag (they become live).
  3. Rebuilds cities.json from all now-published businesses, so the
     city (and its state, if this was the state's first live city)
     appears in cities.json — which is what makes getStaticPaths()
     generate its page, and what the sitemap / llms.txt pick up.
  4. Prints a summary: how many businesses were published, and whether
     the city and/or state are newly live as a result.

Run `npm run build` afterward to actually generate the new pages.
"""

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path


def slugify(s):
    s = str(s).lower().strip()
    s = re.sub(r"[''&/,.()]", '', s)
    s = re.sub(r'[^a-z0-9]+', '-', s)
    return re.sub(r'-+', '-', s).strip('-')


def is_published(biz):
    return biz.get('published', True) is not False


def rebuild_cities(businesses):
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
    ap.add_argument('--city', required=True, help='City name, e.g. "Houston"')
    ap.add_argument('--state', required=True, help='State name, e.g. "Texas"')
    ap.add_argument('--data-dir', default='src/data', help='Folder with businesses.json / cities.json')
    ap.add_argument('--dry-run', action='store_true', help='Preview changes without writing files')
    args = ap.parse_args()

    data_dir = Path(args.data_dir)
    biz_path = data_dir / 'businesses.json'
    city_path = data_dir / 'cities.json'

    if not biz_path.exists():
        print(f"❌ {biz_path} not found. Run this from the project root, or pass --data-dir.")
        sys.exit(1)

    city_slug = slugify(args.city)
    state_slug = slugify(args.state)

    businesses = json.loads(biz_path.read_text())
    matches = [b for b in businesses if b['citySlug'] == city_slug and b['stateSlug'] == state_slug]

    if not matches:
        print(f"❌ No businesses found for {args.city}, {args.state} "
              f"(looked for citySlug='{city_slug}', stateSlug='{state_slug}').")
        print("   Check the spelling, or confirm you ran add_businesses.py --draft for this city first.")
        sys.exit(1)

    already_live = [b for b in matches if is_published(b)]
    to_publish = [b for b in matches if not is_published(b)]

    print(f"📍 {args.city}, {args.state}: {len(matches)} businesses on file "
          f"({len(already_live)} already live, {len(to_publish)} draft)")

    if not to_publish:
        print("   Nothing to do — this city is already fully live.")
        return

    old_cities = json.loads(city_path.read_text()) if city_path.exists() else []
    old_state_keys = {c['stateSlug'] for c in old_cities}
    was_city_live = any(c['stateSlug'] == state_slug and c['citySlug'] == city_slug for c in old_cities)
    was_state_live = state_slug in old_state_keys

    for b in to_publish:
        b.pop('published', None)

    new_cities = rebuild_cities(businesses)
    is_city_live_now = any(c['stateSlug'] == state_slug and c['citySlug'] == city_slug for c in new_cities)
    is_state_live_now = any(c['stateSlug'] == state_slug for c in new_cities)

    print()
    print("── SUMMARY ─────────────────────────────────────")
    print(f"  Published:  {len(to_publish)} businesses")
    if is_city_live_now and not was_city_live:
        print(f"  {args.city}, {args.state} is now LIVE (new city page will be generated).")
    if is_state_live_now and not was_state_live:
        print(f"  {args.state} is now LIVE as a new state (new state hub page too).")
    print("─────────────────────────────────────────────────")

    if args.dry_run:
        print("\n🔎 Dry run — no files were written. Remove --dry-run to apply.")
        return

    biz_path.write_text(json.dumps(businesses, indent=2))
    city_path.write_text(json.dumps(new_cities, indent=2))
    print(f"\n✅ Wrote {biz_path} and {city_path}")
    print("   Run `npm run build` to publish the new pages.")


if __name__ == '__main__':
    main()
