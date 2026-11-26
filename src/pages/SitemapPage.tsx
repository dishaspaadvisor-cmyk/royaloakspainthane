import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { BLOG_ARTICLES } from '../data/blog';
import { BRANCHES } from '../data/branches';
import { LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import { buildBreadcrumbSchema, JsonLd, usePageSEO } from '../lib/seo';

export function SitemapPage() {
  usePageSEO({
    title: 'HTML Sitemap | Royal Oak Spa Thane',
    description:
      'Complete crawlable directory of all services, Thane locations, branch details, journal articles, and policies on royaloakspathane.com.',
    path: '/sitemap',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Sitemap', path: '/sitemap' },
        ])}
      />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'HTML Sitemap' }]} />

          <div className="max-w-3xl space-y-3">
            <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              Website Directory &amp; HTML Sitemap
            </h1>
            <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Direct links to every published page across royaloakspathane.com. XML Sitemap:{' '}
              <a href="/sitemap.xml" className="text-[#B58B46] underline">
                /sitemap.xml
              </a>{' '}
              · Robots:{' '}
              <a href="/robots.txt" className="text-[#B58B46] underline">
                /robots.txt
              </a>
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <section className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#B58B46]">Core Pages</h2>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Homepage', href: '/' },
                  { label: 'About Royal Oak Spa', href: '/about' },
                  { label: 'All 24 Spa Services', href: '/services' },
                  { label: 'Thane Locations Directory', href: '/locations' },
                  { label: 'Branch Directory', href: '/branches' },
                  { label: 'Suite Gallery', href: '/gallery' },
                  { label: 'Seasonal Curations', href: '/offers' },
                  { label: 'Wellness Journal', href: '/blog' },
                  { label: 'Contact & Directions', href: '/contact' },
                  { label: 'Book Appointment', href: '/booking' },
                  { label: 'SEO & Migration Strategy', href: '/seo-strategy' },
                  { label: 'Privacy Policy', href: '/privacy-policy' },
                  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
                  { label: 'Cancellation Policy', href: '/cancellation-policy' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="hover:text-[#B58B46]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3 lg:col-span-2">
              <h2 className="font-display text-2xl font-semibold text-[#B58B46]">
                24 Individual Treatment Pages
              </h2>
              <ul className="grid gap-2 text-sm sm:grid-cols-2">
                {SERVICES.map((srv) => (
                  <li key={srv.id}>
                    <Link to={`/services/${srv.slug}`} className="hover:text-[#B58B46]">
                      {srv.catalogNumber}. {srv.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-8">
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#B58B46]">
                  Verified Branches
                </h2>
                <ul className="space-y-2 text-sm">
                  {BRANCHES.map((b) => (
                    <li key={b.id}>
                      <Link to={`/branches/${b.slug}`} className="hover:text-[#B58B46]">
                        {b.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#B58B46]">
                  Wellness Journal ({BLOG_ARTICLES.length})
                </h2>
                <ul className="space-y-2 text-sm">
                  {BLOG_ARTICLES.map((post) => (
                    <li key={post.id}>
                      <Link to={`/blog/${post.slug}`} className="hover:text-[#B58B46]">
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <section className="space-y-4 border-t border-[#17120E]/12 pt-8 dark:border-[#F7F3EC]/12">
            <h2 className="font-display text-2xl font-semibold text-[#B58B46]">
              Thane Location &amp; Corridor Guides ({LOCATIONS.length})
            </h2>
            <ul className="grid gap-2 text-sm sm:grid-cols-3 lg:grid-cols-4">
              {LOCATIONS.map((loc) => (
                <li key={loc.id}>
                  <Link to={`/locations/${loc.slug}`} className="hover:text-[#B58B46]">
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
