import { useState } from 'react';

interface SpaImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export function SpaImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
  width = 1200,
  height = 900,
}: SpaImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#17120E]/5 dark:bg-[#F7F3EC]/5 ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#17120E] p-6 text-center text-[#F7F3EC]">
          <span className="font-display text-lg tracking-wide text-[#B58B46]">
            Royal Oak Spa Thane
          </span>
          <span className="mt-1 max-w-xs text-xs text-[#F7F3EC]/75">{alt}</span>
        </div>
      )}
    </div>
  );
}
