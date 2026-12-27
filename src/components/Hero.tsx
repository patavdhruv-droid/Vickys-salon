import { useState } from 'react';
import { ArrowRight, BadgeCheck, Star } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import heroSalonImg from '../assets/images/hero-salon.png';
import { usePrefersReducedMotion } from '../hooks/useScrollEffects';
import { useStudioClock } from '../hooks/useStudioClock';
import { MagneticAnchor } from './MagneticAnchor';

export function Hero() {
  const studioStatus = useStudioClock();
  const reducedMotion = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="hero" className="relative overflow-hidden border-b border-outline-variant">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 md:px-8 md:py-16 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column (Desktop 7 cols; vertical flow on Mobile) */}
          <div className="flex flex-col gap-4 lg:col-span-7 lg:pr-8">
            {/* Shiny Reflective Brand Lockup */}
            <div className="animate-editorial-enter font-headline text-[28px] font-medium uppercase leading-none tracking-wider shiny-gold-type sm:text-[36px] md:text-[48px]">
              <span className="inline md:block">{SALON_INFO.heroLockup[0]} </span>
              <span className="inline md:block">{SALON_INFO.heroLockup[1]}</span>
            </div>

            {/* Spinning Star & Bhusawal Kicker */}
            <div
              className="animate-editorial-enter flex items-center gap-2 pt-1"
              style={{ animationDelay: '70ms' }}
            >
              <svg
                className="h-3.5 w-3.5 shrink-0 animate-spin-slow text-primary md:h-4 md:w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
              </svg>
              <p className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant">
                <span className="md:hidden">{SALON_INFO.locationShort}</span>
                <span className="hidden md:inline">{SALON_INFO.locationLabel}</span>
              </p>
            </div>

            {/* Display Hero Headline */}
            <h1
              className="animate-editorial-enter font-headline text-[44px] font-medium leading-[48px] tracking-[-0.8px] text-on-surface sm:text-[64px] sm:leading-[68px] lg:text-[84px] lg:leading-[88px] lg:tracking-[-1.6px]"
              style={{ textWrap: 'balance', animationDelay: '130ms' }}
            >
              Sculpted Craft,
              <br />
              <span className="font-normal italic">Quietly Refined Style.</span>
            </h1>

            {/* Mobile Portrait Card (Matches mobile Stitch vertical placement) */}
            <div className="relative mt-1 lg:hidden">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-md border border-outline-variant bg-surface-container-low">
                <img
                  src={heroSalonImg}
                  alt="Vicky Bhai styling an Indian client's hair in an upscale alabaster and dark fluted-wood salon"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  draggable={false}
                  className="block h-full w-full object-cover object-center"
                />
              </div>

              <div className="animate-float-slow absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface/90 px-3 py-1.5 backdrop-blur-md">
                <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="font-body text-[11px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface tabular-nums">
                  {SALON_INFO.rating} ★ Bhusawal
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-full border border-outline-variant bg-surface/92 px-3 py-2 backdrop-blur-md">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    {studioStatus.isOpen && (
                      <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-primary" />
                    )}
                    <span
                      className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                        studioStatus.isOpen ? 'bg-primary' : 'bg-outline'
                      }`}
                    />
                  </span>
                  <span className="truncate font-body text-[11px] font-semibold uppercase leading-[16px] tracking-[1.2px] text-on-surface">
                    {studioStatus.label}
                  </span>
                </div>
                <span className="shrink-0 font-body text-[11px] font-medium text-on-surface-variant tabular-nums">
                  {studioStatus.istTime}
                </span>
              </div>
            </div>

            {/* Editorial Copy */}
            <p
              className="animate-editorial-enter max-w-xl pt-1 font-body text-[15px] font-normal leading-[24px] tracking-[0.1px] text-on-surface-variant md:pt-0 md:text-[16px] md:leading-[26px]"
              style={{ animationDelay: '190ms' }}
            >
              Unhurried precision haircuts, dimensional color, and restorative grooming rituals
              tailored to your natural form—led by Vicky Bhai.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="animate-editorial-enter flex flex-col gap-2.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              style={{ animationDelay: '240ms' }}
            >
              <MagneticAnchor
                href="#book"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-8 py-3.5 text-[14px] font-medium leading-[20px] tracking-[0.4px] text-on-primary hover:bg-surface-container-high sm:w-auto sm:py-4"
              >
                <span>Book Appointment</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </MagneticAnchor>
              <a
                href="#services"
                className="inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-full border border-outline bg-surface px-8 py-3.5 text-[14px] font-medium leading-[20px] tracking-[0.4px] text-on-surface transition-all duration-150 hover:-translate-y-0.5 hover:border-secondary sm:w-auto sm:py-4"
              >
                View Service Menu
              </a>
            </div>

            {/* Quiet Hairline Proof Row */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-4 sm:justify-start sm:gap-6 sm:pt-6">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                <span className="font-body text-[14px] font-medium leading-[20px] tracking-[0.2px] text-on-surface tabular-nums">
                  {SALON_INFO.rating}
                </span>
                <span className="font-body text-[14px] leading-[22px] text-on-surface-variant md:hidden">
                  {SALON_INFO.reviewCountCompact}
                </span>
                <span className="hidden font-body text-[14px] leading-[22px] text-on-surface-variant md:inline">
                  ({SALON_INFO.reviewCount})
                </span>
              </div>
              <span className="hidden text-outline-variant sm:inline" aria-hidden="true">
                |
              </span>
              <span className="font-body text-[14px] leading-[22px] text-on-surface-variant tabular-nums">
                <span className="md:hidden">{SALON_INFO.hoursCompact}</span>
                <span className="hidden md:inline">{SALON_INFO.hoursShort}</span>
              </span>
            </div>
          </div>

          {/* Right Editorial Visual (Desktop 5 cols with subtle mouse-driven depth) */}
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            className="relative hidden lg:col-span-5 lg:block"
          >
            <div className="aspect-[4/5] w-full overflow-hidden rounded-md border border-outline-variant bg-surface-container-low">
              <img
                src={heroSalonImg}
                alt="Vicky Bhai styling an Indian client's hair in an upscale alabaster and dark fluted-wood salon"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                draggable={false}
                className="block h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-105"
              />
            </div>

            {/* Floating Live Studio Clock Pill (Bottom-Left) */}
            <div
              style={{
                transform: `translate3d(${tilt.x * 0.6}px, ${tilt.y * 0.6}px, 0)`,
              }}
              className="animate-float-slow absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full border border-outline-variant bg-surface/92 px-4 py-2 backdrop-blur-md transition-transform duration-200 ease-out"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                {studioStatus.isOpen && (
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-primary" />
                )}
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                    studioStatus.isOpen ? 'bg-primary' : 'bg-outline'
                  }`}
                />
              </span>
              <span className="whitespace-nowrap font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.2px] text-on-surface">
                {studioStatus.label}
              </span>
              <span
                aria-hidden="true"
                className="text-outline-variant"
              >
                ·
              </span>
              <span className="whitespace-nowrap font-body text-[12px] font-medium text-on-surface-variant tabular-nums">
                {studioStatus.istTime} IST
              </span>
            </div>

            {/* Floating Google Rating Badge (Top-Right) */}
            <div
              style={{
                transform: `translate3d(${-tilt.x * 0.5}px, ${-tilt.y * 0.5}px, 0)`,
              }}
              className="animate-float-delayed absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface/92 px-4 py-2 backdrop-blur-md transition-transform duration-200 ease-out"
            >
              <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="whitespace-nowrap font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface tabular-nums">
                {SALON_INFO.rating} ★ Bhusawal
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
