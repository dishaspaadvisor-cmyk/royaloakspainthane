import { ArrowRight, Check, Clock, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BookingForm } from '../components/booking/BookingForm';
import { ServiceCard } from '../components/services/ServiceCard';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { SpaImage } from '../components/ui/SpaImage';
import { ThemeSwitcher } from '../components/ui/ThemeSwitcher';
import { BLOG_ARTICLES } from '../data/blog';
import { getPrimaryBranch } from '../data/branches';
import { BUSINESS_INFO } from '../data/businessInfo';
import { HOME_FAQS } from '../data/faqs';
import { GALLERY_ITEMS } from '../data/gallery';
import { LOCATIONS } from '../data/locations';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  buildFAQSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  JsonLd,
  usePageSEO,
} from '../lib/seo';

const POPULAR_SLUGS = [
  'traditional-thai-massage-thane',
  'balinese-massage-thane',
  'deep-tissue-massage-thane',
  'swedish-massage-thane',
  'luxury-four-hand-massage-thane',
  'four-hand-couples-therapy-jacuzzi-thane',
];

export function HomePage() {
  usePageSEO({
    title: 'Royal Oak Spa Thane | Massage & Wellness Centre in Thane West',
    description:
      'Visit Royal Oak Spa Thane at Pride Park Commercial Complex beside R Mall, Manpada. Legitimate Thai, Balinese, Deep Tissue, Swedish, and Jacuzzi treatments.',
    path: '/',
  });

  const primaryBranch = getPrimaryBranch();
  const featuredServices = POPULAR_SLUGS.map((slug) => SERVICES.find((s) => s.slug === slug)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s)
  );
  const topLocations = LOCATIONS.slice(0, 8);

  const featuredBlogSlugs = [
    'spa-guide-for-men-in-thane',
    'thai-massage-vs-balinese-massage',
    'what-to-expect-first-spa-visit-thane',
  ];
  const featuredBlogs = featuredBlogSlugs
    .map((slug) => BLOG_ARTICLES.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildLocalBusinessSchema()} />
      <JsonLd data={buildFAQSchema(HOME_FAQS)} />

      {/* 1. Editorial Hero Section */}
      <section className="border-b border-[#17120E]/10 bg-[#F7F3EC] dark:border-[#F7F3EC]/10 dark:bg-[#17120E]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-widest text-[#B58B46] uppercase">
                  Pride Park · Beside R Mall · Thane West
                </p>
                <h1 className="font-display text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-[#17120E] sm:text-5xl lg:text-[3.5rem] dark:text-[#F7F3EC]">
                  Quiet Luxury &amp; Therapeutic Bodywork in Thane
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  A calm, hygienic spa and massage centre in Thane West welcoming working professionals, men, women, and couples for full body massage—including authentic Thai, Balinese, Deep Tissue, Swedish, and private Jacuzzi rituals.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/booking"
                    className="inline-flex items-center justify-center bg-[#B58B46] px-6 py-3.5 text-sm font-semibold text-[#17120E] transition-colors hover:bg-[#B58B46]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46]"
                  >
                    Book an Appointment
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 border border-[#17120E]/20 px-5 py-3.5 text-sm font-medium text-[#17120E] transition-colors hover:border-[#B58B46] hover:text-[#B58B46] dark:border-[#F7F3EC]/25 dark:text-[#F7F3EC]"
                  >
                    <span>Explore 24 Treatments</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#17120E]/12 pt-5 text-xs text-[#17120E]/75 dark:border-[#F7F3EC]/12 dark:text-[#F7F3EC]/75">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-[#B58B46]" aria-hidden="true" />
                    {BUSINESS_INFO.hours.daily}
                  </span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={BUSINESS_INFO.contact.primaryPhoneHref}
                    className="inline-flex items-center gap-1.5 font-medium tabular-nums hover:text-[#B58B46]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#B58B46]" aria-hidden="true" />
                    {BUSINESS_INFO.contact.primaryPhone}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={BUSINESS_INFO.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-[#B58B46]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#B58B46]" aria-hidden="true" />
                    WhatsApp Desk
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SpaImage
                src={SITE_CONFIG.images.hero}
                alt="Warm dark oak private massage suite with ivory linens at Royal Oak Spa Thane West"
                aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full"
                priority
              />
            </div>
          </div>

          {/* Utility Strip: Theme Switcher + Verified Address */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#17120E]/10 pt-6 sm:flex-row sm:items-center dark:border-[#F7F3EC]/10">
            <div className="flex items-start gap-2 text-xs text-[#17120E]/75 dark:text-[#F7F3EC]/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
              <span>{BUSINESS_INFO.primaryAddress.formatted}</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs text-[#17120E]/65 dark:text-[#F7F3EC]/65">Display Theme</span>
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sanctuary Philosophy & Service Categories */}
      <section className="bg-[#FAF8F4] py-16 dark:bg-[#1E1813] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Modern Day Spa &amp; Wellness
              </p>
              <h2 className="font-display text-balance text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
                Structured Around Real Physical Recovery
              </h2>
              <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                Whether you spend eight hours at a desk in Kapurbawdi, commute daily along Ghodbunder Road, or recover from demanding workouts, Royal Oak Spa Thane delivers focused soft-tissue bodywork in clean, enclosed private suites.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#B58B46] hover:text-[#17120E] dark:hover:text-[#F7F3EC]"
              >
                <span>Read Our Hygiene &amp; Conduct Charter</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-px bg-[#17120E]/12 sm:grid-cols-2 lg:col-span-7 dark:bg-[#F7F3EC]/12">
              {SERVICE_CATEGORIES.map((category, idx) => (
                <Link
                  key={category}
                  to={`/services?category=${encodeURIComponent(category)}`}
                  className="group flex flex-col justify-between bg-[#F7F3EC] p-6 transition-colors hover:bg-[#FAF8F4] dark:bg-[#17120E] dark:hover:bg-[#1E1813]"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-[#B58B46] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#17120E] group-hover:text-[#B58B46] dark:text-[#F7F3EC]">
                      {category}
                    </h3>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#17120E]/70 group-hover:text-[#B58B46] dark:text-[#F7F3EC]/70">
                    <span>Browse Category</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Popular Treatments */}
      <section className="border-t border-[#17120E]/10 bg-[#F7F3EC] py-16 dark:border-[#F7F3EC]/10 dark:bg-[#17120E] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Curated Rituals
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
                Popular Spa &amp; Massage Treatments
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B58B46] hover:text-[#17120E] dark:hover:text-[#F7F3EC]"
            >
              <span>View All 24 Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dark Surface Editorial Band: Professional Standards & Men's Wellness */}
      <section className="bg-[#17120E] py-16 text-[#F7F3EC] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Trust &amp; Hygiene Standards
              </p>
              <h2 className="font-display text-balance text-3xl font-semibold sm:text-4xl">
                Built for Discerning Men, Professionals &amp; Couples
              </h2>
              <p className="text-sm leading-relaxed text-[#F7F3EC]/80">
                Finding a dependable massage centre or spa for men in Thane West begins with clarity. Royal Oak Spa Thane operates with strictly non-medical, respectful wellness protocols—zero surprises, transparent communication, and immaculate private rooms.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                <Link
                  to="/blog/spa-guide-for-men-in-thane"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#B58B46] hover:text-[#F7F3EC]"
                >
                  <span>Read Men’s First-Visit Spa Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/offers"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F7F3EC]/80 hover:text-[#B58B46]"
                >
                  <span>Seasonal Sanctuary Curations</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="grid gap-6 sm:grid-cols-2">
                {BUSINESS_INFO.professionalStandards.map((item) => (
                  <div
                    key={item.title}
                    className="border border-[#F7F3EC]/12 bg-[#1E1813] p-6"
                  >
                    <ShieldCheck className="h-5 w-5 text-[#B58B46]" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#F7F3EC]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F7F3EC]/75">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border border-[#F7F3EC]/12 bg-[#1E1813] p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                  Verified Facilities at Pride Park, Manpada
                </p>
                <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm text-[#F7F3EC]/85 sm:grid-cols-2">
                  {[
                    'Private enclosed massage suites',
                    'In-suite warm shower facilities',
                    'Freshly sanitized private Jacuzzi suite',
                    'Fresh single-guest cotton linens & robes',
                    'Quiet climate-controlled ambient lighting',
                    'Open daily 10:00 AM – 11:00 PM',
                  ].map((facility) => (
                    <li key={facility} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                      <span>{facility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Verified Branch & Thane Locations Served */}
      <section className="bg-[#FAF8F4] py-16 dark:bg-[#1E1813] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Verified Branch Location
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
                {primaryBranch.shortName}
              </h2>
              <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                {primaryBranch.description}
              </p>
              <ul className="space-y-2 text-sm text-[#17120E]/85 dark:text-[#F7F3EC]/85">
                {primaryBranch.landmarks.map((landmark) => (
                  <li key={landmark} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
                    <span>{landmark}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/branches/${primaryBranch.slug}`}
                  className="bg-[#B58B46] px-5 py-2.5 text-sm font-semibold text-[#17120E] hover:bg-[#B58B46]/90"
                >
                  Branch Details &amp; Map
                </Link>
                <a
                  href={primaryBranch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#17120E]/20 px-5 py-2.5 text-sm font-medium text-[#17120E] hover:border-[#B58B46] dark:border-[#F7F3EC]/25 dark:text-[#F7F3EC]"
                >
                  Open Google Maps
                </a>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <h3 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                Thane Neighbourhood Guides &amp; Catchment
              </h3>
              <p className="text-xs leading-relaxed text-[#17120E]/70 dark:text-[#F7F3EC]/70">
                Note: Our sole verified physical facility is at Pride Park, Dhokali–Manpada. The guides below help guests travelling from nearby Thane West corridors.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {topLocations.map((loc) => (
                  <Link
                    key={loc.id}
                    to={`/locations/${loc.slug}`}
                    className="flex items-center justify-between border border-[#17120E]/12 bg-[#F7F3EC] px-4 py-3 text-sm font-medium text-[#17120E] transition-colors hover:border-[#B58B46] hover:text-[#B58B46] dark:border-[#F7F3EC]/12 dark:bg-[#17120E] dark:text-[#F7F3EC]"
                  >
                    <span>{loc.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B58B46]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
              <Link
                to="/locations"
                className="inline-flex items-center gap-2 pt-2 text-xs font-semibold text-[#B58B46] hover:underline"
              >
                <span>View all 22 Thane area guides</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section className="border-t border-[#17120E]/10 bg-[#F7F3EC] py-16 dark:border-[#F7F3EC]/10 dark:bg-[#17120E] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Suite Ambience
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
                Inside the Sanctuary
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B58B46]"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.slice(0, 4).map((item) => (
              <Link key={item.id} to="/gallery" className="group block">
                <SpaImage
                  src={item.image}
                  alt={item.alt}
                  aspectClass="aspect-[4/3]"
                  className="group-hover:scale-[1.02] transition-transform duration-500"
                />
                <p className="mt-3 text-xs text-[#B58B46]">{item.category}</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Wellness Journal Preview */}
      <section className="bg-[#FAF8F4] py-16 dark:bg-[#1E1813] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Wellness Journal
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
                Honest Guides Before You Book
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B58B46] hover:text-[#17120E] dark:hover:text-[#F7F3EC]"
            >
              <span>Read All 6 Guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredBlogs.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group flex flex-col justify-between border border-[#17120E]/12 bg-[#F7F3EC] p-6 transition-colors hover:border-[#B58B46] dark:border-[#F7F3EC]/12 dark:bg-[#17120E]"
              >
                <div>
                  <p className="text-xs text-[#B58B46]">
                    {post.category} · {post.readingTime}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#17120E] group-hover:text-[#B58B46] dark:text-[#F7F3EC]">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#17120E]/75 dark:text-[#F7F3EC]/75">
                    {post.excerpt}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58B46]">
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Verified Testimonials Policy + Home FAQs */}
      <section className="border-t border-[#17120E]/10 bg-[#F7F3EC] py-16 dark:border-[#F7F3EC]/10 dark:bg-[#17120E] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Verified Feedback Policy
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
                Authentic Guest Reviews Only
              </h2>
              <div className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 text-sm leading-relaxed text-[#17120E]/80 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813] dark:text-[#F7F3EC]/80">
                <p className="font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Pending Business Owner Verification
                </p>
                <p className="mt-2">
                  Royal Oak Spa Thane publishes customer testimonials strictly after direct verification from our Google Business Profile. We never display fabricated star ratings or manufactured review quotes.
                </p>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Common Questions
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Instant Booking & Enquiry Section */}
      <section className="border-t border-[#17120E]/10 bg-[#F7F3EC] py-16 dark:border-[#F7F3EC]/10 dark:bg-[#17120E] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Reserve Your Visit
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
                Plan Your Session in Thane West
              </h2>
              <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                Select your preferred treatment and date window. Our Pride Park reception desk confirms therapist availability, exact session length, and suite readiness promptly by phone or WhatsApp.
              </p>
              <div className="space-y-2 border-t border-[#17120E]/12 pt-5 text-sm dark:border-[#F7F3EC]/12">
                <p className="font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                  Direct Reception Desk
                </p>
                <p className="tabular-nums text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  Phone: {BUSINESS_INFO.contact.primaryPhone}
                </p>
                <p className="tabular-nums text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  WhatsApp: {BUSINESS_INFO.contact.whatsappNumber}
                </p>
                <p className="text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  Email: {BUSINESS_INFO.contact.email}
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58B46] hover:underline"
                  >
                    <span>Contact Us &amp; Get Directions</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
