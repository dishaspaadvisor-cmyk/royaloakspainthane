import { BUSINESS_INFO } from '../../data/businessInfo';
import { FaqAccordion } from '../ui/FaqAccordion';

export const CONTACT_FAQS = [
  {
    question: 'Where is Royal Oak Spa located in Thane?',
    answer: `Our spa is located at ${BUSINESS_INFO.primaryAddress.formatted}.`,
  },
  {
    question: 'How can I book an appointment?',
    answer: `You can book an appointment by submitting the enquiry form on this page, calling reception directly at ${BUSINESS_INFO.contact.primaryPhone}, or messaging our desk on WhatsApp at ${BUSINESS_INFO.contact.whatsappNumber}.`,
  },
  {
    question: 'Can I enquire about available massage services on WhatsApp?',
    answer: `Yes. Message our reception desk directly on WhatsApp (${BUSINESS_INFO.contact.whatsappNumber}) to check treatment options, session lengths, and same-day room availability.`,
  },
  {
    question: 'What are the spa opening hours?',
    answer: `Royal Oak Spa Thane is open daily from ${BUSINESS_INFO.hours.daily} (${BUSINESS_INFO.hours.days}).`,
  },
  {
    question: 'Can I check appointment availability before visiting?',
    answer:
      'Yes, we recommend checking room and therapist availability via phone call, WhatsApp, or the online enquiry form—especially for evening slots, weekend couple suites, Four-Hand rituals, or Jacuzzi reservations.',
  },
  {
    question: 'How can I get directions to Royal Oak Spa?',
    answer:
      'Look for Pride Park Commercial Complex beside R Mall along the Ghodbunder Road / Dhokali–Manpada stretch in Thane West, or tap the Get Directions button above to open our verified Google Business Profile map.',
  },
  {
    question: 'Can I enquire about the first-visit offer?',
    answer:
      'Yes. Mention the first-visit offer when calling or messaging WhatsApp—our reception team will confirm current eligibility, applicable treatments, and open timings before your visit.',
  },
  {
    question: 'Are different massage treatments available?',
    answer:
      'Yes. We offer 24 non-medical wellness and massage therapies including Traditional Thai Massage, Balinese Massage, Deep Tissue Massage, Classic Swedish Massage, Aromatherapy, Foot Reflexology, synchronized Four-Hand rituals, and private Jacuzzi sessions.',
  },
];

export function ContactFAQ() {
  return (
    <section className="border-t border-[#17120E]/10 bg-[#F7F3EC] py-14 dark:border-[#F7F3EC]/10 dark:bg-[#17120E] lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Quick Answers
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/75 dark:text-[#F7F3EC]/75">
              Verified booking, location, timing, and treatment guidance before you travel to Pride Park.
            </p>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={CONTACT_FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
