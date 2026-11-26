import { GalleryExplorer } from '../components/gallery/GalleryLightbox';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { buildBreadcrumbSchema, JsonLd, usePageSEO } from '../lib/seo';

export function GalleryPage() {
  usePageSEO({
    title: 'Spa Ambience & Suite Gallery | Royal Oak Spa Thane',
    description:
      'Browse treatment rooms, reception lounge, Jacuzzi spaces, and relaxation areas at Royal Oak Spa Thane West.',
    path: '/gallery',
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])}
      />

      <div className="bg-[#F7F3EC] py-12 dark:bg-[#17120E] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]} />

          <div className="mb-10 max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Visual Walkthrough
            </p>
            <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
              Spa Interior &amp; Suite Ambience
            </h1>
            <p className="text-base leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              Filter by room category or select any photograph to inspect full-screen with keyboard or touch swipe navigation. Images below represent illustrative editorial suite visuals managed via our central gallery registry until on-site Pride Park photography is uploaded.
            </p>
          </div>

          <GalleryExplorer />
        </div>
      </div>
    </>
  );
}
