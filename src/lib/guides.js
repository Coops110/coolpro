// ─────────────────────────────────────────────────────────────
//  PILLAR GUIDES — the informational content that earns ad revenue.
//  Each guide is a hub ("pillar"). Add supporting blog posts that
//  link UP to the relevant pillar to build topical authority.
//
//  These are the highest-volume, highest-intent HVAC informational
//  keywords in the US (verified against Angi / HomeGuide / Carrier /
//  Bryant / Bob Vila SERPs). Written in-house, USA-wide, evergreen.
// ─────────────────────────────────────────────────────────────

export const guides = [
  {
    slug: 'hvac-replacement-cost',
    pillar: true,
    title: 'How Much Does a New HVAC System Cost? (2026 Guide)',
    h1: 'HVAC Replacement Cost: What U.S. Homeowners Really Pay in 2026',
    description:
      'A plain-English breakdown of what a new HVAC system costs in 2026 — by unit type, home size, SEER2 rating and region — plus how to avoid overpaying.',
    keyword: 'hvac replacement cost',
    datePublished: '2026-01-15',
    dateModified: '2026-07-10',
    readTime: 9,
    // Quick-answer box (great for featured snippets + AdSense above-fold)
    quickAnswer:
      'Most U.S. homeowners pay between $5,000 and $12,500 to replace a full HVAC system in 2026, with an average around $7,500. A change-out (no new ductwork) runs $5,000–$11,000; a full install with new ductwork runs $7,000–$16,000. Your price depends on unit type, home size, efficiency (SEER2) and local labor rates.',
    costTable: {
      caption: 'Average installed cost by component (2026, national)',
      rows: [
        ['Central air conditioner', '$3,900 – $7,900'],
        ['Gas furnace', '$3,800 – $12,000'],
        ['Electric furnace', '$1,900 – $5,600'],
        ['Heat pump', '$4,200 – $7,600'],
        ['Ductless mini-split', '$2,000 – $14,500'],
        ['Full HVAC (furnace + AC)', '$5,000 – $12,500'],
        ['Full HVAC + new ductwork', '$7,000 – $16,000'],
      ],
    },
    sections: [
      {
        h2: 'What drives the price',
        body: [
          'Four factors move an HVAC quote more than anything else: the type of system, the size (tonnage/BTU) your home needs, the efficiency rating, and who installs it. A simple furnace swap sits at the low end; a full heat-pump conversion with duct upgrades sits at the top.',
          'Efficiency is measured in SEER2 for cooling and AFUE for gas heating. Higher-rated equipment costs more up front but lowers monthly bills — units above 16 SEER2 typically pay back the difference over their lifespan.',
        ],
      },
      {
        h2: 'Sizing matters more than brand',
        body: [
          'Bigger is not better. An oversized unit short-cycles — switching on and off constantly, wasting energy and wearing out early. An undersized unit never keeps up. A licensed contractor should run a Manual J load calculation based on your square footage, insulation, windows and climate zone before quoting.',
          'A rough rule of thumb is one ton of cooling per 500–600 sq ft, but that is only a starting point — get the load calc.',
        ],
      },
      {
        h2: 'How to avoid overpaying',
        body: [
          'Get at least three itemized quotes so you can compare equipment and labor separately. Schedule during the shoulder seasons (spring and fall) when contractor demand — and pricing — is lower. Check for utility rebates and manufacturer promotions, and ask about financing if you would rather spread the cost.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does a new HVAC system last?',
        a: 'Most systems last 15–20 years. If yours is past 15 and needing frequent repairs, replacement usually beats another repair bill.',
      },
      {
        q: 'Is it cheaper to replace the furnace and AC together?',
        a: 'Usually yes. Combining both installs shares labor, ductwork and electrical work, and matched components run more efficiently. Many contractors offer a package discount.',
      },
      {
        q: 'When is the cheapest time to replace an HVAC system?',
        a: 'Spring and fall. Contractor demand drops between the heating and cooling peaks, which often means lower labor rates and more scheduling flexibility.',
      },
    ],
    // Cluster posts you should write to support this pillar
    cluster: [
      'AC unit cost by tonnage (2, 3, 4, 5 ton)',
      'Gas vs electric furnace: cost comparison',
      'What SEER2 rating should I buy?',
      'HVAC financing & rebates by state',
    ],
    related: ['ac-repair-cost', 'furnace-replacement-cost', 'hiring-an-hvac-contractor', 'hvac-component-lifespan'],
  },

  {
    slug: 'ac-repair-cost',
    pillar: true,
    title: 'AC Repair Cost: 2026 Price Guide by Problem',
    h1: 'How Much Does AC Repair Cost? A 2026 Breakdown',
    description:
      'What common air conditioner repairs cost in 2026 — from capacitors and refrigerant to compressors — and when repair beats replacement.',
    keyword: 'ac repair cost',
    datePublished: '2026-02-02',
    dateModified: '2026-07-10',
    readTime: 7,
    quickAnswer:
      'Most AC repairs cost between $150 and $650 in 2026, with a national average near $350. Minor fixes like a capacitor run $100–$250; refrigerant recharges run $200–$600; a compressor or coil replacement can reach $1,500–$2,800 — the point where replacing the unit often makes more sense.',
    costTable: {
      caption: 'Common AC repairs — average installed cost',
      rows: [
        ['Capacitor replacement', '$100 – $250'],
        ['Contactor replacement', '$120 – $300'],
        ['Refrigerant recharge', '$200 – $600'],
        ['Fan motor replacement', '$300 – $700'],
        ['Evaporator coil', '$650 – $2,300'],
        ['Compressor replacement', '$1,300 – $2,800'],
        ['Diagnostic / service call', '$75 – $200'],
      ],
    },
    sections: [
      {
        h2: 'Repair or replace?',
        body: [
          'A useful rule: if the repair costs more than half the price of a new unit and your system is over 10 years old, replacement is usually the smarter money. Compressor and coil failures are the classic tipping points.',
          'A new, higher-efficiency system also cuts your monthly bills, which offsets part of the replacement cost over time.',
        ],
      },
      {
        h2: 'What a service call includes',
        body: [
          'Most contractors charge a flat diagnostic fee ($75–$200) that is often credited toward the repair if you proceed. Emergency and after-hours visits cost more — one reason 24/7 availability is worth checking when you pick a contractor.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is my AC blowing warm air?',
        a: 'Common causes are low refrigerant, a tripped breaker, a dirty condenser coil or a failed capacitor. A technician can diagnose it during a standard service call.',
      },
      {
        q: 'How much does an emergency AC repair cost?',
        a: 'Expect a premium of $100–$300 over standard rates for nights, weekends and holidays. Contractors that advertise 24/7 service usually publish their emergency pricing.',
      },
    ],
    cluster: [
      'Why is my AC not cooling? 8 causes',
      'AC capacitor replacement: signs & cost',
      'How much refrigerant recharge costs',
    ],
    related: ['hvac-replacement-cost', 'furnace-replacement-cost', 'hvac-component-lifespan'],
  },

  {
    slug: 'furnace-replacement-cost',
    pillar: true,
    title: 'Furnace Replacement Cost (2026): Gas, Electric & Oil',
    h1: 'Furnace Replacement Cost in 2026',
    description:
      'What a new furnace costs in 2026 by fuel type and efficiency (AFUE), plus the signs it is time to replace rather than repair.',
    keyword: 'furnace replacement cost',
    datePublished: '2026-01-28',
    dateModified: '2026-07-10',
    readTime: 6,
    quickAnswer:
      'A new furnace costs $2,800–$6,900 installed on average in 2026, around $4,800 typical. Gas furnaces run $3,800–$12,000, electric $1,900–$5,600, and oil $2,500–$6,000. High-efficiency (90%+ AFUE) models cost more up front but cut heating bills.',
    costTable: {
      caption: 'Furnace cost by fuel type (installed)',
      rows: [
        ['Standard-efficiency gas', '$3,800 – $6,000'],
        ['High-efficiency gas (90%+ AFUE)', '$4,500 – $12,000'],
        ['Electric furnace', '$1,900 – $5,600'],
        ['Oil furnace', '$2,500 – $6,000'],
      ],
    },
    sections: [
      {
        h2: 'AFUE, explained',
        body: [
          'AFUE (Annual Fuel Utilization Efficiency) is the percentage of fuel a furnace turns into usable heat. A 95% AFUE furnace wastes only 5% of its fuel. Higher AFUE costs more up front but lowers your winter bills — the payback depends on your climate and gas prices.',
        ],
      },
      {
        h2: 'Signs it is time to replace',
        body: [
          'Age past 15 years, rising heating bills, uneven heating, frequent repairs, or a cracked heat exchanger (a carbon-monoxide risk) all point to replacement. If your AC is also aging, replacing both together saves on shared labor.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does a furnace last?',
        a: 'A well-maintained furnace lasts 15–20 years. Past 15, repair costs climb and efficiency drops, so replacement often makes financial sense.',
      },
    ],
    cluster: [
      'Gas vs electric furnace: which is cheaper to run?',
      'What AFUE rating do I need?',
      'Furnace not igniting: causes & fixes',
    ],
    related: ['hvac-replacement-cost', 'ac-repair-cost', 'hvac-component-lifespan'],
  },

  {
    slug: 'hiring-an-hvac-contractor',
    pillar: true,
    title: 'How to Hire a Good HVAC Contractor (Checklist)',
    h1: 'How to Hire an HVAC Contractor You Can Trust',
    description:
      'The exact questions to ask, licenses to verify and red flags to avoid before you hire an HVAC contractor — so you get a fair price and a safe install.',
    keyword: 'how to choose an hvac contractor',
    datePublished: '2026-02-14',
    dateModified: '2026-07-10',
    readTime: 8,
    quickAnswer:
      'Before hiring an HVAC contractor, confirm they are licensed and insured, get at least three itemized quotes, check that they run a Manual J load calculation (not just a square-footage guess), and read recent reviews. Never pay in full up front.',
    sections: [
      {
        h2: 'Verify licensing and insurance',
        body: [
          'HVAC work involves refrigerants, gas and high-voltage electrical — all regulated. A legitimate contractor carries a state license and liability insurance, and pulls permits for equipment swaps. Ask for proof of both; walk away from anyone who dodges the question.',
          'EPA Section 608 certification is required for anyone handling refrigerant. NATE certification (North American Technician Excellence) is a strong sign of technician skill, though not legally required.',
        ],
      },
      {
        h2: 'Questions to ask before you sign',
        body: [
          'What size system do I need, and will you run a load calculation? What is the SEER2/AFUE of the equipment you are quoting? What warranty covers parts and labor? Do you offer a maintenance plan? Are permits and disposal of the old unit included in the price?',
        ],
      },
      {
        h2: 'Red flags',
        body: [
          'Sizing by rule-of-thumb alone, quotes that are not itemized, pressure to sign today, demands for full payment up front, no written warranty, or reluctance to show a license. Any one of these is reason to get another quote.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many HVAC quotes should I get?',
        a: 'At least three. Itemized quotes let you compare equipment and labor separately and reveal outliers in either direction.',
      },
      {
        q: 'Should I pay the HVAC contractor up front?',
        a: 'No. A deposit is normal, but avoid paying in full before the work is done and inspected. Reputable contractors do not demand it.',
      },
      {
        q: 'What licenses should an HVAC contractor have?',
        a: 'A state HVAC/mechanical license, liability insurance, and EPA Section 608 certification for refrigerant handling. NATE certification is a bonus.',
      },
    ],
    cluster: [
      'HVAC license requirements by state',
      'Questions to ask before an HVAC install',
      'HVAC maintenance plans: worth it?',
    ],
    related: ['hvac-replacement-cost', 'ac-repair-cost', 'furnace-replacement-cost', 'hvac-component-lifespan'],
  },
  {
    slug: 'hvac-component-lifespan',
    pillar: true,
    pillarLabel: 'Visual Guide',
    title: 'HVAC Component Lifespans & Replacement Costs (2026)',
    h1: 'How Long Does Each HVAC Component Last? 2026 Lifespan & Cost Guide',
    description:
      'How long your AC, furnace, heat pump, boiler and ductwork actually last — and what each costs to replace in 2026, including the A2L refrigerant shift driving prices up.',
    keyword: 'hvac component lifespan',
    datePublished: '2026-07-14',
    dateModified: '2026-07-14',
    readTime: 10,
    heroImage: {
      src: '/images/guides/hvac-component-lifespan-cost-infographic.png',
      alt: 'Infographic comparing HVAC component lifespans and 2026 replacement costs for central AC, heat pumps, gas furnaces, boilers, mini-splits and ductwork',
      caption: 'National averages for lifespan and installed replacement cost, 2026.',
    },
    quickAnswer:
      'Central air conditioners last 12–18 years, heat pumps 10–16 years, gas furnaces 15–25 years, and boilers 20–30 years. 2026 replacement costs run from about $3,000 for ductwork up to $16,000+ for a heat pump system, driven partly by the ongoing shift to A2L refrigerants raising equipment costs 15–30% over the last three years.',
    statCards: {
      intro: 'Compare the expected service window of major systems against current national average installation costs.',
      cards: [
        {
          title: 'Central air conditioner',
          rows: [['Avg. lifespan', '12 – 18 years'], ['2026 replacement', '$6,000 – $13,000+']],
          barPercent: 60,
          barColor: '--ember',
          note: 'Longevity is highly sensitive to annual maintenance and coastal salt-air exposure.',
        },
        {
          title: 'Heat pump system',
          rows: [['Avg. lifespan', '10 – 16 years'], ['2026 replacement', '$7,000 – $16,000+']],
          barPercent: 53,
          barColor: '--teal',
          note: 'Year-round use (heating and cooling) wears components faster than AC-only systems.',
        },
        {
          title: 'Gas furnace',
          rows: [['Avg. lifespan', '15 – 25 years'], ['2026 replacement', '$4,500 – $9,500']],
          barPercent: 83,
          barColor: '--gold',
          note: 'Simpler mechanical parts let furnaces often outlast cooling-specific components.',
        },
      ],
    },
    sections: [
      {
        h2: 'Why HVAC economics changed in 2026',
        body: [
          'If you have not shopped for a new HVAC system since 2020, you are entering a different market. Two factors have shifted the useful service window and replacement costs for U.S. homeowners.',
        ],
      },
      {
        h2: 'The A2L refrigerant transition',
        body: [
          'The EPA\'s phase-down of R-410A refrigerant has reached its most consequential stage. New systems must now use A2L refrigerants such as R-454B or R-32, which are more environmentally friendly but run at different pressures and safety standards than older equipment.',
        ],
        list: [
          '<strong>Compatibility:</strong> you cannot simply recharge an old system with a new refrigerant type — if your outdoor unit fails, the indoor evaporator coil often needs replacing too, for compatibility.',
          '<strong>Cost impact:</strong> redesigning equipment for A2L sensors and safety mitigations has pushed equipment costs up 15–30% over the last three years.',
        ],
      },
      {
        h2: 'The "climate tax" on longevity',
        body: [
          'National lifespan averages are often optimistic. Data from our directory of <a href="/hvac/texas/">HVAC contractors in Texas</a> and other high-heat regions shows systems in demand markets like Houston, Phoenix or Miami often reach terminal failure 3–5 years earlier than the national average, due to compressor fatigue from near-constant summer cycling.',
        ],
      },
      {
        h2: 'Additional decision factors',
        list: [
          '<strong>The "three strikes" rule:</strong> three or more major repairs (capacitor, blower motor, refrigerant leak) in three years means the system is in a repair spiral.',
          '<strong>The 50% rule:</strong> if a single repair costs more than half the price of a new, warrantied system, replacement is the logical choice.',
          '<strong>Efficiency gains:</strong> moving from an old 10 SEER unit to a 2026-standard 17 SEER2 system can cut monthly energy bills 30–50%, often paying back the cost gap within five years.',
        ],
      },
      {
        h2: 'How we source these 2026 estimates',
        body: [
          'AirProHQ draws on three sources to keep this guide current: anonymized data from our <a href="/hvac/">network of verified HVAC contractors</a> across the U.S.; wholesale equipment price tracking from major manufacturers as they roll out A2L-compliant product lines; and regional labor-rate surveys, since replacing a unit in a market like <a href="/hvac/texas/league-city/">League City, TX</a> involves different overhead than a rural market.',
        ],
      },
      {
        h2: 'Regional lifespan adjusters',
        body: [
          'Climate is the biggest single factor in how long a system actually lasts. Use these adjustments against the national averages above:',
        ],
        list: [
          '<strong>Coastal areas</strong> (within 5 miles of the ocean): subtract roughly 25% from expected lifespan — salt air accelerates coil corrosion. Relevant for <a href="/hvac/texas/galveston/">Galveston</a> and similar coastal markets.',
          '<strong>Desert / high-heat zones:</strong> subtract roughly 15% due to high-cycle fatigue during 100°F+ summers.',
          '<strong>Temperate climates:</strong> add 10–15% if the system runs only 3–4 months a year.',
        ],
      },
    ],
    calloutBox: {
      label: 'Expert tip',
      text: '2026 is projected to be a record year for HVAC replacements — roughly 3.5 million units — as systems installed during the 2005–2007 housing boom reach the end of their typical 20-year service life.',
    },
    dataTable: {
      caption: 'Full component lifecycle comparison — 2026 installed cost',
      headers: ['Component', 'Expected lifespan', 'Replacement cost (installed)'],
      rows: [
        ['Central AC unit', '12 – 18 years', '$6,000 – $13,000+'],
        ['Heat pump (electric)', '10 – 16 years', '$7,000 – $16,000+'],
        ['Gas furnace', '15 – 25 years', '$4,500 – $9,500'],
        ['Boiler system', '20 – 30 years', '$6,500 – $12,000'],
        ['Ductless mini-split (multi-zone)', '10 – 18 years', '$4,000 – $10,000'],
        ['Ductwork replacement', '20 – 25 years', '$3,000 – $7,000'],
        ['Smart thermostat', '8 – 12 years', '$250 – $600'],
      ],
    },
    formula: {
      label: 'The repair-vs-replace formula',
      formula: '(Age of unit in years) × (Repair quote)',
      resultText: 'If the result is <strong>over $7,000</strong>, replacement is typically the better value — the older the system, the less a given repair bill is worth spending.',
      example: 'Worked example: a 12-year-old AC needing an $800 repair scores 12 × $800 = $9,600 — over the threshold, so replacement wins. The same $800 repair on a 4-year-old unit scores just $3,200 — well worth fixing.',
    },
    faqs: [
      {
        q: 'Why is HVAC replacement so much more expensive in 2026?',
        a: 'The A2L refrigerant transition required a redesign of system components, and a persistent shortage of skilled technicians has pushed labor rates up roughly 20% since 2023.',
      },
      {
        q: 'Can I still get R-410A refrigerant for my 10-year-old system?',
        a: 'Yes, but it is getting expensive as the EPA phases down supply — a simple recharge can now cost $800–$1,500, which makes standard <a href="/guides/ac-repair-cost/">AC repair costs</a> much harder to justify on an aging system.',
      },
      {
        q: 'Is it worth replacing my furnace when I replace my AC?',
        a: 'Usually, yes. A matched system ensures both units are optimized for the same refrigerant and SEER2 efficiency standard, and typically saves $1,500–$2,500 in labor versus doing them separately.',
      },
      {
        q: 'How do I know if my contractor is giving me a fair 2026 price?',
        a: 'Check independent ratings and get multiple quotes. Our <a href="/guides/hiring-an-hvac-contractor/">guide to hiring an HVAC contractor</a> covers the exact questions to ask and how to verify you are getting a current-market price.',
      },
    ],
    cluster: [
      'How A2L refrigerants changed HVAC pricing',
      'HVAC lifespan by climate zone',
      'Signs your AC compressor is failing',
      '10 SEER vs 17 SEER2: real energy bill comparison',
    ],
    related: ['hvac-replacement-cost', 'ac-repair-cost', 'furnace-replacement-cost', 'hiring-an-hvac-contractor'],
  },
];

export function getGuide(slug) {
  return guides.find((g) => g.slug === slug);
}
