import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingForm } from '../components/booking/BookingForm';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { BUSINESS_INFO } from '../data/businessInfo';
import { buildBreadcrumbSchema, buildLocalBusinessSchema, JsonLd, usePageSEO } from '../lib/seo';

export function ContactPage() {
  usePageSEO({
    title: 'Contact & Directions | Royal Oak Spa Pride Park Thane West',
    description:
      'Contact Royal Oak Spa Thane at Pride Park Commercial Complex beside R Mall, Dhokali, Manpada. Call +91 73043 12365 or WhatsApp daily 10 AM–11 PM.',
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

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

          <div className="mb-12 max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Reception &amp; Directions
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              Contact Royal Oak Spa Thane
            </h1>
            <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Have questions about room availability, couple suite scheduling, or preferred pressure styles? Reach our Pride Park front desk by phone, WhatsApp, or email.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-4 border border-[#17120E]/15 bg-[#FAF8F4] p-7 dark:border-[#F7F3EC]/15 dark:bg-[#1E1813]">
                <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Pride Park Commercial Complex
                </h2>
                <div className="space-y-3 text-sm text-[#17120E]/85 dark:text-[#F7F3EC]/85">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.primaryAddress.formatted}</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Clock className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.hours.daily} · {BUSINESS_INFO.hours.days}</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                    <a href={BUSINESS_INFO.contact.primaryPhoneHref} className="hover:text-[#B58B46]">
                      {BUSINESS_INFO.contact.primaryPhone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                    <a
                      href={BUSINESS_INFO.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#B58B46]"
                    >
                      {BUSINESS_INFO.contact.whatsappNumber} (WhatsApp)
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                    <a href={`mailto:${BUSINESS_INFO.contact.email}`} className="hover:text-[#B58B46]">
                      {BUSINESS_INFO.contact.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="overflow-hidden border border-[#17120E]/15 dark:border-[#F7F3EC]/15">
                  <iframe
                    title="Royal Oak Spa Thane Pride Park Map"
                    src={BUSINESS_INFO.maps.embedQuery}
                    loading="lazy"
                    allowFullScreen
                    className="h-72 w-full border-0"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <a
                  href={BUSINESS_INFO.maps.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58B46] hover:underline"
                >
                  Open Official Google Maps Profile →
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
