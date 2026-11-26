import { Link, useParams } from 'react-router-dom';
import { ServiceCard } from '../components/services/ServiceCard';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { SpaImage } from '../components/ui/SpaImage';
import { getBlogBySlug } from '../data/blog';
import { LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildBreadcrumbSchema, buildFAQSchema, JsonLd, usePageSEO } from '../lib/seo';
import { NotFoundPage } from './NotFoundPage';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogBySlug(slug) : undefined;

  usePageSEO({
    title: post ? post.seoTitle : 'Article Not Found | Royal Oak Spa Thane',
    description: post ? post.metaDescription : 'Explore wellness guides from Royal Oak Spa Thane.',
    path: post ? `/blog/${post.slug}` : '/blog',
    ogType: 'article',
    image: post?.image,
    noindex: !post,
  });

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedServices = post.relatedServiceSlugs
    .map((s) => SERVICES.find((srv) => srv.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedLocations = post.relatedLocationSlugs
    .map((l) => LOCATIONS.find((loc) => loc.slug === l))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_CONFIG.primaryDomain}${post.image}`,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
    },
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Wellness Journal', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={articleSchema} />
      {post.faqs.length > 0 && <JsonLd data={buildFAQSchema(post.faqs)} />}

      <article className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Wellness Journal', href: '/blog' },
              { label: post.title },
            ]}
          />

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#17120E]/65 dark:text-[#F7F3EC]/65">
              <span className="font-semibold text-[#B58B46]">{post.category}</span>
              <span aria-hidden="true">·</span>
              <span>{post.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
              <span aria-hidden="true">·</span>
              <span>{post.author}</span>
            </div>
            <h1 className="font-display text-balance text-4xl font-semibold leading-tight text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              {post.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              {post.excerpt}
            </p>
          </header>

          <div className="my-8">
            <SpaImage src={post.image} alt={post.imageAlt} aspectClass="aspect-[16/9]" priority />
          </div>

          <div className="space-y-10">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p
                    key={p.slice(0, 32)}
                    className="text-base leading-relaxed text-[#17120E]/85 dark:text-[#F7F3EC]/85"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}

            {post.faqs.length > 0 && (
              <section className="space-y-4 pt-4">
                <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={post.faqs} />
              </section>
            )}

            <section className="border-t border-[#17120E]/12 pt-8 dark:border-[#F7F3EC]/12">
              <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                Explore Related Thane Areas
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {relatedLocations.map((loc) => (
                  <Link
                    key={loc.id}
                    to={`/locations/${loc.slug}`}
                    className="border border-[#17120E]/15 px-4 py-2 text-xs font-medium hover:border-[#B58B46] hover:text-[#B58B46] dark:border-[#F7F3EC]/20"
                  >
                    Spa near {loc.name}
                  </Link>
                ))}
                <Link
                  to="/booking"
                  className="bg-[#B58B46] px-4 py-2 text-xs font-semibold text-[#17120E]"
                >
                  Request an Appointment
                </Link>
              </div>
            </section>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl border-t border-[#17120E]/12 px-4 pt-12 sm:px-6 lg:px-8 dark:border-[#F7F3EC]/12">
          <h2 className="mb-8 font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            Recommended Treatments
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {relatedServices.map((srv) => (
              <ServiceCard key={srv.id} service={srv} />
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
