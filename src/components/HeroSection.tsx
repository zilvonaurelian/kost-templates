import { useEffect, useState } from 'react';
import { AlertTriangle, ArrowRight, Lock } from 'lucide-react';
import {
  HERO_CALENDAR_DAYS,
  HERO_IMAGE_URL,
  CalendarDayCell,
  formatRupiah,
} from '../data/kostData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  availableRoomsCount: number;
  onQuickBook: (opts: {
    unitCode: string;
    checkInDay: number;
    durationMonths: 1 | 3 | 6 | 12;
  }) => void;
  onOpenSampleTicket: () => void;
  onExploreRooms: () => void;
}

const DURATIONS: Array<1 | 3 | 6 | 12> = [1, 3, 6, 12];
const BASE_HERO_PRICE = 1850000;

export function HeroSection({
  availableRoomsCount,
  onQuickBook,
  onOpenSampleTicket,
  onExploreRooms,
}: HeroSectionProps) {
  const [selectedDay, setSelectedDay] = useState<number>(9);
  const [durationMonths, setDurationMonths] = useState<1 | 3 | 6 | 12>(1);
  const [calendarFeedback, setCalendarFeedback] = useState<string>(
    'Slot 9 Des dikunci sementara untuk Anda'
  );
  const [lockSeconds, setLockSeconds] = useState<number>(9 * 60 + 42);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLockSeconds((prev) => (prev > 1 ? prev - 1 : 9 * 60 + 42));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formatCountdown = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const totalRent = BASE_HERO_PRICE * durationMonths;
  const dpAmount = Math.round(totalRent * 0.3);

  const handleDayClick = (cell: CalendarDayCell) => {
    if (cell.status === 'muted') return;
    if (cell.status === 'occupied') {
      setCalendarFeedback(`${cell.label} sudah terisi penghuni aktif.`);
      return;
    }
    if (cell.status === 'conflict') {
      setCalendarFeedback(`${cell.label} bentrok, sudah dipesan penghuni lain.`);
      return;
    }
    setSelectedDay(cell.day);
    setCalendarFeedback(
      cell.status === 'locked'
        ? `${cell.label} dikunci sementara untuk Anda (sisa ${formatCountdown(lockSeconds)}).`
        : `${cell.label} tersedia — klik tombol di bawah untuk mengunci slot.`
    );
  };

  return (
    <section className="relative overflow-hidden pt-2xl pb-2xl md:pb-3xl border-b border-dark-outline">
      <div className="absolute inset-0 hero-glow pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 hero-grid pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-[1280px] mx-auto px-lg">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-md">
          <p className="font-mono text-mono-sm text-brand-accent tracking-[0.04em]">
            Pemesanan online · Slot kamar terkunci otomatis
          </p>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
            Kamar nyaman, <span className="text-dark-on-surface-muted">pesan tanpa drama.</span>
          </h1>

          <p className="text-[15px] leading-[1.6] text-dark-on-surface-muted max-w-[520px] text-balance">
            Lihat kamar kosong secara langsung, pilih tanggal masuk, bayar lunas atau DP, dan terima e-ticket check-in. Tanpa chat bolak-balik.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-md pt-sm">
            <a
              href="#kamar"
              onClick={onExploreRooms}
              className="inline-flex items-center justify-center gap-sm h-10 px-lg rounded bg-light-primary text-light-on-primary border border-brand-accent/40 hover:bg-brand-accent-hover transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <span className="text-label-lg">Cari Kamar</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </a>
            <a
              href="#cara-pesan"
              className="inline-flex items-center justify-center gap-sm h-10 px-lg rounded bg-transparent text-dark-on-surface-muted hover:text-dark-on-surface hover:bg-dark-surface-subtle transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <span className="text-label-lg">Cara Memesan</span>
            </a>
          </div>
        </div>

        {/* HERO VISUAL STAGE: Real Room Photo + Perspective Booking Panel + Non-overlapping Corner Cards */}
        <div className="relative mt-2xl max-w-[1160px] mx-auto pb-md xl:pb-12">
          <div className="relative rounded-md overflow-hidden border border-dark-outline max-w-5xl mx-auto">
            <SafeImage
              src={HERO_IMAGE_URL}
              alt="Interior kamar modern Kost Griya Nusantara dengan pencahayaan hangat"
              className="w-full h-[380px] md:h-[440px] object-cover opacity-55"
              fallbackLabel="Interior Kamar Modern Kost Griya Nusantara"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/65 to-dark-surface/20"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-dark-surface/70 via-transparent to-dark-surface/70"
              aria-hidden="true"
            />
          </div>

          {/* Perspective Booking Panel overlapping photo */}
          <div className="relative -mt-64 md:-mt-72 mx-auto max-w-[680px] px-sm sm:px-md z-10">
            <div className="mockup-perspective rounded-md bg-dark-surface-panel/95 backdrop-blur-md border border-dark-outline p-lg shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-md pb-md border-b border-dark-outline">
                <div>
                  <span className="font-mono text-mono-sm text-dark-on-surface-muted uppercase block">
                    Unit terpilih
                  </span>
                  <h2 className="font-headline text-title-md text-dark-on-surface">
                    Kamar A-03 · Deluxe Lantai 1
                  </h2>
                </div>
                <div className="text-right">
                  <span className="font-mono text-mono-md text-dark-on-surface tabular-nums block">
                    {formatRupiah(BASE_HERO_PRICE)} / bulan
                  </span>
                  <span className="font-mono text-mono-sm text-avail-open">
                    Termasuk Wi-Fi &amp; listrik dasar
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-lg pt-md">
                {/* Month Calendar Crop */}
                <div className="md:col-span-7">
                  <div className="flex items-center justify-between mb-sm">
                    <span className="text-label-lg text-dark-on-surface">Desember 2026</span>
                    <span className="font-mono text-mono-sm text-dark-on-surface-muted">
                      Pilih tanggal masuk
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-xs text-center mb-xs">
                    {['Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb', 'Mg'].map((day) => (
                      <span key={day} className="font-mono text-mono-sm text-dark-on-surface-muted">
                        {day}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-xs font-mono text-mono-sm tabular-nums">
                    {HERO_CALENDAR_DAYS.map((cell) => {
                      const isSelected = selectedDay === cell.day && cell.status !== 'muted';
                      let cellClasses =
                        'h-8 flex items-center justify-center rounded-sm transition-all duration-150 ';

                      if (cell.status === 'muted') {
                        cellClasses += 'text-dark-on-surface-muted cursor-default opacity-50';
                      } else if (cell.status === 'occupied') {
                        cellClasses +=
                          'bg-dark-primary-container text-dark-on-primary-container border border-avail-occupied/40 cursor-not-allowed';
                      } else if (cell.status === 'locked') {
                        cellClasses +=
                          'bg-hatched-amber-dark text-avail-locked-bg border border-avail-locked/60 font-semibold cursor-pointer';
                      } else if (cell.status === 'conflict') {
                        cellClasses +=
                          'bg-avail-conflict/30 text-avail-conflict-bg border border-avail-conflict/50 cursor-not-allowed';
                      } else {
                        cellClasses +=
                          'bg-avail-open/15 text-avail-open border border-avail-open/30 hover:bg-avail-open/25 cursor-pointer';
                      }

                      if (isSelected && cell.status === 'open') {
                        cellClasses +=
                          ' ring-2 ring-brand-accent ring-offset-1 ring-offset-dark-surface-panel font-semibold';
                      }

                      return (
                        <button
                          key={`${cell.label}-${cell.day}`}
                          type="button"
                          onClick={() => handleDayClick(cell)}
                          title={cell.note}
                          aria-label={`${cell.label}: ${cell.note}`}
                          aria-pressed={isSelected}
                          className={cellClasses}
                        >
                          {cell.day}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-sm font-mono text-mono-sm text-dark-on-surface-muted truncate">
                    {calendarFeedback}
                  </p>
                </div>

                {/* Lama Sewa Selector + Action */}
                <div className="md:col-span-5 flex flex-col justify-between gap-md">
                  <div>
                    <span className="font-mono text-mono-sm text-dark-on-surface-muted block mb-sm">
                      Lama sewa
                    </span>
                    <div className="grid grid-cols-2 gap-xs p-xs rounded bg-dark-surface border border-dark-outline">
                      {DURATIONS.map((m) => {
                        const active = durationMonths === m;
                        return (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setDurationMonths(m)}
                            className={`py-1.5 text-center rounded-sm font-mono text-mono-sm transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-dark-surface-subtle text-dark-on-surface border border-dark-outline'
                                : 'text-dark-on-surface-muted hover:text-dark-on-surface border border-transparent'
                            }`}
                          >
                            {m} Bulan
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-sm">
                    <div className="pt-sm border-t border-dark-outline flex items-center justify-between">
                      <span className="text-body-sm text-dark-on-surface-muted">DP 30%</span>
                      <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                        {formatRupiah(dpAmount)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onQuickBook({
                          unitCode: 'A-03',
                          checkInDay: selectedDay,
                          durationMonths,
                        })
                      }
                      className="w-full h-9 px-md rounded bg-light-primary text-light-on-primary border border-brand-accent/40 hover:bg-brand-accent-hover transition-colors duration-150 text-label-lg cursor-pointer whitespace-nowrap"
                    >
                      Pesan Unit A-03
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 FLOATING UI ELEMENTS: Clear side margins on xl+, never overlapping central card */}
          {/* 1. Top-left amber lock countdown */}
          <div className="hidden xl:flex drift-a items-center gap-sm px-md py-sm rounded bg-dark-surface-panel/95 backdrop-blur-md border border-avail-locked/40 shadow-xl absolute top-4 left-0 z-20">
            <Lock className="w-3.5 h-3.5 stroke-[1.75] text-avail-locked shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm text-dark-on-surface tabular-nums whitespace-nowrap">
              A-03 dikunci · {formatCountdown(lockSeconds)}
            </span>
          </div>

          {/* 2. Top-right available rooms count */}
          <div className="hidden xl:flex drift-b items-center gap-sm px-md py-sm rounded bg-dark-surface-panel/90 backdrop-blur-sm border border-avail-open/35 shadow-lg absolute top-14 right-0 z-20">
            <span className="font-mono text-mono-sm text-avail-open tabular-nums whitespace-nowrap">
              {availableRoomsCount} kamar tersedia bulan ini
            </span>
          </div>

          {/* 3. Bottom-left conflict indicator */}
          <div className="hidden xl:flex drift-c items-center gap-sm px-md py-sm rounded bg-dark-surface-panel/90 backdrop-blur-sm border border-avail-conflict/40 shadow-lg absolute bottom-20 left-0 z-20">
            <AlertTriangle
              className="w-3.5 h-3.5 stroke-[1.75] text-avail-conflict shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-mono-sm text-dark-on-surface whitespace-nowrap">
              Tanggal bentrok, sudah dipesan
            </span>
          </div>

          {/* 4. Bottom-right clickable E-Ticket card */}
          <button
            type="button"
            onClick={onOpenSampleTicket}
            title="Lihat pratinjau E-Ticket Check-in"
            className="hidden xl:flex drift-a items-center gap-md p-sm pr-md rounded bg-dark-surface-panel/95 backdrop-blur-md border border-dark-outline hover:border-brand-accent/60 shadow-2xl absolute bottom-0 right-0 z-20 text-left transition-colors duration-150 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-sm bg-light-surface-panel p-1 flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-full h-full text-light-on-surface"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm11-2h2v2h-2v-2zm3 0h2v2h-2v-2zm-3 3h2v2h-2v-2zm3 3h2v2h-2v-2zm-3 0h2v2h-2v-2zm-2-3h2v2h-2v-2z" />
              </svg>
            </div>
            <div className="flex flex-col gap-xs">
              <div className="flex items-center gap-sm font-mono text-mono-sm">
                <span className="text-dark-on-surface">KGN-2026-0412</span>
                <span className="text-dark-on-surface-muted" aria-hidden="true">·</span>
                <span className="text-avail-open">Lunas</span>
              </div>
              <span className="text-body-sm text-dark-on-surface-muted whitespace-nowrap">
                E-ticket Check-in · Kamar B-04
              </span>
            </div>
          </button>

          {/* Compact non-overlapping status strip for < xl viewports */}
          <div className="xl:hidden mt-md max-w-[680px] mx-auto px-sm sm:px-md grid grid-cols-1 sm:grid-cols-3 gap-sm font-mono text-mono-sm">
            <div className="px-md py-sm rounded bg-dark-surface-panel border border-avail-locked/35 flex items-center gap-xs">
              <Lock className="w-3.5 h-3.5 text-avail-locked shrink-0" aria-hidden="true" />
              <span className="text-dark-on-surface tabular-nums truncate">
                A-03 dikunci · {formatCountdown(lockSeconds)}
              </span>
            </div>
            <div className="px-md py-sm rounded bg-dark-surface-panel border border-avail-open/35 flex items-center gap-xs">
              <span className="text-avail-open tabular-nums truncate">
                {availableRoomsCount} kamar tersedia bulan ini
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenSampleTicket}
              className="px-md py-sm rounded bg-dark-surface-panel border border-dark-outline hover:border-brand-accent/60 text-left flex items-center justify-between gap-xs cursor-pointer"
            >
              <span className="text-dark-on-surface truncate">KGN-2026-0412 · Lunas</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
