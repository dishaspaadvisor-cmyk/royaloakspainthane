import { SERVICES_PART_1 } from './servicesPart1';
import { SERVICES_PART_2 } from './servicesPart2';
import { ResearchedDraftService, ServiceCategory, SpaService } from './servicesTypes';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Signature & Four-Hand Rituals',
  'Asian & Traditional Bodywork',
  'Relaxation & Aromatherapy',
  'Jacuzzi & Scrub Rituals',
];

export const SERVICES: SpaService[] = [...SERVICES_PART_1, ...SERVICES_PART_2];

export const ADDITIONAL_RESEARCHED_SERVICES: ResearchedDraftService[] = [
  {
    name: 'Hot Stone Massage',
    searchIntent: 'Warm Basalt Stone Muscle Relaxation',
    techniqueOverview:
      'Smooth heated basalt stones placed along back lines and held in the therapist’s palms to warm tight muscles gently without excessive thumb pressure.',
    legitimateSpaStandard: true,
    ayurvedicExcluded: true,
    status: 'Draft — Pending Owner Verification',
  },
  {
    name: 'Sports Massage',
    searchIntent: 'Athletic Recovery & Pre/Post-Event Mobility',
    techniqueOverview:
      'Dynamic stretching, cross-fibre friction, and targeted leg/shoulder compression tailored for runners, cyclists, and gym athletes in Thane.',
    legitimateSpaStandard: true,
    ayurvedicExcluded: true,
    status: 'Draft — Pending Owner Verification',
  },
  {
    name: 'Shoulder & Neck Massage',
    searchIntent: 'Targeted Desk & Commute Relief',
    techniqueOverview:
      'Concentrated release across upper trapezius, scalene muscles, and cervical ridge for professionals spending long hours on laptops.',
    legitimateSpaStandard: true,
    ayurvedicExcluded: true,
    status: 'Draft — Pending Owner Verification',
  },
  {
    name: 'Moroccan Hammam Ritual',
    searchIntent: 'Traditional Steam & Kessa Exfoliation Bath',
    techniqueOverview:
      'Warm steam room preparation, traditional black soap cleansing, and exfoliating mitt polish—offered only if dedicated steam/wet chambers are verified.',
    legitimateSpaStandard: true,
    ayurvedicExcluded: true,
    status: 'Draft — Pending Owner Verification',
  },
  {
    name: 'Body Polish Ritual',
    searchIntent: 'Gentle Mineral & Botanical Skin Conditioning',
    techniqueOverview:
      'Fine salt or sugar emulsified polish followed by hydrating body butter without full-body deep kneading.',
    legitimateSpaStandard: true,
    ayurvedicExcluded: true,
    status: 'Draft — Pending Owner Verification',
  },
];

export function getServiceBySlug(slug: string): SpaService | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(service: SpaService): SpaService[] {
  return service.relatedServiceSlugs
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is SpaService => Boolean(s));
}
