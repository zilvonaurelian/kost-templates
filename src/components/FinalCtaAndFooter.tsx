import { ArrowRight } from 'lucide-react';

interface FinalCtaAndFooterProps {
  onOpenSearchRooms: () => void;
}

export function FinalCtaAndFooter({ onOpenSearchRooms }: FinalCtaAndFooterProps) {
  return (
    <>
      {/* SECTION 7: FINAL CTA */}
      <section id="kontak" className="scroll-mt-16 relative overflow-hidden py-2xl md:py-3xl border-b border-dark-outline">
        <div className="absolute inset-0 cta-glow pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-2xl mx-auto px-lg text-center flex flex-col items-center gap-lg">
          <h2 className="font-headline text-headline-lg text-dark-on-surface text-balance">
            Temukan kamar yang siap huni hari ini
          </h2>
          <p className="text-body-md text-dark-on-surface-muted">
            Cek ketersediaan langsung dan kunci unit pilihan Anda dalam hitungan menit.
          </p>
          <a
            href="#kamar"
            onClick={onOpenSearchRooms}
            className="inline-flex items-center justify-center gap-sm h-9 px-md rounded bg-light-primary text-light-on-primary border border-brand-accent/40 hover:bg-brand-accent-hover hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap"
          >
            <span className="text-label-lg">Cari Kamar Kosong</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* SECTION 8: FOOTER */}
      <footer className="py-xl bg-dark-surface">
        <div className="max-w-[1280px] mx-auto px-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs">
            <span className="font-headline text-label-lg text-dark-on-surface">
              Kost Griya Nusantara
            </span>
            <span className="text-body-sm text-dark-on-surface-muted">
              Jl. Kemang Timur No. 48, Jakarta Selatan
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-lg font-mono text-mono-sm text-dark-on-surface-muted">
            <a
              href="tel:+628119400248"
              className="hover:text-dark-on-surface transition-colors"
            >
              +62 811-9400-248
            </a>
            <a
              href="mailto:halo@griyanusantara.id"
              className="hover:text-dark-on-surface transition-colors"
            >
              halo@griyanusantara.id
            </a>
            <span className="px-sm py-xs rounded-sm border border-dark-outline text-dark-on-surface-muted">
              Didukung Reserva
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
