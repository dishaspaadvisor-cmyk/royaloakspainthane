import { BUSINESS_INFO } from './businessInfo';
import { SITE_CONFIG } from './siteConfig';

const WHATSAPP_PREFILL_MESSAGE =
  'Hello Royal Oak Spa Thane, I would like to know more about your first visit offer and available massage services.';

/**
 * Centralized configuration for the First Visit Promotional Offer Popup.
 * NOTE: The example prices below (₹4,999 -> ₹1,999 / Up To 25% Discount) are
 * placeholders and should only remain published after final business owner approval.
 * Toggle `isActive` to `false` to pause the popup sitewide without touching UI code.
 */
export const FIRST_VISIT_OFFER = {
  isActive: true,
  pricesPendingBusinessApproval: true,
  delayMs: 15000,
  sessionStorageKey: 'royal_oak_first_visit_offer_seen',
  badge: 'FIRST VISIT OFFER',
  headingLine1: 'Get Up To',
  discountHighlight: '25% Discount',
  offerCardLabel: 'SPECIAL PRICE',
  originalPrice: '₹4,999',
  promotionalPrice: '₹1,999',
  startingFromLabel: 'STARTING FROM',
  description:
    'Enjoy a relaxing spa experience at Royal Oak Spa Thane with our exclusive first-visit offer.',
  supportingText:
    'Call or WhatsApp us to check the available offer and massage timings.',
  callLabel: 'Call Now',
  whatsappLabel: 'WhatsApp',
  disclaimer:
    'Offer availability may vary. Please confirm details with the spa before visiting.',
  image: SITE_CONFIG.images.therapistShoulder,
  imageAlt:
    'Professional therapist at Royal Oak Spa Thane performing a calming shoulder massage in a private oak suite',
  phoneDisplay: BUSINESS_INFO.contact.primaryPhone,
  phoneHref: BUSINESS_INFO.contact.primaryPhoneHref,
  whatsappNumber: BUSINESS_INFO.contact.whatsappNumber,
  whatsappDigits: BUSINESS_INFO.contact.whatsappDigits,
  whatsappMessage: WHATSAPP_PREFILL_MESSAGE,
  whatsappHref: `https://wa.me/${BUSINESS_INFO.contact.whatsappDigits}?text=${encodeURIComponent(
    WHATSAPP_PREFILL_MESSAGE
  )}`,
};
