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
    related: ['ac-repair-cost', 'furnace-replacement-cost', 'hiring-an-hvac-contractor', 'hvac-component-lifespan', 'hvac-tax-credits-a2l-refrigerant-guide', 'hvac-market-cost-drivers-2026'],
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
    related: ['hvac-replacement-cost', 'furnace-replacement-cost', 'hvac-component-lifespan', 'hvac-tax-credits-a2l-refrigerant-guide', 'hvac-market-cost-drivers-2026'],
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
    related: ['hvac-replacement-cost', 'ac-repair-cost', 'hvac-component-lifespan', 'hvac-tax-credits-a2l-refrigerant-guide', 'hvac-market-cost-drivers-2026'],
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
    related: ['hvac-replacement-cost', 'ac-repair-cost', 'furnace-replacement-cost', 'hvac-component-lifespan', 'hvac-tax-credits-a2l-refrigerant-guide', 'hvac-market-cost-drivers-2026'],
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
    related: ['hvac-replacement-cost', 'ac-repair-cost', 'furnace-replacement-cost', 'hiring-an-hvac-contractor', 'hvac-tax-credits-a2l-refrigerant-guide', 'hvac-market-cost-drivers-2026'],
  },
  {
    slug: 'hvac-tax-credits-a2l-refrigerant-guide',
    pillar: true,
    pillarLabel: '2026 Industry Report',
    title: 'HVAC Tax Credits, Rebates & A2L Refrigerant Costs (2026 Guide)',
    h1: '2026 HVAC Costs: A2L Refrigerants, Tax Credits & What to Expect',
    description:
      'Why HVAC costs are climbing in 2026 because of the A2L refrigerant transition, and how federal tax credits and rebates (25C, HEEHRA) can offset the price of a new system.',
    keyword: 'hvac tax credits and a2l refrigerant costs',
    datePublished: '2026-07-14',
    dateModified: '2026-07-14',
    readTime: 9,
    heroImage: {
      src: '/images/guides/hvac-tax-credits-a2l-cost-infographic.png',
      alt: 'Infographic showing 2026 HVAC industry stats: 15-25 year average lifespan, $5K-$22K replacement cost, and 30% cost increase from the A2L refrigerant transition',
      caption: 'National 2026 snapshot: lifespan, replacement cost, and the A2L-driven cost increase.',
    },
    quickAnswer:
      'The HVAC industry hit a major shift in 2026: the EPA phase-down of R-410A refrigerant means nearly all new systems now use A2L refrigerants (R-454B or R-32), pushing equipment costs up roughly 30% versus legacy units. A full replacement now runs $5,000–$22,000 depending on system type. Federal tax credits (up to $2,000 via 25C) and rebates (up to $8,000 via HEEHRA) can offset a meaningful part of that increase.',
    sections: [
      {
        h2: 'The 2026 HVAC reality check',
        body: [
          'As of July 2026, the HVAC industry is navigating its biggest shift in decades. The phase-out of R-410A refrigerant in favor of mildly-flammable A2L refrigerants (R-454B and R-32) has changed the rules on maintenance and replacement costs. AirProHQ tracks these shifts so homeowners are not caught off guard by rising equipment costs or a shortened system lifespan from improper installation.',
        ],
        blocks: [
          {
            type: 'bigStats',
            cards: [
              { value: '15–25', label: 'Years avg. lifespan', caption: 'Typical range for major components with proper maintenance.' },
              { value: '$5K–$22K', label: 'Replacement cost', caption: '2026 total project cost including hardware, labor and new safety sensors.' },
              { value: '30%', label: 'Cost increase', caption: 'Average price jump for A2L-compliant systems vs. legacy units.' },
            ],
          },
          {
            type: 'p',
            text: 'For a full year-by-year breakdown of how long each HVAC component actually lasts, see our <a href="/guides/hvac-component-lifespan/">component lifespan guide</a> — this article focuses on what is driving 2026 pricing and how to offset it.',
          },
        ],
      },
      {
        h2: 'The A2L factor: why costs are climbing',
        blocks: [
          {
            type: 'alert',
            label: 'Critical update',
            text: 'As of 2026, EPA regulations have restricted production of R-410A. Nearly all new systems now use A2L refrigerants, which require specialized leak-detection sensors and handling equipment.',
          },
          {
            type: 'p',
            text: 'It used to be common to replace just the outdoor AC unit while keeping the existing indoor furnace or coil. In 2026, that kind of partial replacement is largely gone. A2L refrigerants run at higher pressures and need specific lubricants — mixing an old coil with a new condenser voids the warranty and can cause the system to fail within months.',
          },
        ],
        list: [
          '<strong>Leak-detection sensors:</strong> mandatory in new systems to detect mildly flammable A2L refrigerants, adding roughly $500–$1,000 to equipment cost.',
          '<strong>Mitigation boards:</strong> electronic controllers that automatically shut the system down and run the blower if a leak is detected.',
          '<strong>Upgraded service tools:</strong> technicians now need specialized, spark-proof gauges to safely service 2026-era units.',
        ],
      },
      {
        h2: '2026 replacement cost estimates',
        body: [
          'Labor shortages and material costs continue to drive pricing. Below are national averages for full installations at current 2026 market rates — for a full component-by-component breakdown, see our <a href="/guides/hvac-replacement-cost/">HVAC replacement cost guide</a>.',
        ],
        blocks: [
          {
            type: 'bigStats',
            cards: [
              { title: 'Central AC & gas furnace', value: '$10,000–$18,000', caption: 'Includes outdoor unit, indoor coil, furnace and basic duct modifications.' },
              { title: 'Heat pump system', value: '$8,000–$16,000', caption: 'Before federal tax credits. High-efficiency cold-climate models can exceed $20,000.' },
              { title: 'A2L refrigerant recharge', value: '$600–$1,200', caption: 'Servicing a leak on an R-454B system now runs 20–30% more than legacy R-410A.' },
            ],
          },
          {
            type: 'highlight',
            title: 'Legacy system warning (R-410A)',
            text: 'A system installed between 2010 and 2024 most likely uses R-410A. Recharging these systems has seen a 40–70% price spike as the supply of the old refrigerant is legally restricted. In some cases an <a href="/guides/ac-repair-cost/">AC repair</a> involving refrigerant can cost nearly as much as a down payment on a new system.',
          },
        ],
      },
      {
        h2: 'Reducing the burden: tax credits and rebates',
        body: [
          'Equipment costs are higher, but the federal Inflation Reduction Act (IRA) provides meaningful relief for homeowners upgrading to high-efficiency systems in 2026.',
        ],
        list: [
          '<strong>25C tax credit:</strong> claim 30% of project cost, capped at $2,000 a year for heat pumps or $600 for high-efficiency central AC.',
          '<strong>HEEHRA rebates:</strong> depending on state and household income, point-of-sale rebates of up to $8,000 may be available.',
          '<strong>Utility incentives:</strong> many local providers in markets like Houston or <a href="/hvac/texas/galveston/">Galveston</a> offer $500–$1,500 rebates for SEER2 ratings of 17.0+.',
        ],
      },
      {
        h2: 'Our methodology',
        body: [
          'This guide is compiled from four sources, kept current for the 2026 market:',
        ],
        list: [
          '<strong>Department of Energy (DOE):</strong> 2026 efficiency mandates and A2L transition guidelines.',
          '<strong>EPA:</strong> refrigerant phase-down schedules.',
          '<strong>Contractor survey data:</strong> pricing gathered from our directory of <a href="/hvac/texas/">Texas HVAC contractors</a> and national partners.',
          '<strong>Manufacturer pricing:</strong> MSRP shifts from major brands including Trane, Carrier and Rheem for A2L-compliant hardware.',
        ],
        listType: 'ol',
      },
    ],
    faqs: [
      {
        q: 'Is my old R-410A system illegal to use in 2026?',
        a: 'No. You can keep using and maintaining your existing system. The cost of R-410A refrigerant for repairs will keep rising as supply is phased out, and if a major component like the compressor fails, replacement usually becomes the only viable option.',
      },
      {
        q: 'What is a SEER2 rating and why does it matter for cost?',
        a: 'SEER2 is the current efficiency standard. Systems with higher SEER2 ratings (18+) cost more upfront but qualify for larger federal tax credits and have the lowest monthly running costs.',
      },
      {
        q: 'Can I just replace my evaporator coil with an A2L-ready one?',
        a: 'Usually not. Because the new refrigerants behave differently, the indoor coil and outdoor condenser need to be matched, so most 2026 installations require a full system change-out for safety and warranty compliance.',
      },
      {
        q: 'How do I find a contractor who knows how to handle A2L refrigerants?',
        a: 'Look for technicians with updated EPA Section 608 certification that covers A2L handling. Our <a href="/guides/hiring-an-hvac-contractor/">hiring guide</a> has a checklist of questions to ask before signing a contract.',
      },
    ],
    cluster: [
      '25C tax credit vs. HEEHRA rebate: which applies to you?',
      'State-by-state HVAC rebate finder',
      'A2L refrigerant safety: what homeowners should know',
      'How to budget for a full HVAC change-out in 2026',
    ],
    related: ['hvac-component-lifespan', 'hvac-replacement-cost', 'ac-repair-cost', 'furnace-replacement-cost'],
  },
  {
    slug: 'hvac-market-cost-drivers-2026',
    pillar: true,
    pillarLabel: '2026 Market Report',
    title: "Why HVAC Costs Spiked in 2026: Tariffs, Materials & Market Data",
    h1: "2026 HVAC Market Snapshot: What's Really Driving Costs Up",
    description:
      'Why a full HVAC system now costs $11,590–$14,100 nationally — tariffs, material inflation, the A2L refrigerant premium and SEER2 mandates, explained with 2026 market data.',
    keyword: 'why is hvac so expensive 2026',
    datePublished: '2026-07-14',
    dateModified: '2026-07-14',
    readTime: 8,
    heroImage: {
      src: '/images/guides/hvac-market-cost-drivers-infographic.png',
      alt: 'Infographic showing 2026 HVAC market snapshot: $11,590-$14,100 average full system cost, 25% refrigerant premium, 30% lower energy bills with SEER2, and $225/year average maintenance plan',
      caption: "2026 market snapshot: what's pushing HVAC costs higher, and where the savings are.",
    },
    quickAnswer:
      "A full HVAC system now averages $11,590–$14,100 nationally in 2026, up sharply from a few years ago. Three forces are driving it: the mandatory shift to A2L refrigerants (a 20–30% equipment premium), stricter SEER2 efficiency rules, and volatile material costs — including a 145% tariff on certain imported components and 10–15% annual inflation in specialized labor. Upgrading to a SEER2-compliant system can offset some of this with roughly 30% lower energy bills.",
    sections: [
      {
        h2: '2026 HVAC market snapshot',
        body: [
          "If you haven't replaced an HVAC system since 2020, current pricing can be a shock. Several forces have converged at once to push the market to these levels.",
        ],
        blocks: [
          {
            type: 'bigStats',
            cards: [
              { value: '$11,590–$14,100', label: 'Avg. full system cost', caption: 'National average for a 2,000–2,500 sq ft home.' },
              { value: '+25%', label: 'Refrigerant premium', caption: 'A2L-compliant systems vs. legacy R-410A equipment.' },
              { value: '30% lower', label: 'Energy bills (SEER2)', caption: 'Typical savings upgrading from a 10-year-old system.' },
              { value: '$225 / yr', label: 'Avg. maintenance plan', caption: 'Typical cost of an annual service agreement.' },
            ],
          },
        ],
      },
      {
        h2: 'Three forces pushing prices up',
        body: [
          '<strong>The A2L refrigerant transition.</strong> As of January 1, 2026, newly manufactured residential AC systems must use A2L refrigerants such as R-454B or R-32. These have roughly 78% lower global warming potential than outgoing R-410A, but being mildly flammable, they require safety sensors, redesigned compressors and specialized technician training — a 20–30% price premium over legacy units. See our <a href="/guides/hvac-tax-credits-a2l-refrigerant-guide/">A2L refrigerant and tax credit guide</a> for the full breakdown, including how federal incentives can offset it.',
          '<strong>SEER2 efficiency mandates.</strong> The current efficiency standard, SEER2, uses a more rigorous test that mirrors real-world duct pressure. Units built to this standard cost more to manufacture, but can cut monthly cooling bills by roughly 30% versus a 10-year-old system.',
          '<strong>Material inflation and tariffs.</strong> Copper, steel and aluminum prices remain volatile, and a 145% tariff on specific imported components — combined with 10–15% annual inflation in specialized HVAC labor — has pushed even a simple, single-component job into the $5,000+ range.',
        ],
      },
      {
        h2: 'One item missing from most cost guides: whole-home dehumidifiers',
        body: [
          'Beyond the core system, more 2026 installs are pairing in a whole-home dehumidifier — typically $2,100–$4,500 installed, with an 8–12 year lifespan. It is a smaller line item, but worth budgeting for if humidity control has been a persistent issue in your home.',
        ],
      },
      {
        h2: 'Repair or replace?',
        body: [
          'We cover the full repair-vs-replace formula, with a worked example, in our <a href="/guides/hvac-component-lifespan/">HVAC component lifespan guide</a> — worth reading before you commit to either option. As a quick gut-check: a unit over 12 years old, needing a compressor or coil, or still running on discontinued R-22 refrigerant, usually favors replacement. A unit under 8 years old with a simple electrical fault (capacitor, contactor) and a history of annual maintenance usually favors repair.',
        ],
      },
    ],
    faqs: [
      {
        q: "Why is my quote so much higher than my neighbor's was a few years ago?",
        a: 'Costs have spiked from the combination of the 2026 EPA refrigerant mandate, a 145% tariff on specific imported materials, and the added complexity of SEER2-compliant hardware — not any one factor alone.',
      },
      {
        q: 'Are there incentives for switching to a heat pump?',
        a: 'Yes — many homeowners qualify for federal tax credits and utility rebates that can offset $2,000 or more of the installation cost. See our <a href="/guides/hvac-tax-credits-a2l-refrigerant-guide/">tax credits and rebates guide</a> for the current 2026 amounts and eligibility.',
      },
      {
        q: 'Is a home maintenance agreement worth the $225 a year?',
        a: 'Usually, yes. Annual maintenance catches small issues (like a failing capacitor) before they become expensive repairs, and most manufacturer warranties require documented annual service to stay valid.',
      },
    ],
    cluster: [
      'Copper and steel price trends and what they mean for HVAC quotes',
      'Whole-home dehumidifier cost and buying guide',
      'HVAC maintenance plans: what should be included',
      '145% tariff explained: which HVAC parts are affected',
    ],
    related: ['hvac-component-lifespan', 'hvac-tax-credits-a2l-refrigerant-guide', 'hvac-replacement-cost', 'ac-repair-cost'],
  },
  {
    slug: 'seer2-efficiency-comparison-2026',
    pillar: true,
    pillarLabel: '2026 Efficiency Report',
    title: 'SEER2 Efficiency & Energy Savings Comparison (2026 Guide)',
    h1: '2026 SEER2 Efficiency & Energy Savings Comparison',
    description:
      'Compare 2026 SEER2 efficiency tiers, regional DOE minimums, the A2L refrigerant transition and projected annual energy savings — with a focus on what pays back fastest in hot climates like Texas.',
    keyword: 'seer2 efficiency comparison',
    datePublished: '2026-07-14',
    dateModified: '2026-07-14',
    readTime: 8,
    quickAnswer:
      'SEER2 is the current federal efficiency standard, and its numbers run about 4.5%–5% lower than the old SEER scale because the test now mimics real ductwork pressure — the units are not less efficient, the yardstick just got tougher. The 2026 federal minimum is 13.4 SEER2 in the North and 14.3 SEER2 in the South (including Texas). Moving from a code-minimum unit to 16.0 SEER2+ can cut cooling costs 12%–30% and unlock federal tax credits; in hot climates the payback is fastest.',
    dataTable: {
      caption: '2026 SEER2 efficiency tiers vs. legacy SEER and estimated annual savings',
      headers: ['Efficiency tier', 'SEER2 rating', 'Old SEER approx.', 'Est. annual savings*', 'Primary benefit'],
      rows: [
        ['Baseline (North min)', '13.4 SEER2', '14.0 SEER', 'Reference', 'Lowest upfront cost'],
        ['Standard (South min)', '14.3 SEER2', '15.0 SEER', '7%–10%', 'Texas regulatory minimum'],
        ['High efficiency', '15.2–16.0 SEER2', '16.0–16.8 SEER', '12%–18%', 'Tax credit eligibility (25C)'],
        ['Premium', '17.0–19.0 SEER2', '18.0–20.0 SEER', '20%–30%', 'Maximum ROI for hot climates'],
        ['Top tier (variable)', '20.0+ SEER2', '21.0+ SEER', '35%+', 'Ultra-quiet; humidity control'],
      ],
    },
    sections: [
      {
        h2: 'Understanding the 2026 efficiency landscape',
        body: [
          'Choosing an air conditioner in 2026 is more involved than it was a few years ago. The industry has fully moved to <strong>SEER2 (Seasonal Energy Efficiency Ratio 2)</strong>, a stricter test that reflects real-world ductwork, and a federal mandate now requires new systems to use low-GWP <strong>A2L refrigerants</strong> such as R-454B or R-32. For the cost side of that refrigerant change, see our <a href="/guides/hvac-tax-credits-a2l-refrigerant-guide/">A2L refrigerant &amp; tax credit guide</a>.',
        ],
        blocks: [
          {
            type: 'highlight',
            title: 'The "testing adjustment" fact',
            text: 'SEER2 ratings are typically 4.5%–5% lower than their legacy SEER counterparts. This does not mean the units are less efficient — the test now applies higher external static pressure (0.1 to 0.5 in. water gauge) to better mimic how a system actually performs once connected to your home\u2019s ducts.',
          },
        ],
      },
      {
        h2: 'Regional minimums: why location matters',
        body: [
          'The Department of Energy divides the U.S. into three regions with different minimum SEER2 requirements. Because AirProHQ currently focuses on <a href="/hvac/texas/">Texas</a>, it is worth noting Texas falls under the tougher Southern/Southwest standard.',
        ],
        blocks: [
          {
            type: 'bigStats',
            cards: [
              { title: 'Northern region', value: '13.4 SEER2', caption: 'Minimum for central air conditioners. Lower cooling demand allows a lower entry requirement.' },
              { title: 'Southern region (Texas)', value: '14.3 SEER2', caption: 'Mandatory for AC systems under 45,000 BTU, reflecting long, intense cooling seasons.' },
              { title: 'Southwest (dry)', value: '14.3 SEER2 + EER2', caption: 'Adds a separate EER2 requirement to guarantee performance during peak afternoon heat.' },
            ],
          },
        ],
      },
      {
        h2: 'The 2026 refrigerant transition (A2L)',
        blocks: [
          {
            type: 'alert',
            label: 'Critical update',
            text: 'The phase-out of R-410A is complete for new equipment. Most systems manufactured after January 1, 2026 use A2L refrigerants (R-454B or R-32), which require built-in leak-detection sensors.',
          },
        ],
        list: [
          '<strong>Efficiency gains:</strong> A2L systems are inherently more efficient, often adding a 5%–10% boost in thermodynamic performance over older R-410A models.',
          '<strong>Safety features:</strong> because A2L refrigerants are mildly flammable, 2026 models include mandatory leak-detection sensors and mitigation boards.',
          '<strong>Cost drivers:</strong> expect a $500–$1,000 premium for the added safety hardware — see our <a href="/guides/hvac-market-cost-drivers-2026/">2026 market cost drivers guide</a> for the full picture.',
        ],
      },
      {
        h2: 'Projected energy savings in hot climates',
        body: [
          'In markets like <a href="/hvac/texas/league-city/">League City</a>, <a href="/hvac/texas/galveston/">Galveston</a> and Pasadena, air conditioners run far more hours than the national average, which makes the jump from 14.3 SEER2 to 16.0 SEER2 much more financially attractive.',
          'If you are replacing a 15-year-old unit (likely around 10 SEER by today\u2019s degraded standards), moving to roughly 15.2 SEER2 can cut a monthly cooling bill by 40%–50%. Over a 10-year lifespan, that saving often covers the entire equipment upgrade. For the full price picture, see our <a href="/guides/hvac-replacement-cost/">HVAC replacement cost guide</a>.',
        ],
      },
      {
        h2: 'How to maximize your ROI in 2026',
        list: [
          '<strong>Target the 16.0 SEER2 threshold:</strong> under the Inflation Reduction Act (25C), homeowners can claim up to $600 for high-efficiency central AC or up to $2,000 for heat pumps — most units must hit at least 16 SEER2 to qualify.',
          '<strong>Check for local rebates:</strong> many utility providers offer instant rebates for variable-speed systems.',
          '<strong>Vet your installer:</strong> a high-efficiency unit underperforms if the ductwork is not sized correctly — use our <a href="/guides/hiring-an-hvac-contractor/">guide to hiring an HVAC contractor</a>.',
        ],
        listType: 'ol',
      },
    ],
    faqs: [
      {
        q: 'Is SEER2 better than SEER?',
        a: 'It is more accurate rather than simply "better." SEER2 does not mean the machine is superior, but the rating gives a more realistic expectation of how the unit performs once connected to the restrictive ductwork in a real home.',
      },
      {
        q: 'Can I still buy R-410A units in 2026?',
        a: 'Manufacturers stopped producing R-410A systems at the end of 2024/2025, so limited "new old stock" may still exist. However, 2026 installations predominantly use A2L refrigerants, and choosing the new standard is advised for better long-term parts availability.',
      },
      {
        q: 'What is the minimum SEER2 rating for Texas?',
        a: 'In Texas, the minimum for a new central air conditioner under 5 tons is 14.3 SEER2. For larger residential systems it is 13.8 SEER2.',
      },
      {
        q: 'How long does a 2026 SEER2 system last?',
        a: 'With proper maintenance, a modern high-efficiency system should last 12 to 15 years. See our <a href="/guides/hvac-component-lifespan/">HVAC component lifespan guide</a> for a component-by-component breakdown.',
      },
    ],
    cluster: [
      'What SEER2 rating should I buy for my climate zone?',
      'SEER2 vs EER2: what the second number means',
      'Variable-speed vs single-stage AC: is the upgrade worth it?',
      'How to read an HVAC efficiency label in 2026',
    ],
    related: ['hvac-tax-credits-a2l-refrigerant-guide', 'hvac-market-cost-drivers-2026', 'hvac-replacement-cost', 'hvac-component-lifespan'],
  },
  {
    slug: 'hvac-glossary-2026',
    pillar: true,
    pillarLabel: '2026 Reference',
    isGlossary: true,
    title: "The Homeowner's HVAC Glossary: 30+ Terms for 2026",
    h1: "The Homeowner's HVAC Dictionary (2026)",
    description:
      'A plain-English glossary of the HVAC terms that matter most in 2026 — A2L refrigerants, SEER2 standards, core hardware, indoor air quality and smart-home tech — so you know exactly what your technician means.',
    keyword: 'hvac glossary',
    datePublished: '2026-07-14',
    dateModified: '2026-07-14',
    readTime: 7,
    quickAnswer:
      'The HVAC industry changed more in 2026 than in the previous decade: R-410A refrigerant is being phased out in favor of mildly-flammable A2L refrigerants (R-454B, R-32), and efficiency is now measured on the stricter SEER2 scale. This glossary defines the terms homeowners run into most — from AFUE and Manual J to leak-mitigation systems and geofencing thermostats — in plain English.',
    sections: [
      {
        h2: '2026 regulatory & refrigerant terms',
        blocks: [
          {
            type: 'glossary',
            terms: [
              { term: 'A2L Refrigerants', badge: 'Critical 2026 term', def: 'A class of mildly-flammable, low-GWP refrigerants including R-454B and R-32 that replaced R-410A in systems manufactured after January 1, 2026.', note: 'Why it matters: nearly all new equipment now uses these.' },
              { term: 'AIM Act', badge: 'Regulation', def: 'The American Innovation and Manufacturing Act, the federal law mandating the phase-down of HFC refrigerants.', note: 'Why it matters: this is the driving force behind the 2026 equipment changes.' },
              { term: 'GWP (Global Warming Potential)', badge: 'Environmental', def: 'A measure of how much heat a refrigerant traps in the atmosphere. The 2026 limit for residential AC is a GWP of 700.', note: 'For reference: R-410A had a GWP of 2,088; R-454B is around 466.' },
              { term: 'R-454B', badge: 'Refrigerant', def: 'The primary A2L refrigerant chosen by many major manufacturers, such as Carrier and Trane, for the 2026 transition.' },
              { term: 'R-32', badge: 'Refrigerant', def: 'A single-component A2L refrigerant used heavily by Daikin and Goodman, chosen partly because it is easier to recycle.' },
              { term: 'Leak Mitigation System', badge: 'Safety', def: 'Safety sensors and fans built into 2026 A2L units that activate automatically if a refrigerant leak is detected.' },
            ],
          },
        ],
      },
      {
        h2: 'Efficiency & performance ratings',
        blocks: [
          {
            type: 'glossary',
            terms: [
              { term: 'SEER2', badge: 'Updated standard', def: 'Seasonal Energy Efficiency Ratio 2 — a stricter test that accounts for real-world duct static pressure.', note: 'SEER2 numbers run about 4.5% lower than legacy SEER, but the units are more efficient. See our <a href="/guides/seer2-efficiency-comparison-2026/">SEER2 comparison guide</a>.' },
              { term: 'HSPF2', badge: 'Heating', def: 'Heating Seasonal Performance Factor 2 — the SEER2-equivalent rating for heat pumps in heating mode.' },
              { term: 'BTU (British Thermal Unit)', badge: 'Measurement', def: 'The heat needed to raise one pound of water by one degree Fahrenheit; in HVAC it measures heating and cooling capacity.' },
              { term: 'Manual J Calculation', badge: 'Sizing', def: 'The industry-standard protocol for calculating a home\u2019s precise heating/cooling load to size a system correctly.', note: 'Why it matters: it prevents oversizing, which causes short-cycling and humidity problems.' },
              { term: 'AFUE', badge: 'Furnace', def: 'Annual Fuel Utilization Efficiency — the percentage of fuel a furnace converts to usable heat (96% AFUE means only 4% is lost).' },
              { term: 'COP (Coefficient of Performance)', badge: 'Performance', def: 'A ratio of useful heating or cooling output to energy input; efficient heat pumps often have a COP of 3.0 or higher.' },
              { term: 'Ton', badge: 'Capacity', def: 'A unit of cooling capacity equal to 12,000 BTUs per hour; most residential systems range from 1.5 to 5 tons.' },
            ],
          },
        ],
      },
      {
        h2: 'Core hardware & components',
        blocks: [
          {
            type: 'glossary',
            terms: [
              { term: 'Compressor', badge: 'The heart', def: 'The pump inside the outdoor unit that circulates refrigerant through the system.' },
              { term: 'Inverter / Variable Speed', badge: 'Advanced', def: 'A compressor that modulates its speed like a dimmer switch instead of running only fully on or off.', note: 'Why it matters: superior comfort and significantly lower energy bills.' },
              { term: 'Condenser Coil', badge: 'Outdoor unit', def: 'The outdoor heat exchanger that releases heat collected from inside your home into the outside air.' },
              { term: 'Evaporator Coil', badge: 'Indoor unit', def: 'The indoor coil where refrigerant absorbs heat from your air; it usually sits above the furnace or in the air handler.' },
              { term: 'TXV (Thermostatic Expansion Valve)', badge: 'Control', def: 'A precision metering device that controls exactly how much refrigerant enters the evaporator coil based on demand.' },
              { term: 'AHU (Air Handling Unit)', badge: 'Distribution', def: 'The indoor box containing the blower, heating/cooling elements and filter racks.' },
              { term: 'Heat Pump', badge: 'Modern tech', def: 'A system that both heats and cools by reversing refrigerant flow — increasingly the default for new 2026 installs.' },
              { term: 'Dual-Fuel System', badge: 'Hybrid', def: 'A system pairing an electric heat pump for mild weather with a gas furnace for extreme cold.' },
            ],
          },
        ],
      },
      {
        h2: 'Indoor air quality (IAQ)',
        blocks: [
          {
            type: 'glossary',
            terms: [
              { term: 'MERV Rating', badge: 'Filtration', def: 'Minimum Efficiency Reporting Value, a 1–20 scale for how well a filter traps particles.', note: 'Pro tip: MERV 11–13 is the usual residential sweet spot.' },
              { term: 'HEPA Filter', badge: 'Purification', def: 'High-Efficiency Particulate Air — traps 99.97% of particles as small as 0.3 microns.' },
              { term: 'ERV (Energy Recovery Ventilator)', badge: 'Ventilation', def: 'Swaps stale indoor air for fresh outdoor air while recovering temperature and humidity to save energy.' },
              { term: 'HRV (Heat Recovery Ventilator)', badge: 'Ventilation', def: 'Like an ERV but focused purely on heat transfer; best for colder climates where humidity is not the main concern.' },
              { term: 'UV Germicidal Lights', badge: 'Sanitization', def: 'Ultraviolet lights installed in the system to kill mold, bacteria and viruses on the coils or in the air stream.' },
              { term: 'Whole-Home Dehumidifier', badge: 'Comfort', def: 'An integrated system that removes excess moisture, letting you feel cooler at higher thermostat settings.' },
            ],
          },
        ],
      },
      {
        h2: 'Smart tech & airflow',
        blocks: [
          {
            type: 'glossary',
            terms: [
              { term: 'AI Predictive Maintenance', badge: '2026 trend', def: 'Sensor-equipped systems that use AI to flag a failing component (like a capacitor) before the system breaks down.' },
              { term: 'Zoning System', badge: 'Efficiency', def: 'Dampers in the ductwork that let you control the temperature of different rooms or zones independently.' },
              { term: 'Communicating System', badge: 'Control', def: 'HVAC components that talk to each other digitally to optimize performance, beyond simple 24V signals.' },
              { term: 'Static Pressure', badge: 'Ductwork', def: 'The resistance to airflow inside ductwork. Too high, and the system is effectively breathing through a straw.' },
              { term: 'Geofencing', badge: 'Convenience', def: 'A smart-thermostat feature that uses your phone\u2019s GPS to adjust settings automatically as you leave or approach home.' },
              { term: 'Energy Star 6.1', badge: 'Certification', def: 'The newest 2026 Energy Star tier, indicating a unit meets strict EPA efficiency and environmental criteria.' },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I have to replace my R-410A system in 2026?',
        a: 'No. You can keep using and repairing an existing R-410A system. However, as the EPA phases down the refrigerant supply, R-410A repair costs are likely to rise significantly over the next few years.',
      },
      {
        q: 'Is the new A2L refrigerant dangerous because it is "mildly flammable"?',
        a: 'No. A2L refrigerants are very difficult to ignite, and 2026-compliant systems include built-in safety sensors and leak-mitigation systems that make them safe for residential use.',
      },
      {
        q: 'Why is SEER2 different from the old SEER rating?',
        a: 'The old SEER test did not account for the real static pressure in most home duct systems. SEER2 uses much higher static pressure during testing, giving a rating that better reflects real-world performance.',
      },
      {
        q: 'Where can I find a pro who understands these 2026 standards?',
        a: 'Look for a contractor trained in A2L handling and SEER2 requirements. Our <a href="/guides/hiring-an-hvac-contractor/">hiring guide</a> has a checklist of questions to ask before signing a contract.',
      },
    ],
    cluster: [
      'A2L refrigerant safety: what homeowners should know',
      'MERV vs HEPA: which air filter do you actually need?',
      'What is a communicating HVAC system, and is it worth it?',
      'Heat pump vs dual-fuel: choosing for your climate',
    ],
    related: ['seer2-efficiency-comparison-2026', 'hvac-tax-credits-a2l-refrigerant-guide', 'hvac-component-lifespan', 'hiring-an-hvac-contractor'],
  },
];

export function getGuide(slug) {
  return guides.find((g) => g.slug === slug);
}
