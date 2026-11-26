import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ServiceCard } from '../components/services/ServiceCard';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { getPrimaryBranch } from '../data/branches';
import { BUSINESS_INFO } from '../data/businessInfo';
import { getLocationBySlug, LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildLocalBusinessSchema,
  JsonLd,
  usePageSEO,
} from '../lib/seo';
import { NotFoundPage } from './NotFoundPage';

export function LocationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = slug ? getLocationBySlug(slug) : undefined;

  usePageSEO({
    title: location ? location.seoTitle : 'Location Not Found | Royal Oak Spa Thane',
    description: location
      ? location.metaDescription
      : 'Explore verified Thane locations and travel information for Royal Oak Spa.',
    path: location ? `/locations/${location.slug}` : '/locations',
    noindex: !location,
  });

  if (!location) {
    return <NotFoundPage />;
  }

  const branch = getPrimaryBranch();
  const popularServices = location.popularServices
    .map((sSlug) => SERVICES.find((s) => s.slug === sSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const nearbyLocations = location.nearbyAreaSlugs
    .map((lSlug) => LOCATIONS.find((l) => l.slug === lSlug))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <>
      <JsonLd data={buildLocalBusinessSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Locations', path: '/locations' },
          { name: location.name, path: `/locations/${location.slug}` },
        ])}
      />
      <JsonLd data={buildFAQSchema(location.faqs)} />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Locations', href: '/locations' },
              { label: location.name },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                {location.type === 'branch-neighbourhood'
                  ? 'Verified Branch Neighbourhood'
                  : 'Nearby Thane Corridor Served'}
              </p>
              <h1 className="font-display text-balance text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
                {location.h1}
              </h1>
              <p className="text-base leading-relaxed text-[#17120E]/85 dark:text-[#F7F3EC]/85">
                {location.intro}
              </p>

              <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Branch Access &amp; Directions from {location.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  {location.travelContext}
                </p>
                <p className="mt-2 text-xs font-medium text-[#B58B46]">
                  Estimated travel: {location.commuteEstimate}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#17120E]/75 dark:text-[#F7F3EC]/75">
                  <span>Landmarks:</span>
                  {location.nearbyLandmarks.map((lm, i) => (
                    <span key={lm}>
                      {i > 0 && '· '}
                      {lm}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="border border-[#17120E]/12 bg-[#17120E] p-6 text-[#F7F3EC] sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                  Sole Verified Physical Branch
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold">{branch.name}</h2>
                <p className="mt-2 text-xs leading-relaxed text-[#F7F3EC]/70">
                  Royal Oak Spa operates exclusively at Pride Park, Dhokali–Manpada (no separate walk-in outlet in {location.name}).
                </p>
                <p className="mt-3 flex items-start gap-2 text-sm text-[#F7F3EC]/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <span>{branch.address}</span>
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm tabular-nums text-[#F7F3EC]/85">
                  <Clock className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <span>{branch.openingHours}</span>
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm tabular-nums text-[#F7F3EC]/85">
                  <Phone className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <a href={branch.phoneHref} className="hover:text-[#B58B46]">
                    {branch.phone}
                  </a>
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/booking"
                    className="bg-[#B58B46] px-5 py-2.5 text-sm font-semibold text-[#17120E]"
                  >
                    Book Appointment
                  </Link>
                  <a
                    href={BUSINESS_INFO.maps.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#F7F3EC]/25 px-4 py-2.5 text-sm font-medium text-[#F7F3EC] hover:border-[#B58B46]"
                  >
                    Directions
                  </a>
                  <Link
                    to="/contact"
                    className="border border-[#F7F3EC]/25 px-4 py-2.5 text-sm font-medium text-[#F7F3EC] hover:border-[#B58B46]"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>

              <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                <h3 className="font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Nearby Thane Areas
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  {nearbyLocations.map((nLoc) => (
                    <Link
                      key={nLoc.id}
                      to={`/locations/${nLoc.slug}`}
                      className="inline-flex items-center justify-between text-sm text-[#17120E]/80 hover:text-[#B58B46] dark:text-[#F7F3EC]/80"
                    >
                      <span>{nLoc.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#B58B46]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <section className="mt-14 space-y-6 border-t border-[#17120E]/12 pt-12 dark:border-[#F7F3EC]/12">
            <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Popular Treatments for {location.name} Guests
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {popularServices.map((srv) => (
                <ServiceCard key={srv.id} service={srv} />
              ))}
            </div>
          </section>

          <section className="mt-14 max-w-3xl space-y-5">
            <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Local FAQs — {location.name}
            </h2>
            <FaqAccordion items={location.faqs} />
          </section>
        </div>
      </div>
    </>
  );
}
