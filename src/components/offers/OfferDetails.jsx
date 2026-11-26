export function OfferDetails({ offer, titleId }) {
  return (
    <div className="space-y-4">
      <p className="inline-block border border-[#B58B46]/50 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#B58B46] uppercase">
        {offer.badge}
      </p>

      <div id={titleId} className="space-y-0.5">
        <p className="font-display text-2xl font-medium leading-tight text-[#17120E]/85 sm:text-[1.7rem] dark:text-[#F7F3EC]/85">
          {offer.headingLine1}
        </p>
        <p className="font-display text-3xl font-semibold leading-none tracking-tight text-[#17120E] sm:text-[2.35rem] dark:text-[#F7F3EC]">
          {offer.discountHighlight}
        </p>
      </div>

      {/* Special Price Offer Card */}
      <div className="border border-[#B58B46]/35 bg-[#FAF8F4] px-4 py-3 dark:border-[#B58B46]/30 dark:bg-[#17120E]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold tracking-[0.16em] text-[#B58B46] uppercase">
            {offer.offerCardLabel}
          </span>
          <span className="text-[10px] font-medium tracking-[0.14em] text-[#17120E]/60 uppercase dark:text-[#F7F3EC]/60">
            {offer.startingFromLabel}
          </span>
        </div>

        <div className="mt-1.5 flex items-baseline gap-3">
          <span className="font-display text-3xl font-semibold tabular-nums leading-none text-[#B58B46]">
            {offer.promotionalPrice}
          </span>
          <span className="text-sm tabular-nums text-[#17120E]/45 line-through dark:text-[#F7F3EC]/45">
            {offer.originalPrice}
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="text-sm leading-relaxed text-[#17120E]/85 dark:text-[#F7F3EC]/85">
          {offer.description}
        </p>
        <p className="text-xs leading-relaxed text-[#17120E]/70 dark:text-[#F7F3EC]/70">
          {offer.supportingText}
        </p>
      </div>
    </div>
  );
}
