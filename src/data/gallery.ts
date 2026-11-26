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
    title: 'Reception Desk & Herbal Tea Lounge',
    category: 'Reception',
    image: SITE_CONFIG.images.receptionLounge,
    alt: 'Fluted dark oak spa reception desk and limestone lounge with warm herbal tea service',
    caption: 'Discreet check-in lounge where guests unwind with warm infusion tea before their consultation.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '16:9',
  },
  {
    id: 'gal-3',
    title: 'Traditional Thai & Balinese Therapy Setting',
    category: 'Spa Interior',
    image: SITE_CONFIG.images.thaiBalinese,
    alt: 'Traditional Balinese and Thai massage room with hammered brass bowls, herbal compresses, and woven timber details',
    caption: 'Dedicated surfaces and warm herbal compresses prepared ahead of Thai and Balinese sessions.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
  {
    id: 'gal-4',
    title: 'Private Hydrotherapy & Jacuzzi Sanctuary',
    category: 'Jacuzzi Area',
    image: SITE_CONFIG.images.jacuzziSuite,
    alt: 'Private sunken stone jacuzzi suite with warm brass cove lighting and folded ivory robes',
    caption: 'Warm water hydrotherapy enclosure curated for post-massage immersion and couple rituals.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
  {
    id: 'gal-5',
    title: 'Botanical Oils & Warm Basalt Preparation',
    category: 'Treatment Ambience',
    image: SITE_CONFIG.images.aromatherapyStones,
    alt: 'Amber glass botanical massage oil bottles alongside warm dark basalt stones and folded cotton linens',
    caption: 'Small-batch aromatic oil blends selected during your pre-session preference check.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
  {
    id: 'gal-6',
    title: 'Fresh Linen, Robe & In-Suite Bath Facilities',
    category: 'Facilities',
    image: SITE_CONFIG.images.jacuzziSuite,
    alt: 'Freshly laundered ivory cotton robes, rolled towels, and warm hydrotherapy suite facilities',
    caption: 'Private suite showers, fresh towels, and sanitized changing facilities prepared between every guest.',
    assetNote: 'Illustrative studio ambience visual — replaceable with on-site Pride Park branch photography.',
    aspect: '4:3',
  },
];
