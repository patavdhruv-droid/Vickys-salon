import { useEffect, useRef } from 'react';
import { STUDIO_PILLARS } from '../data/salonData';
import stylistVickyImg from '../assets/images/stylist-vicky.png';
import { useCountUp, useInView, usePrefersReducedMotion } from '../hooks/useScrollEffects';
import { Reveal } from './Reveal';

function AnimatedStudioMetrics() {
  const { ref, inView } = useInView(0.2);
  const ratingVal = useCountUp(4.7, inView, 900, 1);
  const reviewsVal = useCountUp(436, inView, 1100, 0);
  const servicesVal = useCountUp(16, inView, 800, 0);

  const stats = [
    { value: `${ratingVal} ★`, label: 'Google Rating' },
    { value: `${reviewsVal}+`, label: 'Client Reviews' },
    { value: servicesVal, label: 'Atelier Services' },
    { value: 'Tue–Sun', label: '9:30 AM – 10 PM' },
  ];

  return (
    <div
      ref={ref}
      className="mt-10 grid grid-cols-2 gap-6 border-t border-outline-variant pt-8 sm:grid-cols-4 md:mt-14 md:pt-10"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1">
          <span className="font-headline text-[30px] font-medium leading-[34px] text-on-surface tabular-nums md:text-[38px] md:leading-[42px]">
            {stat.value}
          </span>
          <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.2px] text-on-surface-variant">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function StudioAbout() {
  const reducedMotion = usePrefersReducedMotion();
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgWrapRef = useRef<HTMLDivElement | null>(null);

  // Smooth rAF DOM-only parallax drift on the portrait (zero React re-renders on scroll)
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const update = () => {
      const frame = frameRef.current;
      const wrap = imgWrapRef.current;
      if (frame && wrap) {
        const rect = frame.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (rect.bottom > 0 && rect.top < vh) {
          const progress = (vh / 2 - (rect.top + rect.height / 2)) / vh;
          const offset = Math.max(-18, Math.min(18, progress * 26));
          wrap.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
        }
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section
      id="about"
      className="border-b border-outline-variant bg-surface-container-low py-14 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div
          id="stylists"
          className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left: Studio Portrait with Subtle Scroll Parallax */}
          <Reveal className="lg:col-span-5">
            <div
              ref={frameRef}
              className="aspect-[4/5] w-full overflow-hidden rounded-md border border-outline-variant bg-surface lg:aspect-[3/4]"
            >
              <div
                ref={imgWrapRef}
                className="h-full w-full"
                style={{ transform: 'translate3d(0, 0, 0) scale(1.06)' }}
              >
                <img
                  src={stylistVickyImg}
                  alt="Vicky Bhai providing a personalized hair styling session"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="block h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Copy & Hairline-Divided Studio Pillars */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Reveal delayMs={80}>
              <p className="mb-1 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant">
                The Studio &amp; Master Stylist
              </p>
              <h2
                className="font-headline text-[30px] font-medium leading-[36px] tracking-[-0.4px] text-on-surface md:text-[48px] md:leading-[54px] md:tracking-[-0.8px]"
                style={{ textWrap: 'balance' }}
              >
                Precision Craft by Vicky Bhai
              </h2>
              <p className="mt-3 max-w-xl font-body text-[15px] font-normal leading-[24px] tracking-[0.1px] text-on-surface-variant md:text-[16px] md:leading-[26px]">
                Unhurried, one-on-one grooming and hair architecture in Bhusawal—built on
                personal attention, honest advice, and transparent pricing.
              </p>
            </Reveal>

            <div className="flex flex-col border-b border-outline-variant">
              {STUDIO_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.index} delayMs={120 + idx * 70}>
                  <div className="group flex flex-col gap-1 border-t border-outline-variant py-4 transition-colors duration-200 hover:border-primary sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="w-40 shrink-0 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant transition-colors duration-150 group-hover:text-on-surface">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="font-headline text-[22px] font-semibold leading-[28px] text-on-surface">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 font-body text-[14px] font-normal leading-[22px] tracking-[0.1px] text-on-surface-variant">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Hairline Count-Up Proof Metrics */}
        <AnimatedStudioMetrics />
      </div>
    </section>
  );
}
