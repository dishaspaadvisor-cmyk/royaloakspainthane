import { ArrowRight, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ServiceCard } from '../components/services/ServiceCard';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  ADDITIONAL_RESEARCHED_SERVICES,
  SERVICE_CATEGORIES,
  SERVICES,
} from '../data/services';
import {
  buildBreadcrumbSchema,
  buildServiceCatalogSchema,
  JsonLd,
  usePageSEO,
} from '../lib/seo';

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || 'All';
  const urlQuery = searchParams.get('q') || '';
  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory);
  const [query, setQuery] = useState<string>(urlQuery);

  useEffect(() => {
    setSelectedCategory(urlCategory);
    setQuery(urlQuery);
  }, [urlCategory, urlQuery]);

  usePageSEO({
    title: 'All Spa & Massage Treatments in Thane (24 Rituals) | Royal Oak Spa',
    description:
      'Explore 24 spa and massage therapies at Royal Oak Spa Thane West: Thai, Balinese, Deep Tissue, Swedish, Four-Hand, Aromatherapy, Reflexology, and Jacuzzi.',
    path: '/services',
  });

  const filtered = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchCategory = selectedCategory === 'All' || service.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.searchIntent.toLowerCase().includes(q) ||
        service.primaryKeyword.toLowerCase().includes(q) ||
        service.secondaryKeywords.some((kw) => kw.toLowerCase().includes(q)) ||
        service.shortDescription.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, query]);

  const updateUrlParams = (cat: string, nextQ: string) => {
    const params: Record<string, string> = {};
    if (cat !== 'All') params.category = cat;
    if (nextQ.trim()) params.q = nextQ.trim();
    setSearchParams(params, { replace: true });
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    updateUrlParams(cat, query);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    updateUrlParams(selectedCategory, value);
  };

  const isFiltered = selectedCategory !== 'All' || query.trim().length > 0;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <JsonLd data={buildServiceCatalogSchema(SERVICES)} />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Complete Treatment Catalogue
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              24 Spa &amp; Massage Therapies in Thane
            </h1>
            <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Each ritual includes its own dedicated guide detailing technique, comfort expectations, precautions, and aftercare. All services are quoted transparently upon direct reception enquiry—pricing is intentionally omitted online.
            </p>
          </div>

          {/* Search & Category Tabs */}
          <div className="mt-10 flex flex-col gap-5 border-y border-[#17120E]/12 py-5 lg:flex-row lg:items-center lg:justify-between dark:border-[#F7F3EC]/12">
            <div role="tablist" aria-label="Treatment category filter" className="flex flex-wrap gap-2">
              {['All', ...SERVICE_CATEGORIES].map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(cat)}
                    className={`whitespace-nowrap shrink-0 px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#B58B46] text-[#17120E]'
                        : 'border border-[#17120E]/15 text-[#17120E]/80 hover:border-[#B58B46] dark:border-[#F7F3EC]/15 dark:text-[#F7F3EC]/80'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17120E]/50 dark:text-[#F7F3EC]/50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                aria-label="Filter treatments"
                placeholder="Search Thai, Deep Tissue, Jacuzzi..."
                className="w-full border border-[#17120E]/15 bg-[#FAF8F4] py-2 pl-9 pr-3 text-sm text-[#17120E] placeholder:text-[#17120E]/45 focus:border-[#B58B46] focus:outline-none dark:border-[#F7F3EC]/15 dark:bg-[#1E1813] dark:text-[#F7F3EC] dark:placeholder:text-[#F7F3EC]/45"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#17120E]/70 dark:text-[#F7F3EC]/70">
            <p className="tabular-nums" aria-live="polite">
              Showing {filtered.length} of {SERVICES.length} treatments
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                  setSearchParams({}, { replace: true });
                }}
                className="font-semibold text-[#B58B46] hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Services Grid */}
          {filtered.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-[#17120E]/12 p-10 text-center dark:border-[#F7F3EC]/12">
              <p className="font-display text-2xl text-[#17120E] dark:text-[#F7F3EC]">
                No matching treatments found
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                  setSearchParams({}, { replace: true });
                }}
                className="mt-4 bg-[#B58B46] px-5 py-2 text-xs font-semibold text-[#17120E]"
              >
                Reset Filter
              </button>
            </div>
          )}

          {/* Local Access & First-Visit Links */}
          <section className="mt-14 border-t border-[#17120E]/12 pt-10 dark:border-[#F7F3EC]/12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                  Serving Guests Across Thane West
                </p>
                <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  All treatments are delivered exclusively inside enclosed suites at Pride Park Commercial Complex beside R Mall, Dhokali–Manpada.
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 text-xs font-medium text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  <Link to="/locations/thane-west" className="hover:text-[#B58B46]">
                    Thane West
                  </Link>
                  <Link to="/locations/manpada-thane" className="hover:text-[#B58B46]">
                    Manpada
                  </Link>
                  <Link to="/locations/dhokali-thane" className="hover:text-[#B58B46]">
                    Dhokali
                  </Link>
                  <Link to="/locations/ghodbunder-road-thane" className="hover:text-[#B58B46]">
                    Ghodbunder Road
                  </Link>
                  <Link to="/locations/majiwada-thane" className="hover:text-[#B58B46]">
                    Majiwada
                  </Link>
                  <Link to="/blog/spa-guide-for-men-in-thane" className="text-[#B58B46] hover:underline">
                    Men’s Spa Guide →
                  </Link>
                </div>
              </div>
              <Link
                to="/booking"
                className="inline-flex shrink-0 items-center gap-2 bg-[#B58B46] px-6 py-3 text-sm font-semibold text-[#17120E] hover:bg-[#B58B46]/90"
              >
                <span>Reserve Your Session</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* Researched Additional Treatments (Draft — Pending Owner Verification) */}
          <section className="mt-14 border-t border-[#17120E]/12 pt-12 dark:border-[#F7F3EC]/12">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
                Catalogue Research &amp; Verification Queue
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                Additional Legitimate Spa Treatments Under Review
              </h2>
              <p className="text-sm leading-relaxed text-[#17120E]/75 dark:text-[#F7F3EC]/75">
                Based on local Thane spa market research, the following legitimate non-Ayurvedic spa treatments are retained in draft status and are not published as live bookable services until confirmed by the business owner.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ADDITIONAL_RESEARCHED_SERVICES.map((item) => (
                <div
                  key={item.name}
                  className="border border-[#17120E]/12 bg-[#FAF8F4] p-5 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]"
                >
                  <p className="text-xs text-[#B58B46]">{item.status}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#17120E]/65 dark:text-[#F7F3EC]/65">
                    Search intent: {item.searchIntent}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                    {item.techniqueOverview}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
