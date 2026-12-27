import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CLIENT_REVIEWS, SALON_INFO } from '../data/salonData';
import { usePrefersReducedMotion } from '../hooks/useScrollEffects';
import { Reveal } from './Reveal';

export function ReviewsSection() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const axis = useRef<'x' | 'y' | null>(null);

  const total = CLIENT_REVIEWS.length;

  useEffect(() => {
    if (paused || isDragging || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, isDragging, reducedMotion, total]);

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
    axis.current = null;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (startX.current === null || startY.current === null) return;
    const dx = e.touches[0].clientX - startX.current;
    const dy = e.touches[0].clientY - startY.current;
    if (!axis.current) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        axis.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      } else return;
    }
    if (axis.current === 'y') return;
    if (!isDragging) setIsDragging(true);
    const edge = (activeIdx === 0 && dx > 0) || (activeIdx === total - 1 && dx < 0);
    setDragOffsetPx(edge ? dx * 0.35 : dx);
  };

  const onTouchEnd = () => {
    if (axis.current === 'x' && Math.abs(dragOffsetPx) > 48) {
      if (dragOffsetPx < 0) goNext();
      else goPrev();
    }
    startX.current = null;
    startY.current = null;
    axis.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  return (
    <section
      id="reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-outline-variant bg-surface py-14 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant">
              Client Voices
            </p>
            <h2
              className="font-headline text-[30px] font-medium leading-[36px] tracking-[-0.4px] text-on-surface md:text-[48px] md:leading-[54px] md:tracking-[-0.8px]"
              style={{ textWrap: 'balance' }}
            >
              Trusted Across Bhusawal
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous client review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface text-on-surface transition-colors duration-150 hover:border-secondary hover:bg-secondary hover:text-on-secondary"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next client review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface text-on-surface transition-colors duration-150 hover:border-secondary hover:bg-secondary hover:text-on-secondary"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
          className="overflow-hidden overscroll-x-contain border-y border-outline-variant py-8 touch-pan-y md:py-12"
        >
          <div
            style={{
              transform: `translate3d(calc(-${activeIdx * 100}% + ${dragOffsetPx}px), 0, 0)`,
              transition:
                isDragging || reducedMotion
                  ? 'none'
                  : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="flex will-change-transform"
          >
            {CLIENT_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="flex w-full shrink-0 flex-col gap-6 pr-2"
              >
                {/* Rating Stars */}
                <div
                  className="flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 font-body text-[12px] font-medium text-on-surface-variant tabular-nums">
                    {SALON_INFO.rating} avg across {SALON_INFO.reviewCount}
                  </span>
                </div>

                {/* Editorial Serif Quote */}
                <blockquote className="font-headline text-[24px] font-normal italic leading-[34px] text-on-surface sm:text-[32px] sm:leading-[42px] md:text-[36px] md:leading-[46px]">
                  “{review.quote}”
                </blockquote>

                {/* Attribution */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 pt-2">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-[14px]">
                    <span className="font-body font-semibold text-on-surface">
                      {review.name}
                    </span>
                    <span aria-hidden="true" className="text-outline">
                      ·
                    </span>
                    <span className="font-body text-on-surface-variant">
                      {review.service}
                    </span>
                  </div>
                  <span className="font-body text-[12px] text-on-surface-variant">
                    {review.dateLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hairline Progress Indicators */}
        <div
          className="mt-6 grid grid-cols-4 gap-2 sm:gap-3"
          role="tablist"
          aria-label="Choose client review"
        >
          {CLIENT_REVIEWS.map((review, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View review by ${review.name}`}
                onClick={() => setActiveIdx(idx)}
                className="group flex flex-col gap-2 py-1 text-left"
              >
                <span
                  className={`block h-[2px] w-full transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary'
                      : 'bg-outline-variant group-hover:bg-outline'
                  }`}
                />
                <span
                  className={`hidden truncate font-body text-[12px] transition-colors sm:block ${
                    isActive
                      ? 'font-medium text-on-surface'
                      : 'text-on-surface-variant group-hover:text-on-surface'
                  }`}
                >
                  {review.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
