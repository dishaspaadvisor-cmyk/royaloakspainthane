import { useSearchParams } from 'react-router-dom';
import { BookingForm } from '../components/booking/BookingForm';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { BUSINESS_INFO } from '../data/businessInfo';
import { buildBreadcrumbSchema, JsonLd, usePageSEO } from '../lib/seo';

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service') || undefined;

  usePageSEO({
    title: 'Book an Appointment | Royal Oak Spa Thane West',
    description:
      'Request your spa or massage appointment at Royal Oak Spa Thane West (Pride Park, beside R Mall, Manpada). Open daily 10:00 AM – 11:00 PM.',
    path: '/booking',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Book Appointment', path: '/booking' },
        ])}
      />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Book Appointment' }]} />

          <div className="mb-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Appointment Request
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              Reserve Your Spa Session in Thane
            </h1>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Complete the form below to submit a booking request for Pride Park, Dhokali–Manpada. Reception confirms final suite availability and session duration directly via {BUSINESS_INFO.contact.primaryPhone} or WhatsApp.
            </p>
          </div>

          <BookingForm defaultServiceSlug={serviceParam} />
        </div>
      </div>
    </>
  );
}
