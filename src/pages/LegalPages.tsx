import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { BUSINESS_INFO } from '../data/businessInfo';
import { buildBreadcrumbSchema, JsonLd, usePageSEO } from '../lib/seo';

export function PrivacyPolicyPage() {
  usePageSEO({
    title: 'Privacy Policy | Royal Oak Spa Thane',
    description:
      'Privacy Policy governing booking enquiries and website usage at Royal Oak Spa Thane (royaloakspathane.com).',
    path: '/privacy-policy',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ])}
      />
      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
          <h1 className="font-display text-4xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
            Royal Oak Spa Thane respects the privacy of every guest visiting {BUSINESS_INFO.primaryAddress.formatted} and browsing royaloakspathane.com.
          </p>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Information Collected via Booking Enquiries
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              When you submit an appointment request, we collect only your name, contact phone/WhatsApp number, preferred treatment, date/time window, and optional comfort notes solely to coordinate your spa reservation.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Use &amp; Non-Disclosure of Guest Information
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              We do not sell, rent, or trade guest contact numbers or booking preferences to third-party marketers. Local theme preferences (light, dark, or system display) are stored strictly in your browser’s local storage.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Contact for Data Requests
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              To update or delete an enquiry record, email {BUSINESS_INFO.contact.email} or call {BUSINESS_INFO.contact.primaryPhone}.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

export function TermsPage() {
  usePageSEO({
    title: 'Terms & Conditions | Royal Oak Spa Thane',
    description:
      'Guest conduct, non-medical wellness disclaimers, and appointment terms for Royal Oak Spa Thane West.',
    path: '/terms-and-conditions',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        ])}
      />
      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]} />
          <h1 className="font-display text-4xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Terms &amp; Conditions
          </h1>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Strictly Non-Medical Wellness Services
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              All massages, scrubs, reflexology, and hydrotherapy sessions offered at Royal Oak Spa Thane are strictly relaxation and personal wellness services. They do not constitute physiotherapy, chiropractic manipulation, Ayurvedic medical therapy, or clinical diagnosis.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Professional Conduct &amp; Zero-Tolerance Policy
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Royal Oak Spa Thane enforces strict professional conduct, draping protocols, and mutual respect. Inappropriate requests or misconduct result in immediate session termination without refund and refusal of future service.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Health Disclosures
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Guests must disclose pregnancy, recent surgery, fever, skin conditions, allergies, or cardiovascular limitations before beginning any treatment.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

export function CancellationPolicyPage() {
  usePageSEO({
    title: 'Cancellation & Rescheduling Policy | Royal Oak Spa Thane',
    description:
      'Review rescheduling, late arrival, and couple or Jacuzzi suite reservation notice guidelines at Royal Oak Spa Thane.',
    path: '/cancellation-policy',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Cancellation Policy', path: '/cancellation-policy' },
        ])}
      />
      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Cancellation Policy' }]} />
          <h1 className="font-display text-4xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Cancellation &amp; Rescheduling Policy
          </h1>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Advance Rescheduling Notice
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              If your plans change, please inform reception at least 3 hours prior to your scheduled time via {BUSINESS_INFO.contact.primaryPhone} or WhatsApp so suites and therapists can be reassigned cleanly.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Jacuzzi &amp; Four-Hand Reservations
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Because Jacuzzi suites are freshly filled and heated ahead of arrival and Four-Hand appointments reserve two therapists simultaneously, kindly notify us at least 4–6 hours ahead if you need to shift your slot.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Late Arrivals
            </h2>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Arriving more than 15 minutes past your confirmed time may shorten your available room window to avoid delaying subsequent guests.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
