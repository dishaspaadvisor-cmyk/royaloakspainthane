import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { getPrimaryBranch } from '../data/branches';
import { LOCATIONS } from '../data/locations';
import { buildBreadcrumbSchema, JsonLd, usePageSEO } from '../lib/seo';

export function LocationsPage() {
  usePageSEO({
    title: 'Thane Locations & Neighbourhood Spa Guides | Royal Oak Spa',
    description:
      'Find Royal Oak Spa Thane at Pride Park Commercial Complex beside R Mall, Manpada, plus travel guides for Majiwada, Ghodbunder Road, Dhokali, and Thane West.',
    path: '/locations',
  });

  const branch = getPrimaryBranch();
  const branchAreas = LOCATIONS.filter((l) => l.type === 'branch-neighbourhood');
  const nearbyAreas = LOCATIONS.filter((l) => l.type === 'nearby-area');

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Locations', path: '/locations' },
        ])}
      />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Locations' }]} />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Local Access &amp; Area Guides
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              Thane Locations &amp; Branch Access
            </h1>
            <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              To maintain complete geographic honesty, Royal Oak Spa Thane distinguishes between our verified physical spa location in Dhokali–Manpada and nearby residential corridors served across Thane.
            </p>
          </div>

          {/* Verified Branch Highlight */}
          <div className="mt-10 border border-[#B58B46] bg-[#FAF8F4] p-6 dark:bg-[#1E1813] sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                  Verified Physical Branch
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  {branch.name}
                </h2>
                <p className="flex items-start gap-2 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <span>{branch.address}</span>
                </p>
              </div>
              <Link
                to={`/branches/${branch.slug}`}
                className="inline-flex items-center justify-center bg-[#B58B46] px-5 py-3 text-sm font-semibold text-[#17120E] whitespace-nowrap shrink-0"
              >
                Open Branch Page
              </Link>
            </div>
          </div>

          {/* Immediate Branch Neighbourhoods */}
          <section className="mt-12 space-y-5">
            <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Direct Branch Neighbourhoods
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {branchAreas.map((loc) => (
                <Link
                  key={loc.id}
                  to={`/locations/${loc.slug}`}
                  className="group flex flex-col justify-between border border-[#17120E]/12 bg-[#FAF8F4] p-6 transition-colors hover:border-[#B58B46] dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]"
                >
                  <div>
                    <p className="text-xs text-[#B58B46]">{loc.commuteEstimate}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#17120E] group-hover:text-[#B58B46] dark:text-[#F7F3EC]">
                      {loc.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#17120E]/75 dark:text-[#F7F3EC]/75">
                      {loc.intro.slice(0, 120)}…
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58B46]">
                    <span>Area Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Nearby Areas Served */}
          <section className="mt-14 space-y-5">
            <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Nearby Thane Corridors Served
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {nearbyAreas.map((loc) => (
                <Link
                  key={loc.id}
                  to={`/locations/${loc.slug}`}
                  className="group flex flex-col justify-between border border-[#17120E]/12 bg-[#FAF8F4] p-6 transition-colors hover:border-[#B58B46] dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]"
                >
                  <div>
                    <p className="text-xs text-[#17120E]/60 dark:text-[#F7F3EC]/60">
                      {loc.commuteEstimate}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#17120E] group-hover:text-[#B58B46] dark:text-[#F7F3EC]">
                      {loc.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#17120E]/75 dark:text-[#F7F3EC]/75">
                      {loc.intro.slice(0, 125)}…
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58B46]">
                    <span>View Travel &amp; Service Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
