import { Link } from 'react-router-dom';
import { usePageSEO } from '../lib/seo';

export function NotFoundPage() {
  usePageSEO({
    title: 'Page Not Found | Royal Oak Spa Thane',
    description: 'The requested page could not be found on Royal Oak Spa Thane.',
    path: '/404',
    noindex: true,
  });

  return (
    <div className="bg-[#F7F3EC] py-24 dark:bg-[#17120E]">
      <div className="mx-auto max-w-2xl space-y-5 px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46] tabular-nums">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#17120E] sm:text-5xl dark:text-[#F7F3EC]">
          This Sanctuary Page Has Moved
        </h1>
        <p className="text-sm leading-relaxed text-[#17120E]/80 dark:text-[#F7F3EC]/80">
          Explore our 24 massage and spa treatments, Thane West branch directions, or book an appointment directly.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/" className="bg-[#B58B46] px-5 py-2.5 text-sm font-semibold text-[#17120E]">
            Return Home
          </Link>
          <Link
            to="/services"
            className="border border-[#17120E]/20 px-5 py-2.5 text-sm font-medium text-[#17120E] dark:border-[#F7F3EC]/25 dark:text-[#F7F3EC]"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
}
