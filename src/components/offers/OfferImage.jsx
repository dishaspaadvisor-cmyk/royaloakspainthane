export function OfferImage({ src, alt }) {
  return (
    <div className="relative h-[195px] w-full shrink-0 overflow-hidden rounded-t-[28px] bg-[#17120E] md:h-full md:w-[48%] md:rounded-l-[28px] md:rounded-tr-none">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17120E]/30 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#17120E]/10"
        aria-hidden="true"
      />
    </div>
  );
}
