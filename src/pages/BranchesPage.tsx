import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { BRANCHES } from '../data/branches';
import { buildBreadcrumbSchema, JsonLd, usePageSEO } from '../lib/seo';

export function BranchesPage() {
  usePageSEO({
    title: 'Royal Oak Spa Branches | Verified Thane West Location',
    description:
      'View verified Royal Oak Spa branches. Currently operating our flagship sanctuary at Pride Park Commercial Complex beside R Mall, Dhokali, Manpada, Thane West.',
    path: '/branches',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Branches', path: '/branches' },
        ])}
      />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Branches' }]} />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Verified Physical Outlets
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              Royal Oak Spa Branch Directory
            </h1>
            <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              We publish only active, verified Royal Oak Spa branches. Future branch expansions will appear here once operational details are verified by management.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="flex flex-col justify-between border border-[#17120E]/15 bg-[#FAF8F4] p-7 dark:border-[#F7F3EC]/15 dark:bg-[#1E1813]"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                    Active Flagship Outlet
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    {branch.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                    {branch.description}
                  </p>
                  <div className="space-y-2 border-t border-[#17120E]/10 pt-4 text-sm text-[#17120E]/85 dark:border-[#F7F3EC]/10 dark:text-[#F7F3EC]/85">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                      <span>{branch.address}</span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Clock className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                      <span>{branch.openingHours}</span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Phone className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                      <span>{branch.phone}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={`/branches/${branch.slug}`}
                    className="inline-flex items-center gap-2 bg-[#B58B46] px-5 py-2.5 text-sm font-semibold text-[#17120E]"
                  >
                    <span>Full Branch Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={branch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#17120E]/20 px-4 py-2.5 text-sm font-medium text-[#17120E] dark:border-[#F7F3EC]/25 dark:text-[#F7F3EC]"
                  >
                    Google Maps
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
