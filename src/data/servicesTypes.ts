export type ServiceCategory =
  | 'Signature & Four-Hand Rituals'
  | 'Asian & Traditional Bodywork'
  | 'Relaxation & Aromatherapy'
  | 'Jacuzzi & Scrub Rituals';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface SpaService {
  id: string;
  catalogNumber: number;
  name: string;
  slug: string;
  category: ServiceCategory;
  searchIntent: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  availability: 'confirmed' | 'pending-owner-confirmation';
  availabilityLabel: string;
  durationNote: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  whatIsIt: string;
  historyAndOrigin: string;
  technique: string;
  howSessionWorks: string;
  whatToExpect: string;
  suitableFor: string[];
  potentialBenefits: string[];
  doesNotTreat: string;
  consultDoctorIf: string[];
  preparation: string[];
  duringSession: string[];
  aftercare: string[];
  hygieneAndPrivacy: string;
  features: string[];
  faqs: ServiceFAQ[];
  relatedServiceSlugs: string[];
  relatedLocationSlugs: string[];
  seoTitle: string;
  metaDescription: string;
  published: boolean;
  lastUpdated: string;
}

export interface ResearchedDraftService {
  name: string;
  searchIntent: string;
  techniqueOverview: string;
  legitimateSpaStandard: boolean;
  ayurvedicExcluded: true;
  status: 'Draft — Pending Owner Verification';
}
