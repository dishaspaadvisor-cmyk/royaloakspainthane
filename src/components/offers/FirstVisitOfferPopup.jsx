import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { FIRST_VISIT_OFFER } from '../../data/offerData';
import { OfferActions } from './OfferActions';
import { OfferDetails } from './OfferDetails';
import { OfferImage } from './OfferImage';

export function FirstVisitOfferPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const timerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const markSessionSeen = useCallback(() => {
    try {
      window.sessionStorage.setItem(FIRST_VISIT_OFFER.sessionStorageKey, 'true');
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, []);

  const handleClose = useCallback(() => {
    markSessionSeen();
    setIsOpen(false);
  }, [markSessionSeen]);

  // Trigger automatically once per browser session after the configured 15-second delay
  useEffect(() => {
    if (!FIRST_VISIT_OFFER.isActive) return;

    let alreadySeen = false;
    try {
      alreadySeen =
        window.sessionStorage.getItem(FIRST_VISIT_OFFER.sessionStorageKey) === 'true';
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) return;

    timerRef.current = window.setTimeout(() => {
      let seenNow = false;
      try {
        seenNow =
          window.sessionStorage.getItem(FIRST_VISIT_OFFER.sessionStorageKey) === 'true';
      } catch {
        seenNow = false;
      }

      if (!seenNow) {
        previousFocusRef.current = document.activeElement;
        markSessionSeen();
        setIsOpen(true);
      }
    }, FIRST_VISIT_OFFER.delayMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [markSessionSeen]);

  // Escape key, body scroll lock, and focus management while open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;

      const prevEl = previousFocusRef.current;
      if (prevEl && typeof prevEl.focus === 'function') {
        prevEl.focus();
      }
    };
  }, [isOpen, handleClose]);

  if (!FIRST_VISIT_OFFER.isActive) {
    return null;
  }

  const transitionDuration = prefersReducedMotion ? 0 : 0.3;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="first-visit-offer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17120E]/75 p-3 backdrop-blur-sm sm:p-4"
        >
          <motion.div
            key="first-visit-offer-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={
              prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion ? { opacity: 0, scale: 1 } : { opacity: 0, scale: 0.95 }
            }
            transition={{ duration: transitionDuration, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[calc(100dvh-32px)] w-full max-w-[calc(100vw-24px)] flex-col overflow-x-hidden overflow-y-auto rounded-[28px] border border-[#17120E]/15 bg-[#F7F3EC] text-[#17120E] shadow-2xl md:h-[510px] md:max-w-[760px] md:flex-row md:overflow-hidden dark:border-[#F7F3EC]/15 dark:bg-[#1E1813] dark:text-[#F7F3EC]"
          >
            {/* Top-Right Circular Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close first visit offer popup"
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F3EC]/30 bg-[#17120E]/75 text-[#F7F3EC] transition-all duration-200 hover:scale-105 hover:border-[#B58B46] hover:bg-[#B58B46] hover:text-[#17120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B46] md:border-[#17120E]/15 md:bg-[#FAF8F4] md:text-[#17120E] dark:md:border-[#F7F3EC]/20 dark:md:bg-[#17120E] dark:md:text-[#F7F3EC]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <OfferImage
              src={FIRST_VISIT_OFFER.image}
              alt={FIRST_VISIT_OFFER.imageAlt}
            />

            <div className="flex flex-1 flex-col justify-between px-6 py-6 sm:px-8 sm:py-7 md:w-[52%] md:px-9 md:py-8">
              <OfferDetails offer={FIRST_VISIT_OFFER} titleId={titleId} />
              <OfferActions offer={FIRST_VISIT_OFFER} onClose={handleClose} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
