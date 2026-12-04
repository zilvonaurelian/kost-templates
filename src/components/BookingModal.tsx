import { FormEvent, useEffect, useState } from 'react';
import { AlertTriangle, Check, CheckCircle2, Copy, Lock, QrCode, X } from 'lucide-react';
import {
  BookingRecord,
  RoomUnit,
  formatRupiah,
} from '../data/kostData';

interface BookingModalProps {
  unit: RoomUnit | null;
  initialCheckInDay?: number;
  initialDurationMonths?: 1 | 3 | 6 | 12;
  onClose: () => void;
  onConfirmBooking: (booking: BookingRecord) => void;
  onOpenPortal: () => void;
}

const DECEMBER_DAYS = Array.from({ length: 28 }, (_, idx) => idx + 1);
const DURATIONS: Array<1 | 3 | 6 | 12> = [1, 3, 6, 12];

export function BookingModal({
  unit,
  initialCheckInDay = 9,
  initialDurationMonths = 1,
  onClose,
  onConfirmBooking,
  onOpenPortal,
}: BookingModalProps) {
  const [step, setStep] = useState<'select' | 'checkout' | 'ticket'>('select');
  const [selectedDay, setSelectedDay] = useState<number>(initialCheckInDay);
  const [durationMonths, setDurationMonths] = useState<1 | 3 | 6 | 12>(initialDurationMonths);
  const [paymentScheme, setPaymentScheme] = useState<'dp' | 'full'>('dp');
  const [paymentMethod, setPaymentMethod] = useState<'QRIS' | 'VA BCA' | 'VA Mandiri'>('QRIS');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [calendarError, setCalendarError] = useState<string | null>(null);
  const [lockSeconds, setLockSeconds] = useState<number>(10 * 60);
  const [completedTicket, setCompletedTicket] = useState<BookingRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!unit) return;
    setStep('select');
    const isInitialBlocked =
      unit.occupiedDays.includes(initialCheckInDay) ||
      unit.conflictDays.includes(initialCheckInDay);
    if (isInitialBlocked) {
      const firstOpen =
        DECEMBER_DAYS.find(
          (d) =>
            d >= 3 &&
            !unit.occupiedDays.includes(d) &&
            !unit.conflictDays.includes(d)
        ) || 10;
      setSelectedDay(firstOpen);
    } else {
      setSelectedDay(initialCheckInDay >= 3 ? initialCheckInDay : 9);
    }
    setDurationMonths(initialDurationMonths);
    setCalendarError(null);
    setFormError(null);
    setLockSeconds(10 * 60);
    setCompletedTicket(null);
    setCopiedCode(false);
  }, [unit, initialCheckInDay, initialDurationMonths]);

  useEffect(() => {
    if (!unit || step !== 'checkout') return;
    const timer = window.setInterval(() => {
      setLockSeconds((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [unit, step]);

  useEffect(() => {
    if (!unit) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [unit, onClose]);

  if (!unit) return null;

  const totalAmount = unit.monthlyPrice * durationMonths;
  const paidAmount = paymentScheme === 'dp' ? Math.round(totalAmount * 0.3) : totalAmount;
  const remainingAmount = totalAmount - paidAmount;

  const formatCountdown = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleSelectCalendarDay = (day: number) => {
    if (day < 3 || unit.occupiedDays.includes(day)) {
      setCalendarError(`Tanggal ${day} Desember 2026 sudah terisi penghuni aktif.`);
      return;
    }
    if (unit.conflictDays.includes(day)) {
      setCalendarError(`Tanggal ${day} Desember 2026 bentrok, sudah dipesan penghuni lain.`);
      return;
    }
    setCalendarError(null);
    setSelectedDay(day);
  };

  const handleProceedToCheckout = () => {
    if (
      unit.occupiedDays.includes(selectedDay) ||
      unit.conflictDays.includes(selectedDay)
    ) {
      setCalendarError('Pilih tanggal masuk yang tersedia terlebih dahulu.');
      return;
    }
    setLockSeconds(600);
    setStep('checkout');
  };

  const handleConfirmPayment = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedPhone = guestPhone.trim();
    const trimmedEmail = guestEmail.trim();

    if (trimmedName.length < 3) {
      setFormError('Masukkan nama lengkap minimal 3 karakter.');
      return;
    }
    if (!/^[0-9+\-\s]{9,16}$/.test(trimmedPhone)) {
      setFormError('Masukkan nomor WhatsApp yang valid (contoh: 0812-3456-7890).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Masukkan alamat email yang valid untuk pengiriman e-ticket.');
      return;
    }

    setFormError(null);

    const ticketNum = String(Math.floor(1000 + Math.random() * 9000));
    const ticket: BookingRecord = {
      ticketCode: `KGN-2026-${ticketNum}`,
      unitCode: unit.code,
      unitLabel: `Kamar ${unit.code} · ${unit.tierName.replace('Kamar ', '')} Lantai ${unit.floor}`,
      tierId: unit.tierId,
      checkInDay: selectedDay,
      checkInDateText: `${selectedDay} Desember 2026`,
      durationMonths,
      paymentScheme,
      paymentMethod,
      monthlyPrice: unit.monthlyPrice,
      totalAmount,
      paidAmount,
      remainingAmount,
      status: paymentScheme === 'full' ? 'Lunas' : 'DP 30%',
      guestName: trimmedName,
      guestPhone: trimmedPhone,
      guestEmail: trimmedEmail,
      notes: notes.trim() || undefined,
      createdAt: 'Baru saja',
    };

    setCompletedTicket(ticket);
    onConfirmBooking(ticket);
    setStep('ticket');
  };

  const handleCopyTicketCode = async () => {
    if (!completedTicket) return;
    try {
      await navigator.clipboard.writeText(completedTicket.ticketCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // ignore clipboard errors in restricted frames
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-md bg-black/75 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-md bg-dark-surface-panel border border-dark-outline shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="px-lg py-md border-b border-dark-outline flex items-center justify-between gap-md">
          <div>
            <span className="font-mono text-mono-sm text-brand-accent uppercase block">
              {step === 'select'
                ? 'Langkah 1 dari 2 · Konfigurasi Sewa'
                : step === 'checkout'
                  ? 'Langkah 2 dari 2 · Kunci Slot & Pembayaran'
                  : 'Reservasi Terkonfirmasi'}
            </span>
            <h2 id="booking-modal-title" className="font-headline text-headline-md text-dark-on-surface">
              Kamar {unit.code} · {unit.tierName} (Lantai {unit.floor})
            </h2>
            <p className="text-body-sm text-dark-on-surface-muted mt-0.5">
              {unit.sizeSqm} m² · {unit.specs.join(' · ')}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela pemesanan"
            className="w-9 h-9 rounded flex items-center justify-center text-dark-on-surface-muted hover:text-dark-on-surface hover:bg-dark-surface-subtle transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 1: Select Date, Duration, Payment Scheme */}
        {step === 'select' && (
          <div className="p-lg space-y-lg">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
              <div className="md:col-span-7">
                <div className="flex items-center justify-between mb-sm">
                  <span className="text-label-lg text-dark-on-surface">Desember 2026</span>
                  <span className="font-mono text-mono-sm text-dark-on-surface-muted">
                    Pilih tanggal check-in
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-xs font-mono text-mono-sm tabular-nums">
                  {DECEMBER_DAYS.map((day) => {
                    const isOccupied = day < 3 || unit.occupiedDays.includes(day);
                    const isConflict = unit.conflictDays.includes(day);
                    const isLocked = unit.lockedDays.includes(day);
                    const isSelected = selectedDay === day;

                    let cls = 'h-9 flex items-center justify-center rounded-sm transition-all ';
                    if (isOccupied) {
                      cls +=
                        'bg-dark-primary-container text-dark-on-primary-container border border-avail-occupied/40 cursor-not-allowed opacity-70';
                    } else if (isConflict) {
                      cls +=
                        'bg-avail-conflict/30 text-avail-conflict-bg border border-avail-conflict/50 cursor-not-allowed';
                    } else if (isLocked) {
                      cls +=
                        'bg-hatched-amber-dark text-avail-locked-bg border border-avail-locked/60 font-semibold cursor-pointer';
                    } else {
                      cls +=
                        'bg-avail-open/15 text-avail-open border border-avail-open/30 hover:bg-avail-open/25 cursor-pointer';
                    }

                    if (isSelected && !isOccupied && !isConflict) {
                      cls +=
                        ' ring-2 ring-brand-accent ring-offset-1 ring-offset-dark-surface-panel font-semibold';
                    }

                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => handleSelectCalendarDay(day)}
                        className={cls}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-sm flex flex-wrap items-center gap-md font-mono text-mono-sm text-dark-on-surface-muted">
                  <span className="inline-flex items-center gap-xs">
                    <span className="w-2.5 h-2.5 rounded-sm bg-avail-open/40 border border-avail-open/60" />
                    Tersedia
                  </span>
                  <span className="inline-flex items-center gap-xs">
                    <span className="w-2.5 h-2.5 rounded-sm bg-dark-primary-container border border-avail-occupied/60" />
                    Terisi
                  </span>
                  <span className="inline-flex items-center gap-xs">
                    <span className="w-2.5 h-2.5 rounded-sm bg-avail-conflict/40 border border-avail-conflict/60" />
                    Bentrok
                  </span>
                </div>

                {calendarError && (
                  <div className="mt-sm px-sm py-xs rounded-sm bg-avail-conflict/15 border border-avail-conflict/40 flex items-center gap-xs text-body-sm text-avail-conflict-bg">
                    <AlertTriangle className="w-4 h-4 text-avail-conflict shrink-0" />
                    <span>{calendarError}</span>
                  </div>
                )}
              </div>

              <div className="md:col-span-5 flex flex-col justify-between gap-md">
                <div className="space-y-md">
                  <div>
                    <span className="font-mono text-mono-sm text-dark-on-surface-muted block mb-xs">
                      Lama sewa
                    </span>
                    <div className="grid grid-cols-2 gap-xs p-xs rounded bg-dark-surface border border-dark-outline">
                      {DURATIONS.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setDurationMonths(m)}
                          className={`py-1.5 rounded-sm font-mono text-mono-sm transition-colors cursor-pointer ${
                            durationMonths === m
                              ? 'bg-dark-surface-subtle text-dark-on-surface border border-dark-outline'
                              : 'text-dark-on-surface-muted hover:text-dark-on-surface border border-transparent'
                          }`}
                        >
                          {m} Bulan
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-mono text-mono-sm text-dark-on-surface-muted block mb-xs">
                      Skema pembayaran
                    </span>
                    <div className="grid grid-cols-2 gap-xs p-xs rounded bg-dark-surface border border-dark-outline">
                      <button
                        type="button"
                        onClick={() => setPaymentScheme('dp')}
                        className={`py-1.5 rounded-sm font-mono text-mono-sm transition-colors cursor-pointer ${
                          paymentScheme === 'dp'
                            ? 'bg-dark-surface-subtle text-dark-on-surface border border-dark-outline'
                            : 'text-dark-on-surface-muted hover:text-dark-on-surface border border-transparent'
                        }`}
                      >
                        DP 30%
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentScheme('full')}
                        className={`py-1.5 rounded-sm font-mono text-mono-sm transition-colors cursor-pointer ${
                          paymentScheme === 'full'
                            ? 'bg-dark-surface-subtle text-dark-on-surface border border-dark-outline'
                            : 'text-dark-on-surface-muted hover:text-dark-on-surface border border-transparent'
                        }`}
                      >
                        Lunas 100%
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-md border-t border-dark-outline space-y-xs">
                  <div className="flex items-center justify-between text-body-sm text-dark-on-surface-muted">
                    <span>Tanggal masuk</span>
                    <span className="font-mono text-dark-on-surface">{selectedDay} Des 2026</span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm text-dark-on-surface-muted">
                    <span>Total sewa ({durationMonths} bln)</span>
                    <span className="font-mono tabular-nums">{formatRupiah(totalAmount)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-xs border-t border-dark-outline">
                    <span className="text-label-lg text-dark-on-surface">
                      {paymentScheme === 'dp' ? 'Bayar sekarang (DP 30%)' : 'Bayar sekarang (Lunas)'}
                    </span>
                    <span className="font-mono text-title-md text-brand-accent tabular-nums">
                      {formatRupiah(paidAmount)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-md border-t border-dark-outline flex flex-wrap items-center justify-between gap-md">
              <span className="text-body-sm text-dark-on-surface-muted">
                Slot kamar akan dikunci selama 10 menit saat Anda melanjutkan.
              </span>
              <button
                type="button"
                onClick={handleProceedToCheckout}
                className="inline-flex items-center justify-center gap-sm h-10 px-lg rounded bg-light-primary text-light-on-primary border border-brand-accent/40 hover:bg-brand-accent-hover transition-colors text-label-lg cursor-pointer whitespace-nowrap"
              >
                <Lock className="w-4 h-4" />
                <span>Kunci Slot &amp; Lanjutkan</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Lock Timer + Guest Form + Payment */}
        {step === 'checkout' && (
          <form onSubmit={handleConfirmPayment} className="p-lg space-y-lg">
            <div className="px-md py-sm rounded bg-avail-locked/15 border border-avail-locked/40 flex items-center justify-between gap-md">
              <div className="flex items-center gap-sm">
                <Lock className="w-4 h-4 text-avail-locked shrink-0" />
                <span className="text-body-sm text-dark-on-surface">
                  Kamar {unit.code} dikunci untuk Anda ({selectedDay} Des 2026 · {durationMonths} bulan)
                </span>
              </div>
              <span className="font-mono text-mono-md text-avail-locked tabular-nums shrink-0">
                Sisa {formatCountdown(lockSeconds)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <div>
                <label
                  htmlFor="guest-name"
                  className="block font-mono text-mono-sm text-dark-on-surface-muted mb-xs"
                >
                  Nama Lengkap
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Contoh: Raka Pratama"
                  required
                  className="w-full h-10 px-md rounded bg-dark-surface border border-dark-outline text-body-md text-dark-on-surface placeholder:text-dark-on-surface-muted/50 focus:outline-none focus:border-brand-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="guest-phone"
                  className="block font-mono text-mono-sm text-dark-on-surface-muted mb-xs"
                >
                  Nomor WhatsApp
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="0812-3456-7890"
                  required
                  className="w-full h-10 px-md rounded bg-dark-surface border border-dark-outline text-body-md text-dark-on-surface placeholder:text-dark-on-surface-muted/50 focus:outline-none focus:border-brand-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="guest-email"
                  className="block font-mono text-mono-sm text-dark-on-surface-muted mb-xs"
                >
                  Email untuk E-Ticket
                </label>
                <input
                  id="guest-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="nama@email.com"
                  required
                  className="w-full h-10 px-md rounded bg-dark-surface border border-dark-outline text-body-md text-dark-on-surface placeholder:text-dark-on-surface-muted/50 focus:outline-none focus:border-brand-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="guest-notes"
                  className="block font-mono text-mono-sm text-dark-on-surface-muted mb-xs"
                >
                  Perkiraan Jam Tiba (Opsional)
                </label>
                <input
                  id="guest-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Tiba pukul 15:00 WIB"
                  className="w-full h-10 px-md rounded bg-dark-surface border border-dark-outline text-body-md text-dark-on-surface placeholder:text-dark-on-surface-muted/50 focus:outline-none focus:border-brand-accent"
                />
              </div>
            </div>

            <div>
              <span className="block font-mono text-mono-sm text-dark-on-surface-muted mb-xs">
                Metode Pembayaran
              </span>
              <div className="grid grid-cols-3 gap-sm">
                {(['QRIS', 'VA BCA', 'VA Mandiri'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`h-10 px-md rounded font-mono text-mono-sm border transition-colors cursor-pointer ${
                      paymentMethod === method
                        ? 'bg-dark-primary-container border-brand-accent text-dark-on-primary-container'
                        : 'bg-dark-surface border-dark-outline text-dark-on-surface-muted hover:text-dark-on-surface'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            {formError && (
              <div className="px-md py-sm rounded bg-avail-conflict/15 border border-avail-conflict/40 text-body-sm text-avail-conflict-bg">
                {formError}
              </div>
            )}

            <div className="pt-md border-t border-dark-outline flex flex-wrap items-center justify-between gap-md">
              <div>
                <span className="text-body-sm text-dark-on-surface-muted block">
                  Total bayar ({paymentScheme === 'dp' ? 'DP 30%' : 'Lunas'})
                </span>
                <span className="font-mono text-headline-md text-dark-on-surface tabular-nums">
                  {formatRupiah(paidAmount)}
                </span>
                {remainingAmount > 0 && (
                  <span className="block font-mono text-mono-sm text-dark-on-surface-muted tabular-nums">
                    Sisa {formatRupiah(remainingAmount)} dibayar saat check-in
                  </span>
                )}
              </div>

              <div className="flex items-center gap-sm">
                <button
                  type="button"
                  onClick={() => setStep('select')}
                  className="h-10 px-md rounded bg-dark-surface text-dark-on-surface-muted border border-dark-outline hover:text-dark-on-surface transition-colors text-label-lg cursor-pointer"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  className="h-10 px-lg rounded bg-light-primary text-light-on-primary border border-brand-accent/40 hover:bg-brand-accent-hover transition-colors text-label-lg cursor-pointer whitespace-nowrap"
                >
                  Bayar &amp; Terbitkan E-Ticket
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Step 3: Instant E-Ticket */}
        {step === 'ticket' && completedTicket && (
          <div className="p-lg space-y-lg">
            <div className="flex items-center gap-sm text-avail-open">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span className="text-label-lg">
                Pembayaran berhasil diverifikasi · E-Ticket Check-in Anda telah terbit
              </span>
            </div>

            <div className="rounded-md bg-dark-surface border border-dark-outline p-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-lg">
              <div className="space-y-sm">
                <div className="flex flex-wrap items-center gap-sm font-mono">
                  <span className="text-title-md text-dark-on-surface">
                    {completedTicket.ticketCode}
                  </span>
                  <span className="text-dark-on-surface-muted" aria-hidden="true">·</span>
                  <span
                    className={`text-mono-sm ${
                      completedTicket.status === 'Lunas'
                        ? 'text-avail-open'
                        : 'text-status-dp'
                    }`}
                  >
                    {completedTicket.status}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyTicketCode}
                    className="inline-flex items-center gap-xs px-2 py-0.5 rounded-sm bg-dark-surface-panel border border-dark-outline text-mono-sm text-dark-on-surface-muted hover:text-dark-on-surface cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-3 h-3 text-avail-open" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedCode ? 'Tersalin' : 'Salin'}</span>
                  </button>
                </div>
                <p className="text-body-md text-dark-on-surface">{completedTicket.unitLabel}</p>
                <p className="text-body-sm text-dark-on-surface-muted">
                  Penghuni: {completedTicket.guestName} · {completedTicket.guestPhone}
                </p>
                <p className="font-mono text-mono-sm text-dark-on-surface-muted">
                  Check-in: {completedTicket.checkInDateText} (13:00–21:00 WIB) ·{' '}
                  {completedTicket.durationMonths} bulan
                </p>
                <p className="font-mono text-mono-sm text-dark-on-surface tabular-nums">
                  Dibayar ({completedTicket.paymentMethod}):{' '}
                  {formatRupiah(completedTicket.paidAmount)}
                  {completedTicket.remainingAmount > 0 &&
                    ` · Sisa saat check-in: ${formatRupiah(completedTicket.remainingAmount)}`}
                </p>
              </div>

              <div className="flex flex-col items-center gap-xs shrink-0 self-center sm:self-auto">
                <div className="w-24 h-24 rounded bg-light-surface-panel p-2 flex items-center justify-center">
                  <QrCode className="w-full h-full text-light-on-surface" />
                </div>
                <span className="font-mono text-mono-sm text-dark-on-surface-muted">
                  Pindai di resepsionis
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-md pt-sm border-t border-dark-outline">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPortal();
                }}
                className="text-body-sm text-brand-accent hover:underline cursor-pointer"
              >
                Lihat di Portal Penghuni
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-10 px-lg rounded bg-light-primary text-light-on-primary border border-brand-accent/40 hover:bg-brand-accent-hover transition-colors text-label-lg cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
