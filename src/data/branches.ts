import { BUSINESS_INFO } from './businessInfo';
import { SITE_CONFIG } from './siteConfig';

export interface BranchItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  address: string;
  area: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappHref: string;
  email: string;
  openingHours: string;
  googleMapsUrl: string;
  googleBusinessProfileStatus: 'pending-verification' | 'verified';
  active: boolean;
  description: string;
  landmarks: string[];
  accessNotes: string;
  gallery: string[];
  availableServiceCategories: string[];
}

export const BRANCHES: BranchItem[] = [
  {
    id: 'branch-pride-park-thane',
    slug: 'pride-park-thane-west',
    name: 'Royal Oak Spa — Pride Park, Thane West',
    shortName: 'Pride Park, Manpada (Flagship)',
    address: BUSINESS_INFO.primaryAddress.formatted,
    area: 'Dhokali / Manpada, Thane West',
    city: 'Thane',
    state: 'Maharashtra',
    postalCode: '400607',
    latitude: BUSINESS_INFO.maps.coordinates.latitude,
    longitude: BUSINESS_INFO.maps.coordinates.longitude,
    phone: BUSINESS_INFO.contact.primaryPhone,
    phoneHref: BUSINESS_INFO.contact.primaryPhoneHref,
    whatsapp: BUSINESS_INFO.contact.whatsappNumber,
    whatsappHref: BUSINESS_INFO.contact.whatsappHref,
    email: BUSINESS_INFO.contact.email,
    openingHours: BUSINESS_INFO.hours.daily,
    googleMapsUrl: BUSINESS_INFO.maps.googleMapsSearchUrl,
    googleBusinessProfileStatus: 'verified',
    active: true,
    description:
      'Located beside R Mall at Pride Park Commercial Complex in Dhokali-Manpada, our flagship Thane West sanctuary serves professionals, residents, and couples across Ghodbunder Road, Majiwada, Kapurbawdi, and central Thane with private treatment suites and hydrotherapy facilities.',
    landmarks: [
      'Beside R Mall, Ghodbunder Road',
      'Near St. Thomas Church, Dhokali-Manpada',
      '5–10 minutes from Kapurbawdi & Majiwada Junction',
      'Short drive from Viviana Mall & Hiranandani Meadows',
    ],
    accessNotes:
      'Ground-accessible commercial complex entrance near R Mall service lane. Advance phone or WhatsApp appointment is recommended for evening slots and weekend couple suites.',
    gallery: [
      SITE_CONFIG.images.hero,
      SITE_CONFIG.images.therapistReception,
      SITE_CONFIG.images.therapistThai,
      SITE_CONFIG.images.jacuzziSuite,
    ],
    availableServiceCategories: [
      'Signature & Four-Hand Rituals',
      'Asian & Traditional Bodywork',
      'Relaxation & Aromatherapy',
      'Jacuzzi & Scrub Rituals',
    ],
  },
];

export function getBranchBySlug(slug: string): BranchItem | undefined {
  return BRANCHES.find((b) => b.slug === slug);
}

export function getPrimaryBranch(): BranchItem {
  return BRANCHES[0];
}
