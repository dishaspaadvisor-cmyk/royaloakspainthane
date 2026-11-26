import { MapPin, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';

export function ContactMap() {
  return (
    <section className="border-t border-[#17120E]/10 bg-[#FAF8F4] py-14 dark:border-[#F7F3EC]/10 dark:bg-[#1E1813] lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B58B46]">
              Location Map
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#17120E] sm:text-4xl dark:text-[#F7F3EC]">
              Find Royal Oak Spa Thane on Google Maps
            </h2>
            <p className="flex items-start gap-2 text-sm text-[#17120E]/80 dark:text-[#F7F3EC]/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58B46]" aria-hidden="true" />
              <span>{BUSINESS_INFO.primaryAddress.formatted}</span>
            </p>
          </div>

          <a
            href={BUSINESS_INFO.maps.googleMapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 bg-[#B58B46] px-5 py-3 text-sm font-semibold text-[#17120E] transition-colors hover:bg-[#B58B46]/90 sm:w-auto"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
        </div>

        <div className="overflow-hidden border border-[#17120E]/15 bg-[#F7F3EC] dark:border-[#F7F3EC]/15 dark:bg-[#17120E]">
          <iframe
            title="Verified Google Maps location for Royal Oak Spa Thane at Pride Park Commercial Complex"
            src={BUSINESS_INFO.maps.embedQuery}
            loading="lazy"
            allowFullScreen
            className="h-80 w-full border-0 sm:h-96 lg:h-[430px]"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}
