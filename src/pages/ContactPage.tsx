import { ContactCTA } from '../components/contact/ContactCTA';
import { CONTACT_FAQS, ContactFAQ } from '../components/contact/ContactFAQ';
import { ContactForm } from '../components/contact/ContactForm';
import { ContactHero } from '../components/contact/ContactHero';
import { ContactInformation } from '../components/contact/ContactInformation';
import { ContactMap } from '../components/contact/ContactMap';
import { NearbyAreas } from '../components/contact/NearbyAreas';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildLocalBusinessSchema,
  JsonLd,
  usePageSEO,
} from '../lib/seo';

export function ContactPage() {
  usePageSEO({
    title: 'Contact Royal Oak Spa Thane | Spa Location & Booking',
    description:
      'Contact Royal Oak Spa Thane for massage enquiries, treatment information, appointment availability and directions. Visit our spa in Thane West.',
    path: '/contact',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <JsonLd data={buildLocalBusinessSchema()} />
      <JsonLd data={buildFAQSchema(CONTACT_FAQS)} />

      <div className="bg-[#F7F3EC] dark:bg-[#17120E]">
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
        </div>

        {/* Section 1: Editorial Hero */}
        <ContactHero />

        {/* Sections 2, 3 & 5: Contact Info + Verified Branch + Contact Enquiry Form */}
        <section className="py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ContactInformation />
              </div>
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Full-Width Google Maps & Directions */}
        <ContactMap />

        {/* Section 6: Contact FAQs */}
        <ContactFAQ />

        {/* Section 7: Geographically Accurate Nearby Thane Areas */}
        <NearbyAreas />

        {/* Section 8: Final Call-to-Action Band */}
        <ContactCTA />
      </div>
    </>
  );
}
