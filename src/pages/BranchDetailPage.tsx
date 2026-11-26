import { Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SpaImage } from '../components/ui/SpaImage';
import { getBranchBySlug } from '../data/branches';
import { BUSINESS_INFO } from '../data/businessInfo';
import { buildBreadcrumbSchema, buildLocalBusinessSchema, JsonLd, usePageSEO } from '../lib/seo';
import { NotFoundPage } from './NotFoundPage';

export function BranchDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const branch = slug ? getBranchBySlug(slug) : undefined;

  usePageSEO({
    title: branch ? `${branch.name} | Hours, Address & Booking` : 'Branch Not Found | Royal Oak Spa',
    description: branch
      ? `Visit ${branch.name} at ${branch.address}. Open daily ${branch.openingHours}.`
      : 'Explore verified Royal Oak Spa branches.',
    path: branch ? `/branches/${branch.slug}` : '/branches',
    noindex: !branch,
  });

  if (!branch) {
    return <NotFoundPage />;
  }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Branches', path: '/branches' },
          { name: branch.shortName, path: `/branches/${branch.slug}` },
        ])}
      />
      <JsonLd data={buildLocalBusinessSchema()} />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Branches', href: '/branches' },
              { label: branch.shortName },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Verified Flagship Sanctuary
              </p>
              <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
                {branch.name}
              </h1>
              <p className="text-base leading-relaxed text-[#17120E]/85 dark:text-[#F7F3EC]/85">
                {branch.description}
              </p>

              <div className="space-y-3 border-y border-[#17120E]/12 py-5 text-sm dark:border-[#F7F3EC]/12">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <span>{branch.address}</span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Clock className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <span>{branch.openingHours} (Monday to Sunday)</span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <a href={branch.phoneHref} className="hover:text-[#B58B46]">
                    {branch.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <a href={`mailto:${branch.email}`} className="hover:text-[#B58B46]">
                    {branch.email}
                  </a>
                </p>
              </div>

              <div className="space-y-2 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Arrival &amp; Parking Notes
                </h2>
                <p>{branch.accessNotes}</p>
                <p className="text-xs text-[#17120E]/65 dark:text-[#F7F3EC]/65">
                  Parking status ({BUSINESS_INFO.verificationFields.exactParkingCapacity.status}):{' '}
                  {BUSINESS_INFO.verificationFields.exactParkingCapacity.value}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/booking"
                  className="bg-[#B58B46] px-6 py-3 text-sm font-semibold text-[#17120E]"
                >
                  Book at This Branch
                </Link>
                <a
                  href={branch.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#17120E]/20 px-5 py-3 text-sm font-medium dark:border-[#F7F3EC]/25"
                >
                  <MessageCircle className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={branch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#17120E]/20 px-5 py-3 text-sm font-medium hover:border-[#B58B46] dark:border-[#F7F3EC]/25"
                >
                  <MapPin className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="overflow-hidden border border-[#17120E]/15 dark:border-[#F7F3EC]/15">
                <iframe
                  title="Google Maps location for Royal Oak Spa Pride Park Thane West"
                  src={BUSINESS_INFO.maps.embedQuery}
                  loading="lazy"
                  allowFullScreen
                  className="h-80 w-full border-0"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {branch.gallery.slice(0, 2).map((img, i) => (
                  <SpaImage
                    key={img}
                    src={img}
                    alt={`${branch.name} suite preview ${i + 1}`}
                    aspectClass="aspect-[4/3]"
                  />
                ))}
              </div>

              <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-5 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                <h3 className="font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Available Categories at Pride Park
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  {branch.availableServiceCategories.map((cat) => (
                    <li key={cat} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
                      <Link to={`/services?category=${encodeURIComponent(cat)}`} className="hover:text-[#B58B46]">
                        {cat}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
