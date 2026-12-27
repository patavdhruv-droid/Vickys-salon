import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { useActiveSection } from '../hooks/useScrollEffects';
import { MagneticAnchor } from './MagneticAnchor';

const DESKTOP_LINKS = [
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#stylists', id: 'stylists', label: 'Stylists' },
  { href: '#gallery', id: 'gallery', label: 'Gallery' },
  { href: '#reviews', id: 'reviews', label: 'Reviews' },
];

const MOBILE_LINKS = [
  { href: '#services', label: 'Services & Pricing' },
  { href: '#stylists', label: 'Master Stylist' },
  { href: '#gallery', label: 'Client Lookbook' },
  { href: '#reviews', label: 'Client Reviews' },
  { href: '#book', label: 'Request a Booking' },
];

const TRACKED_SECTIONS = [
  'services',
  'packages',
  'stylists',
  'gallery',
  'reviews',
  'location',
  'book',
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(TRACKED_SECTIONS);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Direct DOM transform update inside rAF — zero React re-renders while scrolling
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const bar = progressBarRef.current;
      if (bar) {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        bar.style.transform = `scaleX(${pct})`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:gap-8 md:px-8 md:py-4">
        {/* Minimalist Serif Brand Wordmark */}
        <a
          href="#hero"
          aria-label="Vicky's Professional Salon Home"
          className="flex shrink-0 flex-col leading-none transition-opacity duration-150 hover:opacity-80"
        >
          <span className="whitespace-nowrap font-headline text-[22px] font-semibold leading-[26px] tracking-wide text-on-surface">
            {SALON_INFO.brandShort}
          </span>
          <span className="whitespace-nowrap font-body text-[11px] font-semibold uppercase leading-[14px] tracking-[1.4px] text-on-surface-variant">
            {SALON_INFO.brandSub}
          </span>
        </a>

        {/* 4 Clean Center Links with Scroll-Spy Active Underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {DESKTOP_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative shrink-0 whitespace-nowrap text-[14px] font-medium leading-[20px] tracking-[0.4px] transition-colors duration-150 ${
                  isActive
                    ? 'text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-px origin-left bg-primary transition-transform duration-200 ease-out ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Primary Action (Desktop) */}
        <MagneticAnchor
          href="#book"
          className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-primary px-6 py-2.5 text-[14px] font-medium leading-[20px] tracking-[0.4px] text-on-primary hover:bg-surface-container-high md:inline-flex"
        >
          Book Appointment
        </MagneticAnchor>

        {/* Mobile Actions: Compact Book + Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <a
            href="#book"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-primary px-4 py-2 text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-primary"
          >
            Book
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-150 hover:border-outline"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Drawer Menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="animate-editorial-enter border-t border-outline-variant bg-surface px-4 py-4 md:hidden"
        >
          <div className="flex flex-col">
            {MOBILE_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[48px] items-center font-headline text-[22px] font-semibold leading-[28px] text-on-surface transition-colors hover:text-primary ${
                  idx < MOBILE_LINKS.length - 1 ? 'border-b border-outline-variant' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}

      {/* Zero-rerender Champagne Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] overflow-hidden"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full w-full origin-left bg-gradient-to-r from-champagne/60 via-primary to-champagne"
        />
      </div>
    </header>
  );
}
