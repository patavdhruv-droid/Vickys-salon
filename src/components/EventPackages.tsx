import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import {
  EVENT_PACKAGES,
  formatDuration,
  formatINR,
  PACKAGE_ADDONS,
  type EventPackage,
  type PackageAddon,
} from '../data/salonData';
import { Reveal } from './Reveal';

interface EventPackagesProps {
  onReservePackage: (
    pkg: EventPackage,
    addons: PackageAddon[],
    totalPrice: number,
    totalMinutes: number
  ) => void;
}

export function EventPackages({ onReservePackage }: EventPackagesProps) {
  const [selectedPkgId, setSelectedPkgId] = useState<string>(EVENT_PACKAGES[0].id);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  const selectedPkg =
    EVENT_PACKAGES.find((p) => p.id === selectedPkgId) ?? EVENT_PACKAGES[0];

  const activeAddons = useMemo(
    () => PACKAGE_ADDONS.filter((a) => selectedAddonIds.includes(a.id)),
    [selectedAddonIds]
  );

  const totalPrice =
    selectedPkg.basePrice + activeAddons.reduce((sum, a) => sum + a.price, 0);
  const totalMinutes =
    selectedPkg.baseDurationMinutes +
    activeAddons.reduce((sum, a) => sum + a.durationMinutes, 0);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="packages"
      className="border-b border-outline-variant bg-surface py-14 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-1 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant">
              Weddings &amp; Celebrations
            </p>
            <h2
              className="font-headline text-[30px] font-medium leading-[36px] tracking-[-0.4px] text-on-surface md:text-[48px] md:leading-[54px] md:tracking-[-0.8px]"
              style={{ textWrap: 'balance' }}
            >
              Groom &amp; Event Suites
            </h2>
          </div>
          <p className="max-w-sm font-body text-[14px] leading-[22px] text-on-surface-variant">
            Select a curated suite, customize optional add-ons below, and send your complete
            event reservation in one tap.
          </p>
        </Reveal>

        {/* 3 Editorial Package Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {EVENT_PACKAGES.map((pkg) => {
            const isSelected = pkg.id === selectedPkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedPkgId(pkg.id)}
                className={`flex h-full flex-col justify-between rounded-md p-6 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-2 border-secondary bg-surface-container-low'
                    : 'border border-outline-variant bg-surface hover:border-outline'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body text-[12px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant">
                      {pkg.kicker}
                    </span>
                    {isSelected && (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-on-secondary">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-headline text-[28px] font-medium leading-[34px] text-on-surface">
                    {pkg.name}
                  </h3>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-headline text-[26px] font-semibold text-on-surface tabular-nums">
                      {formatINR(pkg.basePrice)}
                    </span>
                    <span aria-hidden="true" className="text-outline">
                      ·
                    </span>
                    <span className="font-body text-[13px] text-on-surface-variant tabular-nums">
                      {formatDuration(pkg.baseDurationMinutes)}
                    </span>
                  </div>
                  <p className="mt-3 font-body text-[14px] leading-[22px] text-on-surface-variant">
                    {pkg.description}
                  </p>
                </div>

                <ul className="mt-5 flex flex-col gap-2 border-t border-outline-variant pt-4 font-body text-[13px] leading-[20px] text-on-surface">
                  {pkg.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-primary">
                        ♦
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* Add-Ons & Live Reservation Bar */}
        <div className="mt-6 rounded-md border border-outline-variant bg-surface-container-low p-5 md:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2.5">
              <span className="font-body text-[12px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant">
                Optional Add-Ons
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {PACKAGE_ADDONS.map((addon) => {
                  const active = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleAddon(addon.id)}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-body text-[13px] font-medium transition-colors duration-150 tabular-nums ${
                        active
                          ? 'bg-secondary text-on-secondary'
                          : 'border border-outline-variant bg-surface text-on-surface hover:border-outline'
                      }`}
                    >
                      {active ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{addon.name}</span>
                      <span className={active ? 'text-on-secondary/80' : 'text-on-surface-variant'}>
                        +{formatINR(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 border-t border-outline-variant pt-4 sm:flex-row sm:items-center lg:border-t-0 lg:pt-0">
              <div className="sm:text-right">
                <p className="font-body text-[12px] text-on-surface-variant">
                  {selectedPkg.name} · Est. {formatDuration(totalMinutes)}
                </p>
                <p className="font-headline text-[30px] font-semibold leading-[34px] text-on-surface tabular-nums">
                  {formatINR(totalPrice)}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onReservePackage(selectedPkg, activeAddons, totalPrice, totalMinutes)
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3 text-[14px] font-medium text-on-primary transition-all duration-150 hover:-translate-y-0.5 hover:bg-surface-container-high"
              >
                <span>Reserve Suite</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
