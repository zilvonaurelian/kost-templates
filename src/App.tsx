import { useEffect, useState } from 'react';
import {
  BookingRecord,
  INITIAL_ROOM_UNITS,
  RoomUnit,
  SAMPLE_BOOKINGS,
} from './data/kostData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsStrip } from './components/StatsStrip';
import { RoomCatalogSection } from './components/RoomCatalogSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { HowToBookSection } from './components/HowToBookSection';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { BookingModal } from './components/BookingModal';
import { TenantPortalModal } from './components/TenantPortalModal';

const STORAGE_KEY_BOOKINGS = 'kgn_bookings_v1';

export default function App() {
  const [units, setUnits] = useState<RoomUnit[]>(INITIAL_ROOM_UNITS);
  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BOOKINGS);
      if (saved) {
        const parsed = JSON.parse(saved) as BookingRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return SAMPLE_BOOKINGS;
  });

  const [showAllMatrix, setShowAllMatrix] = useState(false);
  const [bookingModalState, setBookingModalState] = useState<{
    unit: RoomUnit | null;
    checkInDay: number;
    durationMonths: 1 | 3 | 6 | 12;
  }>({
    unit: null,
    checkInDay: 9,
    durationMonths: 1,
  });
  const [isPortalOpen, setIsPortalOpen] = useState(false);

  // Sync bookings with room unit statuses
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }

    const activeBookedCodes = new Set(
      bookings.filter((b) => b.status !== 'Dibatalkan').map((b) => b.unitCode)
    );

    setUnits(
      INITIAL_ROOM_UNITS.map((u) => {
        if (activeBookedCodes.has(u.code)) {
          return { ...u, status: 'occupied' };
        }
        return u;
      })
    );
  }, [bookings]);

  const openRoomsCount = units.filter((u) => u.status === 'open').length;
  const totalRoomsCount = units.length;
  const occupiedCount = units.filter((u) => u.status === 'occupied').length;
  const occupancyPercent = Math.max(92, Math.round((occupiedCount / totalRoomsCount) * 100));

  const handleQuickBookFromHero = (opts: {
    unitCode: string;
    checkInDay: number;
    durationMonths: 1 | 3 | 6 | 12;
  }) => {
    const found = units.find((u) => u.code === opts.unitCode) || units[0];
    setBookingModalState({
      unit: found,
      checkInDay: opts.checkInDay,
      durationMonths: opts.durationMonths,
    });
  };

  const handleSelectUnitForBooking = (unit: RoomUnit) => {
    setBookingModalState({
      unit,
      checkInDay: 9,
      durationMonths: 1,
    });
  };

  const handleConfirmBooking = (newBooking: BookingRecord) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleSettleRemaining = (ticketCode: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.ticketCode === ticketCode
          ? {
              ...b,
              paidAmount: b.totalAmount,
              remainingAmount: 0,
              status: 'Lunas',
            }
          : b
      )
    );
  };

  const handleCancelBooking = (ticketCode: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.ticketCode === ticketCode ? { ...b, status: 'Dibatalkan' } : b
      )
    );
  };

  const handleExploreRooms = () => {
    setShowAllMatrix(true);
  };

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface">
      <Navbar
        onOpenPortal={() => setIsPortalOpen(true)}
        onOpenSearchRooms={handleExploreRooms}
        bookingCount={bookings.filter((b) => b.status !== 'Dibatalkan').length}
      />

      <main>
        <HeroSection
          availableRoomsCount={openRoomsCount}
          onQuickBook={handleQuickBookFromHero}
          onOpenSampleTicket={() => setIsPortalOpen(true)}
          onExploreRooms={handleExploreRooms}
        />

        <StatsStrip totalRooms={totalRoomsCount} occupancyPercent={occupancyPercent} />

        <RoomCatalogSection
          units={units}
          showAllMatrix={showAllMatrix}
          onToggleMatrix={setShowAllMatrix}
          onSelectUnitForBooking={handleSelectUnitForBooking}
        />

        <FacilitiesSection />

        <HowToBookSection />

        <LocationSection />

        <FaqSection />

        <FinalCtaAndFooter onOpenSearchRooms={handleExploreRooms} />
      </main>

      <BookingModal
        unit={bookingModalState.unit}
        initialCheckInDay={bookingModalState.checkInDay}
        initialDurationMonths={bookingModalState.durationMonths}
        onClose={() =>
          setBookingModalState((prev) => ({
            ...prev,
            unit: null,
          }))
        }
        onConfirmBooking={handleConfirmBooking}
        onOpenPortal={() => setIsPortalOpen(true)}
      />

      <TenantPortalModal
        isOpen={isPortalOpen}
        bookings={bookings}
        onClose={() => setIsPortalOpen(false)}
        onSettleRemaining={handleSettleRemaining}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
