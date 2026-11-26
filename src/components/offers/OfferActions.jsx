import { MessageCircle, Phone } from 'lucide-react';

export function OfferActions({ offer }) {
  return (
    <div className="mt-5 space-y-3">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <a
          href={offer.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#17120E] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F7F3EC] transition-colors hover:bg-[#17120E]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46] dark:border dark:border-[#F7F3EC]/25 dark:bg-[#17120E] dark:hover:border-[#B58B46]"
        >
          <Phone className="h-3.5 w-3.5 text-[#B58B46]" aria-hidden="true" />
          <span>{offer.callLabel}</span>
        </a>

        <a
          href={offer.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#B58B46] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#17120E] transition-colors hover:bg-[#B58B46]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{offer.whatsappLabel}</span>
        </a>
      </div>

      <p className="text-[11px] leading-relaxed text-[#17120E]/55 dark:text-[#F7F3EC]/55">
        {offer.disclaimer}
      </p>
    </div>
  );
}
