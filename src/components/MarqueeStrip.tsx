import { MARQUEE_ITEMS } from '../data/salonData';

export function MarqueeStrip() {
  return (
    <div
      aria-hidden="true"
      className="select-none overflow-hidden border-b border-outline-variant bg-surface-container-low py-3 md:py-3.5"
    >
      <div className="animate-marquee items-center gap-6 md:gap-8 text-on-surface-variant">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-6 md:gap-8 pr-6 md:pr-8">
            {MARQUEE_ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex shrink-0 items-center gap-6 md:gap-8">
                <span className="whitespace-nowrap font-body text-[12px] font-semibold uppercase leading-[16px] tracking-widest">
                  {item}
                </span>
                <span className="text-primary">♦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
