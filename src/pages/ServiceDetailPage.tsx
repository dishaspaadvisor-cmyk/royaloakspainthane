import { ArrowRight, Check, Clock, MapPin, MessageCircle, Phone, ShieldAlert } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ServiceCard } from '../components/services/ServiceCard';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { SpaImage } from '../components/ui/SpaImage';
import { BLOG_ARTICLES } from '../data/blog';
import { getPrimaryBranch } from '../data/branches';
import { BUSINESS_INFO } from '../data/businessInfo';
import { LOCATIONS } from '../data/locations';
import { getRelatedServices, getServiceBySlug } from '../data/services';
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildServiceSchema,
  JsonLd,
  usePageSEO,
} from '../lib/seo';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  usePageSEO({
    title: service ? service.seoTitle : 'Treatment Not Found | Royal Oak Spa Thane',
    description: service
      ? service.metaDescription
      : 'Explore legitimate massage and spa treatments at Royal Oak Spa Thane West.',
    path: service ? `/services/${service.slug}` : '/services',
    noindex: !service,
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const related = getRelatedServices(service);
  const relatedLocations = service.relatedLocationSlugs
    .map((lSlug) => LOCATIONS.find((l) => l.slug === lSlug))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const branch = getPrimaryBranch();
  const guideSlug =
    service.slug.includes('deep-tissue')
      ? 'what-is-deep-tissue-massage'
      : service.category === 'Asian & Traditional Bodywork'
      ? 'thai-massage-vs-balinese-massage'
      : service.category === 'Signature & Four-Hand Rituals' || service.category === 'Jacuzzi & Scrub Rituals'
      ? 'understanding-four-hand-and-jacuzzi-rituals'
      : 'what-to-expect-first-spa-visit-thane';
  const relatedGuides = [guideSlug, 'spa-guide-for-men-in-thane']
    .map((bSlug) => BLOG_ARTICLES.find((a) => a.slug === bSlug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: service.name,
          description: service.shortDescription,
          slug: service.slug,
          category: service.category,
        })}
      />
      <JsonLd data={buildFAQSchema(service.faqs)} />

      <article className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: service.category, href: `/services?category=${encodeURIComponent(service.category)}` },
              { label: service.name },
            ]}
          />

          {/* Hero Split */}
          <div className="grid items-stretch gap-10 border-b border-[#17120E]/12 pb-12 lg:grid-cols-12 dark:border-[#F7F3EC]/12">
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                  {service.category} · {service.availabilityLabel}
                </p>
                <h1 className="font-display text-balance text-4xl font-semibold leading-tight text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
                  {service.name} in Thane
                </h1>
                <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  {service.shortDescription}
                </p>
              </div>

              <div className="space-y-5">
                <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-4 text-xs leading-relaxed text-[#17120E]/80 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813] dark:text-[#F7F3EC]/80">
                  <p className="flex items-center gap-2 font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    <Clock className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
                    <span>Session Duration &amp; Scheduling</span>
                  </p>
                  <p className="mt-1">{service.durationNote}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/booking?service=${encodeURIComponent(service.slug)}`}
                    className="inline-flex items-center justify-center bg-[#B58B46] px-6 py-3 text-sm font-semibold text-[#17120E] hover:bg-[#B58B46]/90"
                  >
                    Book This Treatment
                  </Link>
                  <a
                    href={BUSINESS_INFO.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#17120E]/20 px-5 py-3 text-sm font-medium text-[#17120E] hover:border-[#B58B46] dark:border-[#F7F3EC]/25 dark:text-[#F7F3EC]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.contact.primaryPhoneHref}
                    className="inline-flex items-center gap-2 border border-[#17120E]/20 px-5 py-3 text-sm font-medium text-[#17120E] hover:border-[#B58B46] dark:border-[#F7F3EC]/25 dark:text-[#F7F3EC]"
                  >
                    <Phone className="h-4 w-4 text-[#B58B46]" aria-hidden="true" />
                    <span className="tabular-nums">Call Desk</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SpaImage
                src={service.image}
                alt={service.imageAlt}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                priority
              />
            </div>
          </div>

          {/* Detailed Editorial Body */}
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <section className="space-y-3">
                <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  What Is {service.name}?
                </h2>
                <p className="text-base leading-relaxed text-[#17120E]/85 dark:text-[#F7F3EC]/85">
                  {service.whatIsIt}
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  History &amp; Cultural Origin
                </h2>
                <p className="text-base leading-relaxed text-[#17120E]/85 dark:text-[#F7F3EC]/85">
                  {service.historyAndOrigin}
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Treatment Technique &amp; Session Flow
                </h2>
                <p className="text-base leading-relaxed text-[#17120E]/85 dark:text-[#F7F3EC]/85">
                  {service.technique}
                </p>
                <p className="text-base leading-relaxed text-[#17120E]/85 dark:text-[#F7F3EC]/85">
                  {service.howSessionWorks}
                </p>
                <p className="text-base leading-relaxed text-[#17120E]/85 dark:text-[#F7F3EC]/85">
                  <strong className="font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    What you can expect:
                  </strong>{' '}
                  {service.whatToExpect}
                </p>
              </section>

              <section className="grid gap-6 sm:grid-cols-2">
                <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                  <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    Suitable Guest Preferences
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                    {service.suitableFor.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                  <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    Potential Relaxation Benefits
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                    {service.potentialBenefits.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Safety & Medical Boundary Transparency */}
              <section className="border border-[#17120E]/15 bg-[#17120E] p-6 text-[#F7F3EC] sm:p-8">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <div className="space-y-4">
                    <h2 className="font-display text-2xl font-semibold">
                      Medical Disclaimer &amp; Consultation Guidance
                    </h2>
                    <p className="text-sm leading-relaxed text-[#F7F3EC]/85">
                      <strong className="text-[#B58B46]">What this treatment does not claim to treat:</strong>{' '}
                      {service.doesNotTreat}
                    </p>
                    <div>
                      <p className="text-sm font-semibold text-[#F7F3EC]">
                        Consult a healthcare professional before booking if:
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm text-[#F7F3EC]/80">
                        {service.consultDoctorIf.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Before, During, Aftercare */}
              <section className="grid gap-6 sm:grid-cols-3">
                <div className="border-t border-[#17120E]/15 pt-4 dark:border-[#F7F3EC]/15">
                  <h3 className="font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    Before Your Visit
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                    {service.preparation.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#17120E]/15 pt-4 dark:border-[#F7F3EC]/15">
                  <h3 className="font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    During the Session
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                    {service.duringSession.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#17120E]/15 pt-4 dark:border-[#F7F3EC]/15">
                  <h3 className="font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    Aftercare Suggestions
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                    {service.aftercare.map((a) => (
                      <li key={a}>• {a}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="space-y-2 border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Hygiene &amp; Privacy Protocols
                </h2>
                <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  {service.hygieneAndPrivacy}
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Treatment FAQs
                </h2>
                <FaqAccordion items={service.faqs} />
              </section>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                <h2 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Key Ritual Highlights
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                  Available At
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  {branch.name}
                </h3>
                <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-[#17120E]/75 dark:text-[#F7F3EC]/75">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                  <span>{branch.address}</span>
                </p>
                <p className="mt-2 text-xs tabular-nums text-[#17120E]/75 dark:text-[#F7F3EC]/75">
                  Open daily: {branch.openingHours}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/branches/${branch.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58B46] hover:underline"
                  >
                    <span>View Branch Directions</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="text-xs font-medium text-[#17120E]/80 hover:text-[#B58B46] dark:text-[#F7F3EC]/80"
                  >
                    Contact Us →
                  </Link>
                </div>
              </div>

              <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                <h3 className="font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Nearby Areas Served
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  {relatedLocations.map((loc) => (
                    <Link
                      key={loc.id}
                      to={`/locations/${loc.slug}`}
                      className="text-sm text-[#17120E]/80 hover:text-[#B58B46] dark:text-[#F7F3EC]/80"
                    >
                      Spa near {loc.name} →
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]">
                <h3 className="font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Helpful Wellness Guides
                </h3>
                <div className="mt-3 flex flex-col gap-3">
                  {relatedGuides.map((guide) => (
                    <Link
                      key={guide.id}
                      to={`/blog/${guide.slug}`}
                      className="text-sm leading-snug text-[#17120E]/80 hover:text-[#B58B46] dark:text-[#F7F3EC]/80"
                    >
                      {guide.title} →
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* Related Treatments */}
          <section className="mt-16 border-t border-[#17120E]/12 pt-12 dark:border-[#F7F3EC]/12">
            <h2 className="mb-8 font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
              Related &amp; Alternative Treatments
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <ServiceCard key={rel.id} service={rel} />
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
