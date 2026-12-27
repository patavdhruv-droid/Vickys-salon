import { buildWhatsAppUrl, SALON_INFO } from '../data/salonData';

const quickBookUrl = buildWhatsAppUrl(
  "Hi Vicky Bhai! I want to book an appointment at Vicky's Professional Salon"
);

export function Footer() {
  return (
    <footer className="bg-dark-footer pb-24 pt-14 text-on-dark-footer md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 items-start gap-8 border-b border-on-dark-footer-muted/20 pb-8 md:grid-cols-12 md:gap-10 md:pb-12">
          {/* Large Serif Brand Typography */}
          <div className="flex flex-col gap-3 md:col-span-5 md:gap-4">
            <h2 className="font-headline text-[30px] font-medium leading-[34px] text-on-dark-footer md:text-[48px] md:leading-[52px] md:tracking-[-0.8px]">
              {SALON_INFO.fullName}
            </h2>
            <p className="max-w-sm font-body text-[14px] font-normal leading-[22px] text-on-dark-footer-muted">
              An upscale unisex hair and grooming atelier in Bhusawal. Friendly vibe,
              reasonable prices, and UPI / NFC accepted.
            </p>
          </div>

          {/* Studio Hours & Address */}
          <div className="flex flex-col gap-4 md:col-span-4">
            <div>
              <p className="mb-1 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-primary">
                Location
              </p>
              <p className="font-body text-[14px] leading-[22px] text-on-dark-footer-muted">
                {SALON_INFO.addressLine1}
                <br />
                {SALON_INFO.addressLine2}
              </p>
            </div>
            <div>
              <p className="mb-1 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-primary">
                Studio Hours
              </p>
              <p className="font-body text-[14px] leading-[22px] text-on-dark-footer-muted tabular-nums">
                {SALON_INFO.hoursFull}
                <br />
                {SALON_INFO.closedDay}
              </p>
            </div>
          </div>

          {/* Connect & Quick-Book */}
          <div className="flex flex-col gap-4 md:col-span-3">
            <p className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-primary">
              Connect
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={SALON_INFO.phoneHref}
                className="font-body text-[14px] leading-[22px] text-on-dark-footer transition-colors duration-150 hover:text-primary tabular-nums"
              >
                {SALON_INFO.phoneDisplay}
              </a>
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-[14px] leading-[22px] text-on-dark-footer-muted transition-colors duration-150 hover:text-primary"
              >
                Google Maps Directions
              </a>
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-[14px] leading-[22px] text-on-dark-footer-muted transition-colors duration-150 hover:text-primary"
              >
                Instagram →
              </a>
            </div>
            <a
              href={quickBookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex w-fit min-h-[42px] items-center justify-center rounded-full bg-primary px-6 py-2.5 text-[14px] font-medium text-on-primary transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
            >
              Quick-Book WhatsApp
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 pt-6 text-on-dark-footer-muted sm:flex-row">
          <p className="font-body text-[14px] leading-[22px]">
            © 2026 {SALON_INFO.fullName}. All rights reserved.
          </p>
          <p className="font-body text-[14px] leading-[22px]">Bhusawal, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}
