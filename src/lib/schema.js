import { SITE } from './site.js';

const base = SITE.domain.replace(/\/$/, '');

// ── Organization / WebSite (site-wide, put on homepage) ─────
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.legalName,
    url: base + '/',
    description: SITE.description,
    email: SITE.email,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: base + '/',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: base + '/search/?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

// ── BreadcrumbList ──────────────────────────────────────────
export function breadcrumbSchema(items) {
  // items: [{ name, url }] — url relative or absolute
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url.startsWith('http') ? it.url : base + it.url,
    })),
  };
}

// ── LocalBusiness / HVACBusiness (business detail pages) ────
export function businessSchema(b, url) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: b.name,
    url: url,
    telephone: b.phoneRaw || b.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.street,
      addressLocality: b.city,
      addressRegion: b.stateCode,
      postalCode: b.postalCode,
      addressCountry: 'US',
    },
  };
  if (b.website) schema.sameAs = [b.website];
  if (b.lat && b.lng) {
    schema.geo = { '@type': 'GeoCoordinates', latitude: b.lat, longitude: b.lng };
  }
  if (b.rating > 0 && b.reviews > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: b.rating,
      reviewCount: b.reviews,
      bestRating: 5,
      worstRating: 1,
    };
  }
  if (b.description) schema.description = b.description;
  if (b.email) schema.email = b.email;
  // Opening hours
  if (b.hours) {
    const dayMap = {
      Monday: 'Mo', Tuesday: 'Tu', Wednesday: 'We', Thursday: 'Th',
      Friday: 'Fr', Saturday: 'Sa', Sunday: 'Su',
    };
    const specs = [];
    for (const [day, val] of Object.entries(b.hours)) {
      if (!val || val[0] === 'Closed') continue;
      if (val[0] === 'Open 24 hours') {
        specs.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: day, opens: '00:00', closes: '23:59' });
      }
    }
    if (specs.length) schema.openingHoursSpecification = specs;
  }
  return schema;
}

// ── ItemList (city / state directory pages) ────────────────
export function itemListSchema(businesses, cityUrlFn) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: businesses.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      url: cityUrlFn(b),
    })),
  };
}

// Strips tags for schema.org text fields — FAQ answers may contain live
// links for display, but structured data should be plain text.
function stripHtml(str) {
  return String(str).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

// ── FAQPage (pillar guides + city pages) ───────────────────
export function faqSchema(faqs) {
  // faqs: [{ q, a }] — a may contain inline HTML (links); stripped for schema
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: stripHtml(f.q),
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(f.a) },
    })),
  };
}

// ── DefinedTermSet (glossary guides) ───────────────────────
// Pulls every glossary block out of a guide's sections and emits a
// schema.org DefinedTermSet. This is the markup AI answer engines
// (Perplexity, ChatGPT browsing, Google AI Overviews) use to lift
// canonical definitions, so it's the single biggest LLM-visibility win
// for a dictionary-style page.
export function definedTermSetSchema(guide, url) {
  const terms = [];
  for (const s of guide.sections || []) {
    for (const b of s.blocks || []) {
      if (b.type === 'glossary') {
        for (const t of b.terms || []) {
          terms.push({
            '@type': 'DefinedTerm',
            name: stripHtml(t.term),
            description: stripHtml(t.def),
          });
        }
      }
    }
  }
  if (!terms.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: guide.title,
    description: guide.description,
    url,
    hasDefinedTerm: terms,
  };
}

// ── Article (pillar guides) ────────────────────────────────
export function articleSchema({ title, description, url, datePublished, dateModified }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished,
    dateModified: dateModified || datePublished,
    author: { '@type': 'Organization', name: SITE.legalName },
    publisher: { '@type': 'Organization', name: SITE.legalName },
  };
}
