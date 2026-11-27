import { SITE_CONFIG } from './siteConfig';

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Spa Interior'
    | 'Reception'
    | 'Massage Rooms'
    | 'Jacuzzi Area'
    | 'Facilities'
    | 'Treatment Ambience';
  image: string;
  alt: string;
  caption: string;
  assetNote: string;
  aspect: '16:9' | '4:3';
}

export const GALLERY_CATEGORIES = [
  'All',
  'Spa Interior',
  'Reception',
  'Massage Rooms',
  'Jacuzzi Area',
  'Facilities',
  'Treatment Ambience',
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Signature Timber & Travertine Treatment Suite',
    category: 'Massage Rooms',
    image: SITE_CONFIG.images.hero,
    alt: 'Private massage suite with warm oak wall slats, travertine alcove, and crisp ivory linen bed',
    caption: 'Calm, sound-softened single and couple treatment suites designed for unhurried recovery.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '16:9',
  },
  {
    id: 'gal-2',
    title: 'Warm Reception Desk & Hospitality Team',
    category: 'Reception',
    image: SITE_CONFIG.images.therapistReception,
    alt: 'Poised female spa receptionists in dark espresso uniforms serving warm herbal tea at the oak lobby desk',
    caption: 'Courteous front-desk specialists welcome every guest with warm tea and quiet consultation.',
    assetNote: 'Illustrative studio hospitality visual — replaceable with on-site Pride Park branch photography.',
    aspect: '16:9',
  },
  {
    id: 'gal-3',
    title: 'Head, Scalp & Women’s Relaxation Therapy',
    category: 'Treatment Ambience',
    image: SITE_CONFIG.images.therapistFacial,
    alt: 'Calm female guest wrapped in ivory spa linens receiving a gentle scalp massage from a female therapist',
    caption: 'Restorative calming touch delivered with proper draping and peaceful candlelit ambience.',
    assetNote: 'Illustrative studio treatment visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
  {
    id: 'gal-4',
    title: 'Traditional Thai Dry Stretching Ritual',
    category: 'Massage Rooms',
    image: SITE_CONFIG.images.therapistThai,
    alt: 'Female Thai spa therapist guiding an oil-free upper-back and shoulder stretch in warm natural light',
    caption: 'Guided oil-free mobility and posture release performed over breathable cotton spa attire.',
    assetNote: 'Illustrative studio treatment visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
  {
    id: 'gal-5',
    title: 'Upper-Back & Shoulder Stress Relief Session',
    category: 'Treatment Ambience',
    image: SITE_CONFIG.images.therapistShoulder,
    alt: 'Therapist in dark espresso uniform performing a soothing upper-shoulder massage with fresh ivory towels',
    caption: 'Focused trapezius and upper-shoulder release tailored for daily desk and commute fatigue.',
    assetNote: 'Illustrative studio treatment visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
  {
    id: 'gal-6',
    title: 'Private Hydrotherapy & Jacuzzi Sanctuary',
    category: 'Jacuzzi Area',
    image: SITE_CONFIG.images.jacuzziSuite,
    alt: 'Private sunken stone jacuzzi suite with warm brass cove lighting and folded ivory robes',
    caption: 'Warm water hydrotherapy enclosure curated for post-massage immersion and couple rituals.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
  {
    id: 'gal-7',
    title: 'Traditional Balinese & Herbal Room Setup',
    category: 'Spa Interior',
    image: SITE_CONFIG.images.thaiBalinese,
    alt: 'Traditional Balinese massage room with hammered brass bowls, herbal compresses, and woven timber details',
    caption: 'Warm compresses and serene timber interiors prepared ahead of aromatic bodywork sessions.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
  {
    id: 'gal-8',
    title: 'Reception Tea Lounge & Waiting Sanctuary',
    category: 'Reception',
    image: SITE_CONFIG.images.receptionLounge,
    alt: 'Fluted dark oak spa reception desk and limestone lounge with warm herbal tea service',
    caption: 'Discreet check-in lounge where guests unwind quietly before entering their private suite.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '16:9',
  },
  {
    id: 'gal-9',
    title: 'Botanical Oils & Warm Basalt Preparation',
    category: 'Facilities',
    image: SITE_CONFIG.images.aromatherapyStones,
    alt: 'Amber glass botanical massage oil bottles alongside warm dark basalt stones and folded cotton linens',
    caption: 'Small-batch botanical oil blends and fresh single-guest linens curated for hygiene.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
];
