import { Calendar, Lock, QrCode } from 'lucide-react';

export function HowToBookSection() {
  return (
    <section id="cara-pesan" className="scroll-mt-16 py-2xl md:py-3xl border-b border-dark-outline">
      <div className="max-w-[1280px] mx-auto px-lg">
        <div className="max-w-2xl mb-2xl">
          <span className="font-mono text-mono-sm uppercase text-brand-accent block mb-xs">
            Alur Pemesanan
          </span>
          <h2 className="font-headline text-headline-lg text-dark-on-surface text-balance">
            Dari pilih kamar hingga check-in dalam lima langkah
          </h2>
        </div>

        <div className="relative">
          {/* Thin connecting line across desktop steps */}
          <div
            className="hidden lg:block absolute top-14 left-8 right-8 h-px bg-dark-outline"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-lg relative">
            {/* Step 1 */}
            <div className="flex flex-col gap-md">
              <div className="h-28 rounded bg-dark-surface-panel border border-dark-outline p-md flex flex-col justify-between">
                <span className="font-mono text-mono-sm text-dark-on-surface-muted">01</span>
                <div className="flex items-center justify-between px-sm py-1.5 rounded-sm bg-dark-surface border border-dark-outline">
                  <span className="font-mono text-mono-sm text-dark-on-surface">15 Des</span>
                  <Calendar className="w-3.5 h-3.5 stroke-[1.5] text-brand-accent" aria-hidden="true" />
                </div>
              </div>
              <div>
                <h3 className="text-label-lg text-dark-on-surface">
                  Pilih kamar &amp; tanggal masuk
                </h3>
                <p className="text-body-sm text-dark-on-surface-muted mt-xs">
                  Tentukan tipe kamar dan durasi sewa sesuai kebutuhan.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col gap-md">
              <div className="h-28 rounded bg-dark-surface-panel border border-dark-outline p-md flex flex-col justify-between">
                <span className="font-mono text-mono-sm text-dark-on-surface-muted">02</span>
                <div className="flex items-center gap-xs px-sm py-1.5 rounded-sm bg-avail-open/15 border border-avail-open/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-avail-open" aria-hidden="true" />
                  <span className="font-mono text-mono-sm text-avail-open">Tersedia</span>
                </div>
              </div>
              <div>
                <h3 className="text-label-lg text-dark-on-surface">
                  Cek ketersediaan otomatis
                </h3>
                <p className="text-body-sm text-dark-on-surface-muted mt-xs">
                  Sistem memverifikasi kalender real-time tanpa bentrok.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col gap-md">
              <div className="h-28 rounded bg-dark-surface-panel border border-dark-outline p-md flex flex-col justify-between">
                <span className="font-mono text-mono-sm text-dark-on-surface-muted">03</span>
                <div className="flex items-center gap-xs px-sm py-1.5 rounded-sm bg-avail-locked/15 border border-avail-locked/35">
                  <Lock className="w-3 h-3 stroke-[1.75] text-avail-locked" aria-hidden="true" />
                  <span className="font-mono text-mono-sm text-avail-locked tabular-nums">
                    Sisa 09:42
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-label-lg text-dark-on-surface">Slot dikunci sementara</h3>
                <p className="text-body-sm text-dark-on-surface-muted mt-xs">
                  Kamar ditahan 10 menit khusus untuk Anda saat checkout.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col gap-md">
              <div className="h-28 rounded bg-dark-surface-panel border border-dark-outline p-md flex flex-col justify-between">
                <span className="font-mono text-mono-sm text-dark-on-surface-muted">04</span>
                <div className="flex items-center justify-between px-sm py-1.5 rounded-sm bg-dark-surface border border-dark-outline">
                  <span className="font-mono text-mono-sm text-dark-on-surface">QRIS / VA</span>
                  <span className="font-mono text-mono-sm text-status-dp">DP 30%</span>
                </div>
              </div>
              <div>
                <h3 className="text-label-lg text-dark-on-surface">Bayar lunas atau DP</h3>
                <p className="text-body-sm text-dark-on-surface-muted mt-xs">
                  Pilih pelunasan penuh atau uang muka untuk mengunci unit.
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col gap-md">
              <div className="h-28 rounded bg-dark-surface-panel border border-dark-outline p-md flex flex-col justify-between">
                <span className="font-mono text-mono-sm text-dark-on-surface-muted">05</span>
                <div className="flex items-center justify-between px-sm py-1.5 rounded-sm bg-status-checkin/20 border border-brand-accent/35">
                  <QrCode className="w-3.5 h-3.5 stroke-[1.5] text-brand-accent" aria-hidden="true" />
                  <span className="font-mono text-mono-sm text-dark-on-surface">Check-in</span>
                </div>
              </div>
              <div>
                <h3 className="text-label-lg text-dark-on-surface">E-ticket QR untuk check-in</h3>
                <p className="text-body-sm text-dark-on-surface-muted mt-xs">
                  Tunjukkan kode QR saat tiba untuk serah terima kunci.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
