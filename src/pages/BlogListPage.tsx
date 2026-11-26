import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SpaImage } from '../components/ui/SpaImage';
import { BLOG_ARTICLES } from '../data/blog';
import { buildBreadcrumbSchema, JsonLd, usePageSEO } from '../lib/seo';

export function BlogListPage() {
  usePageSEO({
    title: 'Wellness Journal & Spa Guides in Thane | Royal Oak Spa',
    description:
      'Read practical guides on massage modalities, men’s spa etiquette, Thai vs Balinese bodywork, Deep Tissue precautions, and Thane West wellness.',
    path: '/blog',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Wellness Journal', path: '/blog' },
        ])}
      />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Wellness Journal' }]} />

          <div className="mb-12 max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Educational Resources
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              Wellness Journal &amp; Treatment Guides
            </h1>
            <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Clear, jargon-free articles to help Thane residents and first-time guests understand massage techniques, session etiquette, and safety boundaries before booking.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_ARTICLES.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col border border-[#17120E]/12 bg-[#FAF8F4] dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]"
              >
                <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
                  <SpaImage
                    src={post.image}
                    alt={post.imageAlt}
                    aspectClass="aspect-[4/3]"
                    className="group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#17120E]/65 dark:text-[#F7F3EC]/65">
                      <span className="font-medium text-[#B58B46]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold leading-snug text-[#17120E] dark:text-[#F7F3EC]">
                      <Link to={`/blog/${post.slug}`} className="hover:text-[#B58B46]">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                      {post.excerpt}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 border-t border-[#17120E]/10 pt-4 text-xs font-semibold text-[#B58B46] dark:border-[#F7F3EC]/10"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
