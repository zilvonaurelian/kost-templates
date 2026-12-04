import { useEffect, useState } from 'react';
import { QrCode, Search, X } from 'lucide-react';
import { BookingRecord, formatRupiah } from '../data/kostData';

interface TenantPortalModalProps {
  isOpen: boolean;
  bookings: BookingRecord[];
  onClose: () => void;
  onSettleRemaining: (ticketCode: string) => void;
  onCancelBooking: (ticketCode: string) => void;
}

export function TenantPortalModal({
  isOpen,
  bookings,
  onClose,
  onSettleRemaining,
  onCancelBooking,
}: TenantPortalModalProps) {
  const [query, setQuery] = useState('');
  const [confirmCancelCode, setConfirmCancelCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmCancelCode(null);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const filteredBookings = bookings.filter((b) => {
    if (!trimmed) return true;
    return (
      b.ticketCode.toLowerCase().includes(trimmed) ||
      b.guestName.toLowerCase().includes(trimmed) ||
      b.guestEmail.toLowerCase().includes(trimmed) ||
      b.unitCode.toLowerCase().includes(trimmed)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-md bg-black/75 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-md bg-dark-surface-panel border border-dark-outline shadow-2xl overflow-hidden my-auto">
        <div className="px-lg py-md border-b border-dark-outline flex items-center justify-between gap-md">
          <div>
            <span className="font-mono text-mono-sm text-brand-accent uppercase block">
              Portal Penghuni &amp; Reservasi
            </span>
            <h2 id="portal-modal-title" className="font-headline text-headline-md text-dark-on-surface">
              E-Ticket &amp; Status Pemesanan
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup portal penghuni"
            className="w-9 h-9 rounded flex items-center justify-center text-dark-on-surface-muted hover:text-dark-on-surface hover:bg-dark-surface-subtle transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-lg space-y-lg">
          <div className="relative">
            <Search className="w-4 h-4 text-dark-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kode tiket (mis. KGN-2026-0412), nama, atau nomor kamar..."
              aria-label="Cari reservasi"
              className="w-full h-10 pl-10 pr-md rounded bg-dark-surface border border-dark-outline text-body-md text-dark-on-surface placeholder:text-dark-on-surface-muted/60 focus:outline-none focus:border-brand-accent"
            />
          </div>

          {filteredBookings.length === 0 ? (
            <div className="py-xl text-center border border-dashed border-dark-outline rounded-md">
              <p className="text-body-md text-dark-on-surface-muted">
                Tidak ada reservasi yang cocok dengan pencarian Anda.
              </p>
            </div>
          ) : (
            <div className="space-y-md max-h-[60vh] overflow-y-auto pr-xs">
              {filteredBookings.map((booking) => {
                const isConfirmingCancel = confirmCancelCode === booking.ticketCode;
                return (
                  <div
                    key={booking.ticketCode}
                    className="rounded-md bg-dark-surface border border-dark-outline p-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md"
                  >
                    <div className="space-y-xs">
                      <div className="flex flex-wrap items-center gap-sm font-mono">
                        <span className="text-title-md text-dark-on-surface">
                          {booking.ticketCode}
                        </span>
                        <span className="text-dark-on-surface-muted" aria-hidden="true">·</span>
                        <span
                          className={`text-mono-sm ${
                            booking.status === 'Lunas'
                              ? 'text-avail-open'
                              : booking.status === 'DP 30%'
                                ? 'text-status-dp'
                                : 'text-avail-conflict'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>

                      <p className="text-body-md text-dark-on-surface">{booking.unitLabel}</p>
                      <p className="text-body-sm text-dark-on-surface-muted">
                        {booking.guestName} · Masuk {booking.checkInDateText} ({booking.durationMonths} bulan)
                      </p>
                      <p className="font-mono text-mono-sm text-dark-on-surface-muted tabular-nums">
                        Terbayar: {formatRupiah(booking.paidAmount)}
                        {booking.remainingAmount > 0 &&
                          booking.status !== 'Dibatalkan' &&
                          ` · Sisa pelunasan: ${formatRupiah(booking.remainingAmount)}`}
                      </p>

                      {booking.status !== 'Dibatalkan' && (
                        <div className="pt-sm flex flex-wrap items-center gap-sm">
                          {booking.remainingAmount > 0 && (
                            <button
                              type="button"
                              onClick={() => onSettleRemaining(booking.ticketCode)}
                              className="h-8 px-md rounded bg-light-primary text-light-on-primary text-label-sm hover:bg-brand-accent-hover transition-colors cursor-pointer whitespace-nowrap"
                            >
                              Lunasi Sisa 70%
                            </button>
                          )}

                          {booking.ticketCode !== 'KGN-2026-0412' &&
                            (isConfirmingCancel ? (
                              <div className="flex items-center gap-xs">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onCancelBooking(booking.ticketCode);
                                    setConfirmCancelCode(null);
                                  }}
                                  className="h-8 px-sm rounded bg-avail-conflict text-white text-label-sm cursor-pointer whitespace-nowrap"
                                >
                                  Ya, Batalkan
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmCancelCode(null)}
                                  className="h-8 px-sm rounded bg-dark-surface-panel border border-dark-outline text-dark-on-surface-muted text-label-sm cursor-pointer whitespace-nowrap"
                                >
                                  Kembali
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmCancelCode(booking.ticketCode)}
                                className="h-8 px-md rounded bg-dark-surface-panel border border-dark-outline text-dark-on-surface-muted hover:text-avail-conflict hover:border-avail-conflict/40 text-label-sm transition-colors cursor-pointer whitespace-nowrap"
                              >
                                Batalkan Reservasi
                              </button>
                            ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-center gap-xs shrink-0 self-center sm:self-auto">
                      <div className="w-16 h-16 rounded-sm bg-light-surface-panel p-1.5 flex items-center justify-center">
                        <QrCode className="w-full h-full text-light-on-surface" />
                      </div>
                      <span className="font-mono text-mono-sm text-dark-on-surface-muted">
                        QR Check-in
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
