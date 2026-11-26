import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { BUSINESS_INFO } from '../data/businessInfo';
import { buildBreadcrumbSchema, JsonLd, usePageSEO } from '../lib/seo';

const SEASONAL_CURATIONS = [
  {
    title: 'Weekday Executive Post-Work Reset',
    audience: 'Working Professionals & Commuters',
    description:
      'Enquire directly with reception for weekday afternoon or early evening slots combining Deep Muscle Recovery Therapy or Serenity Back Relaxation.',
    serviceHref: '/services/deep-tissue-massage-thane',
  },
  {
    title: 'Couple Sanctuary & Private Jacuzzi Reservations',
    audience: 'Couples & Milestones',
    description:
      'Advance-booked twin suites with freshly prepared hydrotherapy access and unhurried private soak time.',
    serviceHref: '/services/four-hand-couples-therapy-jacuzzi-thane',
  },
  {
    title: 'Oil-Free Midday Express Mobility',
    audience: 'Zero-Shower Commuters',
    description:
      'Choose Traditional Thai Massage or Full Body Dry Relaxation over cotton attire so you can step right back into your schedule.',
    serviceHref: '/services/traditional-thai-massage-thane',
  },
];

export function OffersPage() {
  usePageSEO({
    title: 'Seasonal Curations & Booking Enquiries | Royal Oak Spa Thane',
    description:
      'Explore weekday executive resets, couple suite reservations, and seasonal treatment pairings at Royal Oak Spa Thane West.',
    path: '/offers',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Offers', path: '/offers' },
        ])}
      />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Offers' }]} />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Curated Booking Guidance
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              Seasonal Wellness Curations
            </h1>
            <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              In alignment with our no-online-pricing policy, we do not publish unverified discount percentages or promotional coupons. Reach out directly to our Pride Park reception desk for current weekday availability and seasonal treatment pairings.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SEASONAL_CURATIONS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between border border-[#17120E]/12 bg-[#FAF8F4] p-7 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                    {item.audience}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[#17120E]/10 pt-4 dark:border-[#F7F3EC]/10">
                  <Link
                    to={item.serviceHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58B46]"
                  >
                    <span>View Treatment</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4 border border-[#17120E]/15 bg-[#17120E] p-8 text-[#F7F3EC]">
            <div className="flex-1 space-y-1">
              <h2 className="font-display text-2xl font-semibold">
                Ask Reception About Current Availability
              </h2>
              <p className="text-sm text-[#F7F3EC]/75">
                Confirm today’s open rooms and durations directly by phone or WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#B58B46] px-5 py-3 text-sm font-semibold text-[#17120E]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href={BUSINESS_INFO.contact.primaryPhoneHref}
                className="inline-flex items-center gap-2 border border-[#F7F3EC]/25 px-5 py-3 text-sm font-medium text-[#F7F3EC]"
              >
                <Phone className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_INFO.contact.primaryPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
