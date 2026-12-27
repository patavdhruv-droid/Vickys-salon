import { useEffect, useState } from 'react';
import { ArrowUp, Flower2, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export function FloatingQuickBook() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 700);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop Floating Back-to-Top + Quick-Book Stack */}
      <div className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 md:flex">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="animate-editorial-enter flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface/92 text-on-surface backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-secondary"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <a
          href="#book"
          aria-label="Quick book on WhatsApp"
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-primary/40 bg-secondary px-6 py-3 text-on-secondary transition-transform duration-150 hover:-translate-y-0.5"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-primary" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <span className="font-body text-[14px] font-medium leading-[20px] tracking-[0.4px]">
            Book Slot
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Dock */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-outline-variant bg-surface/95 px-4 py-2 backdrop-blur-md md:hidden">
        <a
          href={SALON_INFO.phoneHref}
          aria-label="Call Vicky's Salon"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-outline bg-surface-container-low text-on-surface"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="#services"
          aria-label="Jump to service menu"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-outline bg-surface-container-low text-on-surface"
        >
          <Flower2 className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="#book"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-primary/40 bg-secondary px-4 py-2.5 text-on-secondary"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-primary" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="font-body text-[14px] font-medium leading-[20px] tracking-[0.2px]">
            Book Slot on WhatsApp
          </span>
        </a>
      </div>
    </>
  );
}
