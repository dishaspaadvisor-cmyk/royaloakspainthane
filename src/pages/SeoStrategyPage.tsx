import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  COMPETITOR_RESEARCH,
  DOMAIN_MIGRATION_MAP,
  KEYWORD_MAP,
} from '../data/seoResearch';
import { usePageSEO } from '../lib/seo';

export function SeoStrategyPage() {
  usePageSEO({
    title: 'Organic SEO Strategy, Competitor Audit & Domain Migration | Royal Oak Spa',
    description:
      'Internal organic SEO strategy, Thane competitor content-gap analysis, keyword intent map, and .in / .co.in to .com 301 migration plan.',
    path: '/seo-strategy',
    noindex: true,
  });

  return (
    <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'SEO & Migration Strategy' }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
            Technical SEO &amp; Organic Growth Deliverable
          </p>
          <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
            Thane Competitor Audit, Keyword Intent &amp; Domain Migration
          </h1>
          <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
            This documentation route is marked <code className="text-[#B58B46]">noindex</code> and consolidates our organic market research across 10 Thane competitors, honest keyword classification (without invented volume metrics), and the 301 consolidation blueprint from <code className="text-[#B58B46]">.in</code> and <code className="text-[#B58B46]">.co.in</code> onto <code className="text-[#B58B46]">royaloakspathane.com</code>.
          </p>
        </div>

        {/* 1. Competitor Research Matrix */}
        <section className="space-y-5">
          <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            1. Thane Organic Competitor Analysis (10 Competitors)
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {COMPETITOR_RESEARCH.map((comp) => (
              <div
                key={comp.name}
                className="border border-[#17120E]/12 bg-[#FAF8F4] p-6 dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    {comp.name}
                  </h3>
                  <span className="text-xs text-[#B58B46]">{comp.domain}</span>
                </div>
                <p className="mt-1 text-xs text-[#17120E]/65 dark:text-[#F7F3EC]/65">
                  Primary Area: {comp.primaryArea}
                </p>
                <p className="mt-3 text-xs text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  <strong>Observed Services:</strong> {comp.observedServices.join(', ')}
                </p>
                <div className="mt-3 space-y-1 text-xs text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                  <p className="font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                    Content Gaps Identified:
                  </p>
                  <ul className="space-y-1">
                    {comp.contentGaps.map((gap) => (
                      <li key={gap}>• {gap}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Keyword Mapping */}
        <section className="space-y-5">
          <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            2. Keyword Classification &amp; URL Mapping
          </h2>
          <div className="overflow-x-auto border border-[#17120E]/15 dark:border-[#F7F3EC]/15">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="bg-[#17120E] text-[#F7F3EC]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Keyword</th>
                  <th className="px-4 py-3 font-semibold">Classification</th>
                  <th className="px-4 py-3 font-semibold">Search Intent</th>
                  <th className="px-4 py-3 font-semibold">Target Route</th>
                  <th className="px-4 py-3 font-semibold">Volume / KD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#17120E]/10 bg-[#FAF8F4] dark:divide-[#F7F3EC]/10 dark:bg-[#1E1813]">
                {KEYWORD_MAP.map((row) => (
                  <tr key={row.keyword}>
                    <td className="px-4 py-3 font-medium text-[#17120E] dark:text-[#F7F3EC]">
                      {row.keyword}
                    </td>
                    <td className="px-4 py-3 text-[#B58B46]">{row.classification}</td>
                    <td className="px-4 py-3 text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                      {row.searchIntent}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                      {row.targetRoute}
                    </td>
                    <td className="px-4 py-3 text-[#17120E]/65 dark:text-[#F7F3EC]/65">
                      {row.monthlySearchVolume}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Domain Migration 301 Map */}
        <section className="space-y-5">
          <h2 className="font-display text-3xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
            3. Legacy Domain Consolidation (.in &amp; .co.in → .com)
          </h2>
          <div className="overflow-x-auto border border-[#17120E]/15 dark:border-[#F7F3EC]/15">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="bg-[#17120E] text-[#F7F3EC]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Legacy Origin</th>
                  <th className="px-4 py-3 font-semibold">Legacy Path</th>
                  <th className="px-4 py-3 font-semibold">301 Destination</th>
                  <th className="px-4 py-3 font-semibold">Migration Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#17120E]/10 bg-[#FAF8F4] dark:divide-[#F7F3EC]/10 dark:bg-[#1E1813]">
                {DOMAIN_MIGRATION_MAP.map((item) => (
                  <tr key={item.legacyPath}>
                    <td className="px-4 py-3 text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                      {item.legacySource}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-[#B58B46]">
                      {item.legacyPath}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-[#17120E] dark:text-[#F7F3EC]">
                      {item.targetUrl}
                    </td>
                    <td className="px-4 py-3 text-[#17120E]/80 dark:text-[#F7F3EC]/80">
                      {item.rationale}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
