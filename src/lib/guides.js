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
    related: ['ac-repair-cost', 'furnace-replacement-cost', 'hiring-an-hvac-contractor'],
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
    related: ['hvac-replacement-cost', 'furnace-replacement-cost'],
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
    related: ['hvac-replacement-cost', 'ac-repair-cost'],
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
    related: ['hvac-replacement-cost', 'ac-repair-cost', 'furnace-replacement-cost'],
  },
];

export function getGuide(slug) {
  return guides.find((g) => g.slug === slug);
}
