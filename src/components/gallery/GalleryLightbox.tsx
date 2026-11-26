import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryItem } from '../../data/gallery';
import { SpaImage } from '../ui/SpaImage';

export function GalleryExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems: GalleryItem[] =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  }, [filteredItems.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, goPrev, goNext]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  return (
    <div className="space-y-8">
      {/* Interactive Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Gallery category filter"
        className="flex flex-wrap items-center gap-2 border-b border-[#17120E]/12 pb-4 dark:border-[#F7F3EC]/12"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              className={`whitespace-nowrap shrink-0 px-4 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B58B46] ${
                active
                  ? 'bg-[#B58B46] text-[#17120E]'
                  : 'border border-[#17120E]/15 text-[#17120E]/80 hover:border-[#B58B46] dark:border-[#F7F3EC]/15 dark:text-[#F7F3EC]/80'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <figure
            key={item.id}
            className="group border border-[#17120E]/12 bg-[#FAF8F4] dark:border-[#F7F3EC]/12 dark:bg-[#1E1813]"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#B58B46]"
            >
              <SpaImage
                src={item.image}
                alt={item.alt}
                aspectClass="aspect-[4/3]"
                className="group-hover:scale-[1.02] transition-transform duration-500"
              />
            </button>
            <figcaption className="space-y-2 p-5">
              <p className="text-xs text-[#B58B46]">{item.category}</p>
              <h3 className="font-display text-xl font-semibold text-[#17120E] dark:text-[#F7F3EC]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#17120E]/75 dark:text-[#F7F3EC]/75">
                {item.caption}
              </p>
              <p className="pt-1 text-[11px] text-[#17120E]/55 dark:text-[#F7F3EC]/55">
                {item.assetNote}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Dialog with Keyboard & Mobile Touch Swipe */}
      <Dialog.Root
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#17120E]/90 backdrop-blur-sm" />
          <Dialog.Content
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (delta > 45) goPrev();
              if (delta < -45) goNext();
              touchStartX.current = null;
            }}
            className="fixed inset-4 z-50 m-auto flex max-h-[90vh] max-w-4xl flex-col justify-between border border-[#F7F3EC]/15 bg-[#17120E] p-4 text-[#F7F3EC] sm:p-6"
          >
            {activeItem && (
              <>
                <div className="flex items-center justify-between gap-4 border-b border-[#F7F3EC]/12 pb-3">
                  <div>
                    <Dialog.Title className="font-display text-xl font-semibold text-[#F7F3EC]">
                      {activeItem.title}
                    </Dialog.Title>
                    <p className="text-xs text-[#B58B46]">{activeItem.category}</p>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close lightbox"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F3EC]/20 text-[#F7F3EC] hover:border-[#B58B46]"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="my-4 flex-1 overflow-hidden">
                  <SpaImage
                    src={activeItem.image}
                    alt={activeItem.alt}
                    aspectClass="aspect-[16/9]"
                    priority
                    className="max-h-[60vh] w-full"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 border-t border-[#F7F3EC]/12 pt-3 sm:flex-row sm:items-center">
                  <div className="space-y-0.5">
                    <p className="text-sm text-[#F7F3EC]/85">{activeItem.caption}</p>
                    <p className="text-xs text-[#F7F3EC]/55">{activeItem.assetNote}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous image"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F3EC]/20 hover:border-[#B58B46]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <span className="px-2 text-xs tabular-nums text-[#F7F3EC]/75">
                      {(activeIndex ?? 0) + 1} / {filteredItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next image"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F3EC]/20 hover:border-[#B58B46]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
