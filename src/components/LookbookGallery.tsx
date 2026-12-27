import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { LOOKBOOK_ITEMS, type LookbookItem } from '../data/salonData';
import { usePrefersReducedMotion } from '../hooks/useScrollEffects';
import { Reveal } from './Reveal';

interface LookbookGalleryProps {
  onRequestLook: (item: LookbookItem) => void;
}

type LookbookFilter = 'All' | 'Men' | 'Color' | 'Grooming';

const FILTERS: readonly LookbookFilter[] = ['All', 'Men', 'Color', 'Grooming'];
const AUTO_ADVANCE_MS = 5200;

function matchesFilter(item: LookbookItem, filter: LookbookFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'Grooming') return item.tag === 'Grooming' || item.tag === 'Bhusawal';
  return item.tag === filter;
}

export function LookbookGallery({ onRequestLook }: LookbookGalleryProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [activeFilter, setActiveFilter] = useState<LookbookFilter>('All');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Live drag tracking for buttery finger/pointer swiping
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);
  const pointerStartTime = useRef<number>(0);
  const dragLockedAxis = useRef<'x' | 'y' | null>(null);
  const didSwipe = useRef(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = useMemo(
    () => LOOKBOOK_ITEMS.filter((item) => matchesFilter(item, activeFilter)),
    [activeFilter]
  );

  const total = visibleItems.length;
  const safeIdx = Math.min(currentIdx, Math.max(0, total - 1));
  const activeItem = visibleItems[safeIdx] ?? LOOKBOOK_ITEMS[0];
  const counterLabel = `0${safeIdx + 1} / 0${total}`;
  const isAdvancing =
    autoPlay && !isHovered && !lightboxOpen && !isDragging && !reducedMotion && total > 1;

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return;
      setCurrentIdx((index + total) % total);
    },
    [total]
  );

  const handleFilterChange = (filter: LookbookFilter) => {
    setActiveFilter(filter);
    setCurrentIdx(0);
    setDragOffsetPx(0);
  };

  // Smooth auto-advance paused on hover, drag, lightbox, or reduced motion
  useEffect(() => {
    if (!isAdvancing) return;
    const timer = window.setTimeout(() => {
      setCurrentIdx((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [safeIdx, isAdvancing, total]);

  const startDrag = (clientX: number, clientY: number) => {
    pointerStartX.current = clientX;
    pointerStartY.current = clientY;
    pointerStartTime.current = performance.now();
    dragLockedAxis.current = null;
    didSwipe.current = false;
  };

  const moveDrag = (clientX: number, clientY: number) => {
    if (pointerStartX.current === null || pointerStartY.current === null) return;
    const dx = clientX - pointerStartX.current;
    const dy = clientY - pointerStartY.current;

    if (!dragLockedAxis.current) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        dragLockedAxis.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      } else {
        return;
      }
    }

    if (dragLockedAxis.current === 'y') return;

    if (!isDragging) setIsDragging(true);
    if (Math.abs(dx) > 8) didSwipe.current = true;

    const atStart = safeIdx === 0 && dx > 0;
    const atEnd = safeIdx === total - 1 && dx < 0;
    setDragOffsetPx(atStart || atEnd ? dx * 0.35 : dx);
  };

  const endDrag = () => {
    if (pointerStartX.current === null) return;
    const dx = dragOffsetPx;
    const elapsed = Math.max(1, performance.now() - pointerStartTime.current);
    const velocity = Math.abs(dx) / elapsed;
    const width = viewportRef.current?.offsetWidth ?? 360;
    const distanceThreshold = Math.min(90, width * 0.18);

    if (
      dragLockedAxis.current === 'x' &&
      total > 1 &&
      (Math.abs(dx) > distanceThreshold || velocity > 0.45)
    ) {
      if (dx < 0) {
        goTo(safeIdx + 1);
      } else {
        goTo(safeIdx - 1);
      }
    }

    pointerStartX.current = null;
    pointerStartY.current = null;
    dragLockedAxis.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    startDrag(t.clientX, t.clientY);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const t = e.touches[0];
    moveDrag(t.clientX, t.clientY);
  };

  const onTouchEnd = () => endDrag();

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    startDrag(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    moveDrag(e.clientX, e.clientY);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    endDrag();
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goTo(safeIdx - 1);
      if (e.key === 'ArrowRight') goTo(safeIdx + 1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, safeIdx, goTo]);

  const trackTransform = `translate3d(calc(-${safeIdx * 100}% + ${dragOffsetPx}px), 0, 0)`;

  return (
    <section
      id="gallery"
      className="border-b border-outline-variant py-14 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Header Row */}
        <Reveal className="mb-5 flex flex-col justify-between gap-4 md:mb-6 md:flex-row md:items-end md:gap-6">
          <div>
            <p className="mb-1 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant">
              Lookbook
            </p>
            <h2
              className="font-headline text-[30px] font-medium leading-[36px] tracking-[-0.4px] text-on-surface md:text-[48px] md:leading-[54px] md:tracking-[-0.8px]"
              style={{ textWrap: 'balance' }}
            >
              Client Transformations
            </h2>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-start">
            <p className="hidden max-w-sm font-body text-[14px] font-normal leading-[22px] text-on-surface-variant md:block">
              Filter by style or swipe through crisp studio transformations.
            </p>
            <div className="flex shrink-0 items-center gap-2">
              {!reducedMotion && total > 1 && (
                <button
                  type="button"
                  onClick={() => setAutoPlay((prev) => !prev)}
                  aria-label={autoPlay ? 'Pause lookbook slideshow' : 'Play lookbook slideshow'}
                  aria-pressed={!autoPlay}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-outline-variant bg-surface text-on-surface-variant transition-colors duration-150 hover:border-secondary hover:text-on-surface"
                >
                  {autoPlay ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5 translate-x-[1px]" aria-hidden="true" />
                  )}
                </button>
              )}
              <span className="shrink-0 rounded-full border border-outline-variant bg-surface-container-low px-3.5 py-1.5 font-body text-[14px] font-medium leading-[20px] tracking-[0.2px] text-on-surface tabular-nums md:px-4">
                {counterLabel}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Quick Lookbook Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter lookbook by category"
          className="mx-auto mb-6 flex max-w-5xl items-center gap-2 overflow-x-auto no-scrollbar overscroll-x-contain"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            const count = LOOKBOOK_ITEMS.filter((item) => matchesFilter(item, filter)).length;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(filter)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 font-body text-[13px] font-medium transition-colors duration-150 tabular-nums ${
                  isSelected
                    ? 'bg-secondary text-on-secondary'
                    : 'border border-outline-variant bg-surface text-on-surface-variant hover:border-outline hover:text-on-surface'
                }`}
              >
                {filter} · {count}
              </button>
            );
          })}
        </div>

        {/* Smooth Sliding Track Stage */}
        <div
          className="mx-auto max-w-5xl"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative select-none overflow-hidden rounded-md border border-outline-variant bg-surface-container-low">
            {/* Viewport */}
            <div
              ref={viewportRef}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              onTouchCancel={onTouchEnd}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
              onPointerCancel={onPointerUp}
              className="relative overflow-hidden overscroll-x-contain touch-pan-y cursor-grab active:cursor-grabbing"
            >
              <div
                style={{
                  transform: trackTransform,
                  transition:
                    isDragging || reducedMotion
                      ? 'none'
                      : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="flex will-change-transform"
              >
                {visibleItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex min-h-[340px] w-full shrink-0 items-center justify-center px-12 py-4 sm:min-h-[460px] sm:px-16 sm:py-6 md:min-h-[540px]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (!didSwipe.current) setLightboxOpen(true);
                      }}
                      aria-label={`Open full view of ${item.title}`}
                      className="flex h-full w-full items-center justify-center rounded-sm focus-visible:outline-primary"
                    >
                      <div className="flex h-[320px] w-full items-center justify-center sm:h-[420px] md:h-[480px]">
                        <img
                          src={item.src}
                          alt={item.description}
                          loading="eager"
                          decoding="async"
                          draggable={false}
                          className="max-h-full max-w-full cursor-zoom-in rounded-sm object-contain"
                        />
                      </div>
                    </button>
                  </div>
                ))}
              </div>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => goTo(safeIdx - 1)}
                    aria-label="Previous transformation"
                    className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-outline bg-surface/95 text-on-surface transition-all duration-150 hover:scale-105 hover:border-secondary hover:bg-secondary hover:text-on-secondary sm:left-5 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => goTo(safeIdx + 1)}
                    aria-label="Next transformation"
                    className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-outline bg-surface/95 text-on-surface transition-all duration-150 hover:scale-105 hover:border-secondary hover:bg-secondary hover:text-on-secondary sm:right-5 sm:h-11 sm:w-11"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open full-screen view"
                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-full border border-outline-variant bg-surface/95 text-on-surface transition-colors duration-150 hover:border-secondary sm:right-4 sm:top-4 sm:h-auto sm:w-auto sm:px-3.5 sm:py-1.5"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                <span className="hidden whitespace-nowrap font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] sm:inline">
                  Full View
                </span>
              </button>
            </div>

            {/* Active Caption Bar with Slideshow Progress Hairline */}
            <div className="relative border-t border-outline-variant bg-surface">
              {isAdvancing && (
                <div
                  key={`progress-${activeFilter}-${safeIdx}`}
                  aria-hidden="true"
                  className="animate-progress-sweep absolute inset-x-0 top-[-1px] h-[2px] bg-primary"
                />
              )}

              <div className="flex flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:px-6 sm:py-4">
                <div key={`cap-${activeItem.id}`} className="animate-editorial-enter min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h3 className="font-headline text-[22px] font-semibold leading-[28px] text-on-surface sm:text-[28px] sm:font-medium sm:leading-[34px] sm:tracking-[-0.25px]">
                      {activeItem.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="hidden text-on-surface-variant sm:inline"
                    >
                      ·
                    </span>
                    <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant">
                      {activeItem.tag}
                    </span>
                  </div>
                  <p className="mt-0.5 font-body text-[14px] font-normal leading-[22px] text-on-surface-variant">
                    {activeItem.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestLook(activeItem)}
                  className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1 self-start whitespace-nowrap rounded-full border border-outline px-4 py-2 font-body text-[13px] font-medium text-on-surface transition-all duration-150 hover:-translate-y-0.5 hover:border-secondary hover:bg-secondary hover:text-on-secondary sm:self-center"
                >
                  <span>Request this look</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {total > 1 && (
            <div className="no-scrollbar overscroll-x-contain -mx-4 mt-4 flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-6 sm:gap-2.5 sm:overflow-visible sm:px-0">
              {visibleItems.map((item, idx) => {
                const isActive = idx === safeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`View ${item.title}`}
                    aria-pressed={isActive}
                    className={`group relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-sm bg-surface-container-low transition-all duration-200 sm:w-full ${
                      isActive
                        ? 'scale-[1.02] border-2 border-secondary opacity-100'
                        : 'border border-outline-variant opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={`${item.title} thumbnail`}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className={`block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${item.objectPosition ?? 'object-top'}`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Full-Screen Pop-Out Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full Image Lookbook Viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-dark-footer/96 p-4 md:p-8"
        >
          <div className="flex items-center justify-between text-on-dark-footer">
            <span className="font-body text-[14px] font-medium leading-[20px] tracking-[0.2px] text-on-dark-footer-muted tabular-nums">
              {counterLabel}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full image view"
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-on-dark-footer-muted/30 px-4 py-2 text-on-dark-footer transition-colors duration-150 hover:border-primary hover:text-primary"
            >
              <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px]">
                Close
              </span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onTouchCancel={onTouchEnd}
            className="relative my-4 flex-1 overflow-hidden overscroll-x-contain touch-pan-y"
          >
            <div
              style={{
                transform: trackTransform,
                transition:
                  isDragging || reducedMotion
                    ? 'none'
                    : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="flex h-full will-change-transform"
            >
              {visibleItems.map((item) => (
                <div
                  key={`lb-${item.id}`}
                  className="flex h-full w-full shrink-0 items-center justify-center px-10 sm:px-16"
                >
                  <img
                    src={item.src}
                    alt={item.description}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="max-h-full max-w-full rounded-sm object-contain"
                  />
                </div>
              ))}
            </div>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => goTo(safeIdx - 1)}
                  aria-label="Previous image"
                  className="absolute left-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-on-dark-footer-muted/40 bg-dark-footer/80 text-on-dark-footer transition-colors duration-150 hover:border-primary hover:text-primary sm:left-4 sm:h-12 sm:w-12"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(safeIdx + 1)}
                  aria-label="Next image"
                  className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-on-dark-footer-muted/40 bg-dark-footer/80 text-on-dark-footer transition-colors duration-150 hover:border-primary hover:text-primary sm:right-4 sm:h-12 sm:w-12"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <div className="flex flex-col items-center gap-3 text-center text-on-dark-footer">
            <div>
              <h3 className="font-headline text-[24px] font-medium leading-[30px] text-on-dark-footer sm:text-[28px] sm:leading-[36px]">
                {activeItem.title}
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-on-dark-footer-muted">
                {activeItem.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLightboxOpen(false);
                onRequestLook(activeItem);
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-6 py-2.5 text-[14px] font-medium text-on-primary transition-opacity hover:opacity-90"
            >
              <span>Request this look</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
