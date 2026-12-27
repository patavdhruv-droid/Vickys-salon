import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { SALON_INFO, STUDIO_WEEKLY_HOURS } from '../data/salonData';
import { useStudioClock } from '../hooks/useStudioClock';
import { Reveal } from './Reveal';

const FULL_ADDRESS = `${SALON_INFO.addressLine1} ${SALON_INFO.addressLine2}`;

export function LocationCard() {
  const status = useStudioClock();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(FULL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="location"
      className="border-b border-outline-variant bg-surface py-14 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-1 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant">
              Visit The Atelier
            </p>
            <h2
              className="font-headline text-[30px] font-medium leading-[36px] tracking-[-0.4px] text-on-surface md:text-[48px] md:leading-[54px] md:tracking-[-0.8px]"
              style={{ textWrap: 'balance' }}
            >
              Find Us in Bhusawal
            </h2>
          </div>

          <div className="flex items-center gap-2 font-body text-[13px] font-medium text-on-surface tabular-nums">
            <span
              className={`inline-block h-2.5 w-2.5 rounded-full ${
                status.isOpen ? 'bg-primary' : 'bg-outline'
              }`}
              aria-hidden="true"
            />
            <span>{status.isOpen ? 'Open now' : 'Currently closed'}</span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="text-on-surface-variant">{status.countdown}</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Clean Google Maps Box + Address & Actions */}
          <div className="flex flex-col overflow-hidden rounded-md border border-outline-variant bg-surface lg:col-span-6">
            <a
              href={SALON_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-[240px] w-full flex-col items-center justify-center gap-3 border-b border-outline-variant bg-surface-container-low px-6 text-center transition-colors duration-200 hover:bg-surface-container sm:h-[260px]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-outline-variant bg-surface text-primary transition-transform duration-200 group-hover:-translate-y-0.5">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-headline text-[22px] font-medium leading-[28px] text-on-surface">
                  Google Maps
                </p>
                <p className="mt-1 font-body text-[13px] text-on-surface-variant">
                  New Satara, Juna Satara · Bhusawal 425201
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-body text-[12px] font-semibold uppercase tracking-[1.2px] text-primary">
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="p-5 lg:p-6">
              <div className="flex items-center gap-2 font-body text-[11px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant">
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>New Satara · Bhusawal</span>
              </div>
              <h3 className="mt-1 font-headline text-[24px] font-semibold leading-[30px] text-on-surface">
                {SALON_INFO.fullName}
              </h3>
              <p className="mt-1 font-body text-[14px] leading-[22px] text-on-surface-variant">
                {FULL_ADDRESS}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-5 py-2 text-[13px] font-medium text-on-primary transition-colors duration-150 hover:bg-surface-container-high"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full border border-outline bg-surface px-4 py-2 text-[13px] font-medium text-on-surface transition-colors duration-150 hover:border-secondary"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>

                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full border border-outline-variant bg-surface px-4 py-2 text-[13px] font-medium text-on-surface transition-colors duration-150 hover:border-secondary tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Weekly Studio Hours Ledger */}
          <div className="flex flex-col justify-between rounded-md border border-outline-variant bg-surface p-6 lg:col-span-6 lg:p-8">
            <div>
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3 className="font-headline text-[26px] font-medium leading-[32px] text-on-surface">
                  Studio Hours
                </h3>
                <span className="font-body text-[12px] font-medium text-on-surface-variant tabular-nums">
                  {status.istTime} IST
                </span>
              </div>

              <div className="flex flex-col border-t border-outline-variant">
                {STUDIO_WEEKLY_HOURS.map((row) => {
                  const isToday = status.weekdayShort === row.short;
                  return (
                    <div
                      key={row.days}
                      className={`flex items-center justify-between border-b border-outline-variant py-3 text-[14px] ${
                        isToday ? 'font-semibold text-on-surface' : 'text-on-surface-variant'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{row.days}</span>
                        {isToday && (
                          <span className="font-body text-[11px] font-semibold uppercase tracking-[1.2px] text-primary">
                            Today
                          </span>
                        )}
                      </div>
                      <span className="tabular-nums">{row.hours}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-outline-variant pt-4">
              <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                Walk-ins are welcome when a chair is open; WhatsApp reservations guarantee
                zero waiting.
              </p>
              <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                Payments accepted: Cash, UPI, Google Pay, PhonePe &amp; NFC tap-to-pay.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
