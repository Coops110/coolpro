import allBusinesses from '../data/businesses.json';
import cities from '../data/cities.json';

// Businesses can be staged as drafts (published: false) by
// add_businesses.py --draft when expanding into a new city that isn't
// ready to go live yet. Filtering here — the single import point for
// businesses.json — means every getter below, and therefore every page,
// the sitemap, and llms.txt, is automatically draft-safe with no need
// to remember to filter in each individual file.
const businesses = allBusinesses.filter((b) => b.published !== false);

// ── BUSINESSES ──────────────────────────────────────────────
export function getAllBusinesses() {
  return businesses;
}

export function getBusinessesByCity(stateSlug, citySlug) {
  return businesses
    .filter((b) => b.stateSlug === stateSlug && b.citySlug === citySlug)
    .sort(sortByQuality);
}

export function getBusinessesByState(stateSlug) {
  return businesses.filter((b) => b.stateSlug === stateSlug).sort(sortByQuality);
}

export function getBusiness(stateSlug, citySlug, slug) {
  return businesses.find(
    (b) => b.stateSlug === stateSlug && b.citySlug === citySlug && b.slug === slug
  );
}

// Rank: rated businesses first, then by a blended rating × review-confidence score.
export function sortByQuality(a, b) {
  const score = (x) => (x.rating || 0) * Math.log10((x.reviews || 0) + 1);
  return score(b) - score(a);
}

// ── CITIES / STATES ─────────────────────────────────────────
export function getAllCities() {
  return cities;
}

export function getCitiesByState(stateSlug) {
  return cities.filter((c) => c.stateSlug === stateSlug).sort((a, b) => b.count - a.count);
}

export function getCity(stateSlug, citySlug) {
  return cities.find((c) => c.stateSlug === stateSlug && c.citySlug === citySlug);
}

export function getAllStates() {
  const map = new Map();
  for (const c of cities) {
    if (!map.has(c.stateSlug)) {
      map.set(c.stateSlug, {
        stateSlug: c.stateSlug,
        stateCode: c.stateCode,
        state: c.state,
        count: 0,
        cityCount: 0,
      });
    }
    const s = map.get(c.stateSlug);
    s.count += c.count;
    s.cityCount += 1;
  }
  return [...map.values()].sort((a, b) => b.count - a.count);
}

export function getState(stateSlug) {
  return getAllStates().find((s) => s.stateSlug === stateSlug);
}

// ── SITE-WIDE STATS (for homepage trust bar) ────────────────
export function getSiteStats() {
  const rated = businesses.filter((b) => b.rating > 0);
  const avg = rated.reduce((s, b) => s + b.rating, 0) / (rated.length || 1);
  return {
    businesses: businesses.length,
    cities: cities.length,
    states: getAllStates().length,
    avgRating: Math.round(avg * 10) / 10,
    totalReviews: businesses.reduce((s, b) => s + b.reviews, 0),
  };
}

// ── FORMATTING ──────────────────────────────────────────────
export function formatReviews(n) {
  return (n || 0).toLocaleString('en-US');
}

// Human "open now" style summary for hours
export function hoursSummary(b) {
  if (!b.hours) return null;
  if (b.open24) return 'Open 24 hours';
  const first = Object.values(b.hours).find((v) => v && v[0] && v[0] !== 'Closed');
  return first ? first[0] : 'Call for hours';
}
