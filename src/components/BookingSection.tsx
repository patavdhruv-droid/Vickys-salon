import { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Flower2,
  Palette,
  Scissors,
  Smile,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICE_CATEGORIES,
  TIME_SLOTS,
} from '../data/salonData';
import { Reveal } from './Reveal';

export interface BookingPrefill {
  service: string;
  details: string;
  timestamp: number;
}

interface SavedBooking {
  service: string;
  slot: string;
  details: string;
  date: string;
  name: string;
  whatsapp: string;
  notes: string;
  messageText: string;
  whatsappUrl: string;
}

interface BookingSectionProps {
  prefill: BookingPrefill | null;
}

const SERVICE_ICONS: Record<string, typeof Scissors> = {
  haircuts: Scissors,
  color: Palette,
  grooming: Smile,
  rituals: Flower2,
};

function formatDateInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length > 4) {
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  }
  if (digits.length > 2) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

function isValidDateString(value: string): boolean {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return false;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (month < 1 || month > 12 || year < 2024 || year > 2035) return false;
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

function formatDateDMY(dateObj: Date): string {
  const d = String(dateObj.getDate()).padStart(2, '0');
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const y = dateObj.getFullYear();
  return `${d}/${m}/${y}`;
}

function getQuickDates(): Array<{ label: string; value: string }> {
  const now = new Date();
  const nextOpenDay = (base: Date): Date => {
    const candidate = new Date(base);
    // Monday is closed (getDay() === 1)
    if (candidate.getDay() === 1) candidate.setDate(candidate.getDate() + 1);
    return candidate;
  };

  const today = nextOpenDay(now);
  const tomorrowBase = new Date(today);
  tomorrowBase.setDate(tomorrowBase.getDate() + 1);
  const tomorrow = nextOpenDay(tomorrowBase);

  const weekend = new Date(now);
  const daysToSat = (6 - now.getDay() + 7) % 7;
  weekend.setDate(weekend.getDate() + (daysToSat === 0 ? 7 : daysToSat));

  const candidates = [
    { label: now.getDay() === 1 ? 'Tuesday' : 'Today', value: formatDateDMY(today) },
    { label: 'Next Open', value: formatDateDMY(tomorrow) },
    { label: 'Saturday', value: formatDateDMY(weekend) },
  ];

  const seen = new Set<string>();
  return candidates.filter((item) => {
    if (seen.has(item.value)) return false;
    seen.add(item.value);
    return true;
  });
}

export function BookingSection({ prefill }: BookingSectionProps) {
  const [service, setService] = useState<string>(SERVICE_CATEGORIES[0].bookingValue);
  const [slot, setSlot] = useState<string>(TIME_SLOTS[0]);
  const [details, setDetails] = useState('');
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SavedBooking | null>(null);
  const [copied, setCopied] = useState(false);

  // Apply prefill from ServicesMenu or LookbookGallery
  useEffect(() => {
    if (!prefill) return;
    setService(prefill.service);
    setDetails(prefill.details);
    setConfirmation(null);
    setError(null);
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidDateString(date)) {
      setError('Please enter a valid date in dd/mm/yyyy format (for example, 18/05/2026).');
      return;
    }

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const cleanPhone = whatsapp.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }

    const trimmedDetails = details.trim();
    const trimmedNotes = notes.trim();
    const lines = [
      "Hi Vicky Bhai! I'd like to request a booking at Vicky's Professional Salon.",
      `Service Type: ${service}`,
      `Time Slot: ${slot}`,
    ];
    if (trimmedDetails) lines.push(`Style Details: ${trimmedDetails}`);
    lines.push(`Preferred Date: ${date.trim()}`);
    lines.push(`Full Name: ${trimmedName}`);
    lines.push(`WhatsApp Number: ${whatsapp.trim()}`);
    if (trimmedNotes) lines.push(`Message: ${trimmedNotes}`);

    const messageText = lines.join('\n');
    const saved: SavedBooking = {
      service,
      slot,
      details: trimmedDetails,
      date: date.trim(),
      name: trimmedName,
      whatsapp: whatsapp.trim(),
      notes: trimmedNotes,
      messageText,
      whatsappUrl: buildWhatsAppUrl(messageText),
    };

    setCopied(false);
    setConfirmation(saved);
  };

  const handleCopy = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="book"
      className="bg-surface-container-low py-14 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        {/* Heading */}
        <Reveal className="mb-6 md:mb-8">
          <p className="mb-1 font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface-variant">
            Zero-Wait Scheduling
          </p>
          <h2
            className="font-headline text-[30px] font-medium leading-[36px] tracking-[-0.4px] text-on-surface md:text-[48px] md:leading-[54px] md:tracking-[-0.8px]"
            style={{ textWrap: 'balance' }}
          >
            Request a booking
          </h2>
          <p className="mt-2 font-body text-[14px] font-normal leading-[22px] tracking-[0.1px] text-on-surface-variant">
            Send your service details and preferred date. Submitting prepares your WhatsApp
            request—Vicky Bhai will follow up directly to confirm availability and your chair.
          </p>
        </Reveal>

        {confirmation ? (
          <div className="flex flex-col gap-5 rounded-md border border-outline-variant bg-surface p-5 md:p-8">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-surface">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-[26px] font-medium leading-[32px] text-on-surface">
                  Your WhatsApp request is ready
                </h3>
                <p className="mt-1 font-body text-[14px] leading-[22px] text-on-surface-variant">
                  Tap below to send your booking details directly to Vicky Bhai.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 border-y border-outline-variant py-4 text-[14px] sm:grid-cols-2">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant">
                  Service
                </span>
                <span className="font-medium text-on-surface">{confirmation.service}</span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant">
                  Preferred Date &amp; Slot
                </span>
                <span className="font-medium text-on-surface tabular-nums">
                  {confirmation.date} · {confirmation.slot}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant">
                  Guest
                </span>
                <span className="font-medium text-on-surface">{confirmation.name}</span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant">
                  WhatsApp
                </span>
                <span className="font-medium text-on-surface tabular-nums">
                  {confirmation.whatsapp}
                </span>
              </div>
              {confirmation.details && (
                <div className="sm:col-span-2">
                  <span className="block text-[11px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant">
                    Style Details
                  </span>
                  <span className="font-medium text-on-surface">{confirmation.details}</span>
                </div>
              )}
            </div>

            <div className="rounded-md bg-surface-container-low p-4 font-body text-[13px] leading-[20px] text-on-surface whitespace-pre-line">
              {confirmation.messageText}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={confirmation.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-[14px] font-medium text-on-primary transition-colors duration-150 hover:bg-surface-container-high whitespace-nowrap"
              >
                <span>Open in WhatsApp</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-outline bg-surface px-6 py-3 text-[14px] font-medium text-on-surface transition-colors duration-150 hover:border-secondary whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Message copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy message</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-[14px] font-medium text-on-surface-variant underline-offset-4 transition-colors hover:text-on-surface hover:underline whitespace-nowrap"
              >
                Edit request
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5 rounded-md border border-outline-variant bg-surface p-4 md:gap-6 md:p-8"
          >
            {/* Service Type Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface">
                Service type *
              </span>
              <div
                role="radiogroup"
                aria-label="Service type"
                className="grid grid-cols-2 gap-2 lg:grid-cols-4"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const Icon = SERVICE_ICONS[category.id] ?? Scissors;
                  const isSelected = service === category.bookingValue;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setService(category.bookingValue)}
                      className={`flex min-h-[48px] items-center gap-2 rounded-md px-3 py-2.5 text-left transition-colors duration-150 md:px-4 md:py-3 ${
                        isSelected
                          ? 'border-2 border-secondary bg-surface-container-low text-on-surface'
                          : 'border border-outline-variant bg-surface text-on-surface-variant hover:border-outline'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="font-body text-[14px] font-medium leading-[20px]">
                        <span className="md:hidden">{category.mobileLabel}</span>
                        <span className="hidden md:inline">{category.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Time Slot & Style Details */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface">
                  Time slot (optional)
                </span>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="min-h-[48px] w-full rounded-md border border-outline-variant bg-surface-container-low px-3.5 py-3 text-[14px] text-on-surface focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary md:px-4"
                >
                  {TIME_SLOTS.map((slotOption) => (
                    <option key={slotOption} value={slotOption}>
                      {slotOption}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface">
                  Style or service details (optional)
                </span>
                <input
                  type="text"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="e.g., skin fade, beard sculpt, keratin"
                  className="min-h-[48px] w-full rounded-md border border-outline-variant bg-surface-container-low px-3.5 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary md:px-4"
                />
              </label>
            </div>

            {/* Preferred Date in dd/mm/yyyy with Quick Shortcuts */}
            <div className="flex flex-col gap-2">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface">
                  Preferred date *
                </span>
                <div className="relative">
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    value={date}
                    onChange={(e) => setDate(formatDateInput(e.target.value))}
                    placeholder="dd/mm/yyyy"
                    aria-label="Preferred date in day month year format"
                    className="min-h-[48px] w-full rounded-md border border-outline-variant bg-surface-container-low px-3.5 py-3 pr-10 text-[14px] text-on-surface placeholder:text-on-surface-variant tabular-nums focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary md:px-4"
                  />
                  <Calendar
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant"
                  />
                </div>
              </label>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="font-body text-[12px] text-on-surface-variant">
                  Quick pick:
                </span>
                {getQuickDates().map((quick) => {
                  const isActive = date === quick.value;
                  return (
                    <button
                      key={quick.label}
                      type="button"
                      onClick={() => {
                        setDate(quick.value);
                        setError(null);
                      }}
                      className={`inline-flex min-h-[34px] items-center rounded-full px-3 py-1 font-body text-[12px] font-medium transition-colors duration-150 tabular-nums whitespace-nowrap ${
                        isActive
                          ? 'bg-secondary text-on-secondary'
                          : 'border border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-outline hover:text-on-surface'
                      }`}
                    >
                      {quick.label} · {quick.value.slice(0, 5)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full Name */}
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface">
                Full Name *
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                autoComplete="name"
                className="min-h-[48px] w-full rounded-md border border-outline-variant bg-surface-container-low px-3.5 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary md:px-4"
              />
            </label>

            {/* WhatsApp Number */}
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface">
                WhatsApp Number *
              </span>
              <input
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+91 98765 43210"
                autoComplete="tel"
                className="min-h-[48px] w-full rounded-md border border-outline-variant bg-surface-container-low px-3.5 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant tabular-nums focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary md:px-4"
              />
            </label>

            {/* Additional Message */}
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-[12px] font-semibold uppercase leading-[16px] tracking-[1.4px] text-on-surface">
                Additional message for the salon
              </span>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share any helpful details about your haircut, hair type, reference style, or preferred timing."
                className="w-full resize-y rounded-md border border-outline-variant bg-surface-container-low px-3.5 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary md:px-4"
              />
            </label>

            {error && (
              <p
                role="alert"
                className="rounded-md border border-red-300 bg-red-50 px-3.5 py-2.5 font-body text-[13px] font-medium text-red-900"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col gap-3 border-t border-outline-variant pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                Requesting{' '}
                <span className="font-medium text-on-surface">{service}</span>
                {date ? (
                  <>
                    {' '}
                    on <span className="font-medium text-on-surface tabular-nums">{date}</span>
                  </>
                ) : null}
                {' · '}
                <span>{slot}</span>
              </p>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-primary px-8 py-3.5 text-[14px] font-medium leading-[20px] tracking-[0.4px] text-on-primary transition-all duration-150 hover:-translate-y-0.5 hover:bg-surface-container-high sm:w-auto"
              >
                Send booking request
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
