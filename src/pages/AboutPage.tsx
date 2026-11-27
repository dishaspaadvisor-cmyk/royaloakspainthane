import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SpaImage } from '../components/ui/SpaImage';
import { BUSINESS_INFO } from '../data/businessInfo';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildBreadcrumbSchema, JsonLd, usePageSEO } from '../lib/seo';

export function AboutPage() {
  usePageSEO({
    title: 'About Royal Oak Spa Thane | Hygiene, Ethics & Wellness Philosophy',
    description:
      'Learn about Royal Oak Spa Thane at Pride Park Commercial Complex, Manpada. Strictly non-medical bodywork, sanitized suites, and respectful guest care.',
    path: '/about',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Our Philosophy
              </p>
              <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
                Calm Hospitality Built on Trust &amp; Professional Conduct
              </h1>
              <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                Royal Oak Spa Thane was created to offer Thane West residents, commuting professionals, and couples an uncluttered, dignified wellness space. Located beside R Mall in Dhokali–Manpada, we focus strictly on legitimate relaxation massage, traditional Asian stretching, botanical skin care, and private hydrotherapy.
              </p>
              <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                We are a modern day spa—not a medical clinic and not an Ayurvedic Panchakarma centre. Every appointment begins with a clear conversation around pressure preference, aroma comfort, and safety boundaries.
              </p>
            </div>
            <div className="lg:col-span-6">
              <SpaImage
                src={SITE_CONFIG.images.therapistReception}
                alt="Royal Oak Spa Thane hospitality specialists welcoming guests at the dark oak reception lounge"
                aspectClass="aspect-[16/9]"
                priority
              />
            </div>
          </div>

          <section className="mt-16 grid gap-6 md:grid-cols-2">
            {BUSINESS_INFO.professionalStandards.map((item) => (
              <div
                key={item.title}
                className="border border-[#17120E]/12 bg-[#FAF8F4] p-7 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]"
              >
                <ShieldCheck className="h-5 w-5 text-[#B58B46]" aria-hidden="true" />
                <h2 className="mt-3 font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  {item.detail}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-14 border border-[#17120E]/15 bg-[#17120E] p-8 text-[#F7F3EC]">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <h2 className="font-display text-3xl font-semibold">
                  Transparent Verification Standards
                </h2>
                <p className="text-sm leading-relaxed text-[#F7F3EC]/80">
                  In keeping with our editorial integrity policy, unconfirmed session durations, therapist certification badges, and customer testimonials remain marked for direct reception verification until formally verified by ownership.
                </p>
              </div>
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 bg-[#B58B46] px-6 py-3 text-sm font-semibold text-[#17120E] whitespace-nowrap shrink-0"
              >
                <span>Enquire or Book</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
