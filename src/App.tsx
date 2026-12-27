import { useCallback, useState } from 'react';
import { BookingSection, type BookingPrefill } from './components/BookingSection';
import { EventPackages } from './components/EventPackages';
import { FloatingQuickBook } from './components/FloatingQuickBook';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationCard } from './components/LocationCard';
import { LookbookGallery } from './components/LookbookGallery';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesMenu, type SelectedServiceEntry } from './components/ServicesMenu';
import { StudioAbout } from './components/StudioAbout';
import {
  formatDuration,
  formatINR,
  type EventPackage,
  type LookbookItem,
  type PackageAddon,
} from './data/salonData';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const scrollToBooking = () => {
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookVisit = useCallback(
    (entries: SelectedServiceEntry[], totalPrice: number, totalMinutes: number) => {
      if (entries.length === 0) return;
      const primaryCategory = entries[0].bookingCategory;
      const namesList = entries.map((e) => `${e.item.name} (${e.item.price})`).join(', ');
      const details =
        entries.length === 1
          ? `${entries[0].item.name} (${entries[0].item.price} · ~${entries[0].item.duration})`
          : `${namesList} — Est. Total ${formatINR(totalPrice)} · ~${formatDuration(totalMinutes)}`;

      setBookingPrefill({
        service: primaryCategory,
        details,
        timestamp: Date.now(),
      });
      scrollToBooking();
    },
    []
  );

  const handleReservePackage = useCallback(
    (pkg: EventPackage, addons: PackageAddon[], totalPrice: number, totalMinutes: number) => {
      const addonNames = addons.map((a) => a.name).join(', ');
      const details = addonNames
        ? `${pkg.name} + ${addonNames} (${formatINR(totalPrice)} · ~${formatDuration(totalMinutes)})`
        : `${pkg.name} (${formatINR(totalPrice)} · ~${formatDuration(totalMinutes)})`;

      setBookingPrefill({
        service: pkg.bookingCategory,
        details,
        timestamp: Date.now(),
      });
      scrollToBooking();
    },
    []
  );

  const handleRequestLook = useCallback((item: LookbookItem) => {
    setBookingPrefill({
      service: item.serviceBookingValue,
      details: `Lookbook reference: ${item.title}`,
      timestamp: Date.now(),
    });
    scrollToBooking();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MarqueeStrip />
        <ServicesMenu onBookVisit={handleBookVisit} />
        <EventPackages onReservePackage={handleReservePackage} />
        <StudioAbout />
        <LookbookGallery onRequestLook={handleRequestLook} />
        <ReviewsSection />
        <BookingSection prefill={bookingPrefill} />
        <LocationCard />
      </main>
      <Footer />
      <FloatingQuickBook />
    </div>
  );
}
