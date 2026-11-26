export interface CompetitorAnalysisItem {
  name: string;
  domain: string;
  primaryArea: string;
  observedServices: string[];
  strengths: string[];
  contentGaps: string[];
}

export interface KeywordMappingItem {
  keyword: string;
  classification:
    | 'Primary'
    | 'Secondary'
    | 'Long-Tail'
    | 'Local'
    | 'Informational'
    | 'Commercial'
    | 'Transactional';
  searchIntent: string;
  targetRoute: string;
  monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)';
  keywordDifficulty: 'Unavailable (requires verified SEO tool data)';
}

export interface MigrationRedirectItem {
  legacySource: string;
  legacyPath: string;
  targetUrl: string;
  statusCode: 301;
  rationale: string;
}

export const COMPETITOR_RESEARCH: CompetitorAnalysisItem[] = [
  {
    name: 'Amo Thai Spa Thane',
    domain: 'https://amothaispathane.in/',
    primaryArea: 'Thane West',
    observedServices: ['Thai Massage', 'Balinese Massage', 'Deep Tissue', 'Aromatherapy'],
    strengths: ['Direct local keyword targeting in domain and title tags'],
    contentGaps: [
      'Thin service detail pages lacking pre/post-session guidance and safety precautions',
      'Limited structured neighbourhood travel context for Ghodbunder Road',
    ],
  },
  {
    name: 'Thirza Spa Thane',
    domain: 'https://thirzaspa.co.in/',
    primaryArea: 'Dosti Imperia, Manpada, Ghodbunder Road',
    observedServices: ['Aroma', 'Deep Tissue', 'Thai', 'Swedish', 'Balinese', 'Jacuzzi', 'Moroccan Hammam'],
    strengths: ['Strong Manpada / Ghodbunder landmark placement and varied treatment menu'],
    contentGaps: [
      'Minimal educational depth explaining technique differences (Thai vs Balinese)',
      'Limited transparent hygiene and non-medical conduct charter',
    ],
  },
  {
    name: 'Feel Spa Thane',
    domain: 'https://spafeelthane.com/',
    primaryArea: 'Tembhi Naka / Khopat Road, Thane West',
    observedServices: ['Four-Hand', 'Balinese', 'Thai', 'Hot Stone', 'Deep Tissue'],
    strengths: ['Captures central Thane / Khopat commuter searches'],
    contentGaps: [
      'Generic treatment copy across service cards without dedicated long-form intent pages',
      'Weak internal linking between blog guides and booking flow',
    ],
  },
  {
    name: 'Auram Spa Thane',
    domain: 'https://auramspathane.in/',
    primaryArea: 'Thane West',
    observedServices: ['Full Body Massage', 'Swedish', 'Aroma Oil', 'Thai'],
    strengths: ['Clean service-oriented landing framing'],
    contentGaps: [
      'Missing comprehensive FAQ schema and clear branch-vs-area distinction',
      'No dedicated professional guidance tailored to men and corporate executives',
    ],
  },
  {
    name: 'Mallorca Luxury Spa',
    domain: 'https://mallorcaspathane.com/',
    primaryArea: 'Orion Business Park, Kapurbawdi / Viviana Mall area',
    observedServices: ['Luxury Full-Body', 'Aromatherapy', 'Deep Tissue', 'Signature Spa'],
    strengths: ['Positioning around Kapurbawdi business hubs and Viviana Mall'],
    contentGaps: [
      'Heavy promotional tone without structured aftercare or precaution checklists',
      'Slow mobile image delivery on older template layouts',
    ],
  },
  {
    name: 'Sutra Luxury Spa Thane',
    domain: 'https://sutraspathane.in/',
    primaryArea: 'MK Plaza, Anand Nagar, Kasarvadavali, Ghodbunder Road',
    observedServices: ['Aroma Therapy', 'Swedish', 'Deep Tissue', 'Thai', 'Balinese', 'Body Scrubs'],
    strengths: ['Captures upper Ghodbunder Road residential demand (Anand Nagar / Kasarvadavali)'],
    contentGaps: [
      'Overlapping service descriptions and sparse educational blog library',
      'Inconsistent dark/light contrast and accessibility landmarks',
    ],
  },
  {
    name: 'Mudita Wellness Spa',
    domain: 'https://muditawellnessspa.in/',
    primaryArea: 'Lakhani Empire Towers, LBS Marg, Panch Pakhadi',
    observedServices: ['Full Body', 'Thai', 'Aroma/Swedish', 'Deep Tissue', 'Four-Hand', 'Jacuzzi'],
    strengths: ['Strong LBS Marg / Panch Pakhadi visibility'],
    contentGaps: [
      'Limited content depth per therapy (under 300 words on most service pages)',
      'Lacks structured comparison guides for first-time spa visitors',
    ],
  },
  {
    name: 'Nirvana Thai Spa',
    domain: 'https://nirvanathaispathane.in/',
    primaryArea: 'Anand Nagar & Majiwada, Thane West',
    observedServices: ['Nirvana Signature', 'Deep Tissue', 'Aroma Oil', 'Swedish', 'Balinese', 'Duo'],
    strengths: ['Multi-locality visibility across Anand Nagar and Majiwada'],
    contentGaps: [
      'Duplicate template phrasing across treatment tabs',
      'Missing WCAG accessibility attributes and structured schema alignment',
    ],
  },
  {
    name: 'Canvas Spa Thane',
    domain: 'https://canvasspa.in/',
    primaryArea: 'Waghbil Naka / Vijay Galaxy, Ghodbunder Road',
    observedServices: ['Thai', 'Balinese', 'Swedish', 'Aromatherapy'],
    strengths: ['Direct Waghbil Naka residential catchment targeting'],
    contentGaps: [
      'Minimal informational content for long-tail wellness queries',
      'No dedicated couple-suite or jacuzzi ritual explanation pages',
    ],
  },
  {
    name: 'Riborn Spa Thane',
    domain: 'https://ribornspa.com/',
    primaryArea: 'Dongripada, Ghodbunder Road, Thane West',
    observedServices: ['Full Body Massage', 'Deep Tissue', 'Thai', 'Swedish'],
    strengths: ['Clear local contact visibility on Ghodbunder corridor'],
    contentGaps: [
      'Sparse service differentiation and lack of curated aftercare guidance',
      'No domain consolidation or structured HTML sitemap architecture',
    ],
  },
];

export const KEYWORD_MAP: KeywordMappingItem[] = [
  {
    keyword: 'Spa in Thane',
    classification: 'Primary',
    searchIntent: 'Commercial / Local Discovery',
    targetRoute: '/',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
  {
    keyword: 'Best Spa in Thane West',
    classification: 'Local',
    searchIntent: 'Commercial Investigation',
    targetRoute: '/locations/thane-west',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
  {
    keyword: 'Thai Massage in Thane',
    classification: 'Commercial',
    searchIntent: 'Service-Specific Transactional',
    targetRoute: '/services/traditional-thai-massage-thane',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
  {
    keyword: 'Balinese Massage in Thane',
    classification: 'Commercial',
    searchIntent: 'Service-Specific Transactional',
    targetRoute: '/services/balinese-massage-thane',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
  {
    keyword: 'Deep Tissue Massage in Thane',
    classification: 'Commercial',
    searchIntent: 'Targeted Muscle Recovery',
    targetRoute: '/services/deep-tissue-massage-thane',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
  {
    keyword: 'Four Hand Massage in Thane',
    classification: 'Secondary',
    searchIntent: 'Premium Synchronized Therapy',
    targetRoute: '/services/luxury-four-hand-massage-thane',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
  {
    keyword: 'Jacuzzi Spa in Thane',
    classification: 'Transactional',
    searchIntent: 'Hydrotherapy & Couple Suite Booking',
    targetRoute: '/services/four-hand-couples-therapy-jacuzzi-thane',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
  {
    keyword: 'Professional Massage for Men in Thane',
    classification: 'Long-Tail',
    searchIntent: 'Legitimate Male Wellness & Etiquette Assurance',
    targetRoute: '/blog/spa-guide-for-men-in-thane',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
  {
    keyword: 'Spa near R Mall Manpada Ghodbunder Road',
    classification: 'Local',
    searchIntent: 'High-Intent Local Navigation',
    targetRoute: '/locations/manpada-thane',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
  {
    keyword: 'Thai Massage vs Balinese Massage difference',
    classification: 'Informational',
    searchIntent: 'Pre-Booking Comparison Research',
    targetRoute: '/blog/thai-massage-vs-balinese-massage',
    monthlySearchVolume: 'Unavailable (requires Google Keyword Planner API)',
    keywordDifficulty: 'Unavailable (requires verified SEO tool data)',
  },
];

export const DOMAIN_MIGRATION_MAP: MigrationRedirectItem[] = [
  {
    legacySource: 'royaloakspathane.in & .co.in',
    legacyPath: '/',
    targetUrl: 'https://royaloakspathane.com/',
    statusCode: 301,
    rationale: 'Consolidate root brand equity to primary .com homepage with self-referencing canonical.',
  },
  {
    legacySource: 'royaloakspathane.in & .co.in',
    legacyPath: '/services / /treatments',
    targetUrl: 'https://royaloakspathane.com/services',
    statusCode: 301,
    rationale: 'Preserve service index authority into centralized 24-treatment catalogue.',
  },
  {
    legacySource: 'royaloakspathane.in & .co.in',
    legacyPath: '/swedish-massage / /deep-tissue / /thai-massage',
    targetUrl: 'https://royaloakspathane.com/services/[equivalent-service-slug]',
    statusCode: 301,
    rationale: '1-to-1 treatment URL mapping prevents soft-404s and preserves deep-link equity.',
  },
  {
    legacySource: 'royaloakspathane.in & .co.in',
    legacyPath: '/about / /about-us',
    targetUrl: 'https://royaloakspathane.com/about',
    statusCode: 301,
    rationale: 'Route brand trust & hygiene heritage pages to unified About page.',
  },
  {
    legacySource: 'royaloakspathane.in & .co.in',
    legacyPath: '/contact / /book-now',
    targetUrl: 'https://royaloakspathane.com/contact',
    statusCode: 301,
    rationale: 'Direct legacy enquiry URLs to Pride Park contact and booking hub.',
  },
];
