import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, X } from 'lucide-react';
import {
  formatDuration,
  formatINR,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
  type ServiceItem,
} from '../data/salonData';
import { Reveal } from './Reveal';

export interface SelectedServiceEntry {
  item: ServiceItem;
  bookingCategory: string;
}

interface ServicesMenuProps {
  onBookVisit: (entries: SelectedServiceEntry[], totalPrice: number, totalMinutes: number) => void;
}

export function ServicesMenu({ onBookVisit }: ServicesMenuProps) {
  const [activeTab, setActiveTab] = useState<ServiceCategoryId>('haircuts');
  const [selectedMap, setSelectedMap] = useState<Record<string, SelectedServiceEntry>>({});

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeTab) ?? SERVICE_CATEGORIES[0];

  const selectedEntries = useMemo(() => Object.values(selectedMap), [selectedMap]);
  const totalPrice = useMemo(
    () => selectedEntries.reduce((sum, entry) => sum + entry.item.priceValue, 0),
    [selectedEntries]
  );
  const totalMinutes = useMemo(
    () => selectedEntries.reduce((sum, entry) => sum + entry.item.durationMinutes, 0),
    [selectedEntries]
  );

  const toggleService = (bookingCategory: string, item: ServiceItem) => {
    setSelectedMap((prev) => {
      const next = { ...prev };
      if (next[item.id]) {
        delete next[item.id];
      } else {
        next[item.id] = { item, bookingCategory };
      }
      return next;
    });
  };

  const removeService = (id: string) => {
    setSelectedMap((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return (
    <section
      id="services"
      className="border-b border-outline-variant py-14 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Heading Row */}
        <Reveal className="mb-6 flex flex-col justify-between gap-4 md:mb-8 md:flex-row md:items-end md:gap-6">
          <div>
            <p className="mb-1 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant">
              Curated Atelier Menu
            </p>
            <h2
              className="font-headline text-[30px] font-medium leading-[36px] tracking-[-0.4px] text-on-surface md:text-[48px] md:leading-[54px] md:tracking-[-0.8px]"
              style={{ textWrap: 'balance' }}
            >
              Services &amp; Transparent Pricing
            </h2>
          </div>
          <p className="max-w-sm font-body text-[14px] font-normal leading-[22px] tracking-[0.1px] text-on-surface-variant">
            Every appointment includes a personal consultation, botanical wash, and styling
            finish. Select one or more services to build your visit.
          </p>
        </Reveal>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Service Categories"
          className="no-scrollbar overscroll-x-contain -mx-4 mb-6 flex items-center gap-2 overflow-x-auto border-b border-outline-variant px-4 pb-4 md:mx-0 md:mb-8 md:flex-wrap md:overflow-visible md:px-0"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = category.id === activeTab;
            const categoryCount = category.items.filter((i) => Boolean(selectedMap[i.id])).length;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-btn-${category.id}`}
                aria-selected={isSelected}
                aria-controls={`tab-panel-${category.id}`}
                onClick={() => setActiveTab(category.id)}
                className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-[14px] font-medium leading-[20px] tracking-[0.4px] transition-all duration-150 md:px-6 ${
                  isSelected
                    ? 'bg-secondary text-on-secondary'
                    : 'border border-outline-variant bg-surface text-on-surface-variant hover:-translate-y-0.5 hover:border-outline hover:text-on-surface'
                }`}
              >
                {category.label}
                {categoryCount > 0 ? ` (${categoryCount})` : ''}
              </button>
            );
          })}
        </div>

        {/* Animated Active Panel */}
        <div
          key={activeCategory.id}
          role="tabpanel"
          id={`tab-panel-${activeCategory.id}`}
          aria-labelledby={`tab-btn-${activeCategory.id}`}
          className="animate-editorial-enter grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2 md:gap-y-6"
        >
          {activeCategory.items.map((item) => {
            const isAdded = Boolean(selectedMap[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isAdded}
                onClick={() => toggleService(activeCategory.bookingValue, item)}
                className={`group relative flex flex-col gap-1.5 border-b pb-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  isAdded
                    ? 'border-primary'
                    : 'border-outline-variant hover:border-primary'
                }`}
              >
                <div className="flex w-full items-baseline gap-2 md:items-center">
                  <h3
                    className={`min-w-0 font-headline text-[22px] font-semibold leading-[28px] transition-colors duration-150 md:flex-none ${
                      isAdded
                        ? 'text-primary'
                        : 'text-on-surface group-hover:text-primary'
                    }`}
                  >
                    {item.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`hidden flex-1 border-b border-dotted transition-colors duration-150 md:block ${
                      isAdded
                        ? 'border-primary/70'
                        : 'border-outline group-hover:border-primary/60'
                    }`}
                  />
                  <span className="ml-auto shrink-0 font-body text-[14px] font-medium leading-[20px] tracking-[0.2px] text-on-surface tabular-nums md:ml-0">
                    {item.price}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-body text-[14px] font-normal leading-[22px] tracking-[0.1px] text-on-surface-variant">
                      {item.description}
                    </p>
                    <p className="mt-1 font-body text-[12px] font-medium text-on-surface-variant/80 tabular-nums">
                      Approx. {item.duration}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-medium transition-colors duration-150 ${
                      isAdded
                        ? 'bg-secondary text-on-secondary'
                        : 'border border-outline-variant bg-surface-container-low text-on-surface-variant group-hover:border-outline group-hover:text-on-surface'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </>
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Multi-Service Visit Builder Summary Panel */}
        {selectedEntries.length > 0 && (
          <div
            aria-live="polite"
            className="animate-editorial-enter mt-8 flex flex-col gap-5 rounded-md border border-outline bg-surface-container-low p-5 md:mt-10 md:flex-row md:items-center md:justify-between md:p-6"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-body text-[12px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant">
                  Your Visit ({selectedEntries.length}{' '}
                  {selectedEntries.length === 1 ? 'service' : 'services'})
                </span>
                <span aria-hidden="true" className="text-outline">
                  ·
                </span>
                <span className="font-headline text-[24px] font-semibold leading-none text-on-surface tabular-nums">
                  {formatINR(totalPrice)}
                </span>
                <span aria-hidden="true" className="text-outline">
                  ·
                </span>
                <span className="font-body text-[13px] text-on-surface-variant tabular-nums">
                  Est. {formatDuration(totalMinutes)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                {selectedEntries.map(({ item }) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => removeService(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="inline-flex items-center gap-1 font-body text-[13px] text-on-surface transition-colors hover:text-primary"
                  >
                    <span>{item.name}</span>
                    <X className="h-3.5 w-3.5 text-on-surface-variant" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedMap({})}
                className="min-h-[42px] px-3 py-2 font-body text-[13px] font-medium text-on-surface-variant underline-offset-4 transition-colors hover:text-on-surface hover:underline whitespace-nowrap"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => onBookVisit(selectedEntries, totalPrice, totalMinutes)}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-6 py-2.5 text-[14px] font-medium text-on-primary transition-all duration-150 hover:-translate-y-0.5 hover:bg-surface-container-high"
              >
                <span>Book This Visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
