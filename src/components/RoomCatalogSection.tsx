import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Lock } from 'lucide-react';
import {
  ROOM_TIERS,
  RoomTierId,
  RoomUnit,
  formatRupiah,
} from '../data/kostData';
import { SafeImage } from './SafeImage';

interface RoomCatalogSectionProps {
  units: RoomUnit[];
  showAllMatrix: boolean;
  onToggleMatrix: (open: boolean) => void;
  onSelectUnitForBooking: (unit: RoomUnit) => void;
}

export function RoomCatalogSection({
  units,
  showAllMatrix,
  onToggleMatrix,
  onSelectUnitForBooking,
}: RoomCatalogSectionProps) {
  const [activeTierId, setActiveTierId] = useState<RoomTierId>('deluxe');
  const [filterTier, setFilterTier] = useState<'all' | RoomTierId>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'open'>('all');

  const activeTier = ROOM_TIERS.find((t) => t.id === activeTierId) || ROOM_TIERS[1];

  const getTierAvailability = (tierId: RoomTierId) => {
    const tierUnits = units.filter((u) => u.tierId === tierId);
    const openUnits = tierUnits.filter((u) => u.status === 'open');
    const lockedUnits = tierUnits.filter((u) => u.status === 'locked');
    return {
      openCount: openUnits.length,
      lockedCount: lockedUnits.length,
    };
  };

  const activeStats = getTierAvailability(activeTier.id);

  const filteredUnits = units.filter((u) => {
    if (filterTier !== 'all' && u.tierId !== filterTier) return false;
    if (filterStatus === 'open' && u.status !== 'open') return false;
    return true;
  });

  return (
    <section id="kamar" className="scroll-mt-16 py-2xl md:py-3xl border-b border-dark-outline">
      <div className="max-w-[1280px] mx-auto px-lg">
        <div className="flex flex-wrap items-end justify-between gap-md mb-xl">
          <div>
            <span className="font-mono text-mono-sm uppercase text-brand-accent block mb-xs">
              Pilihan Unit
            </span>
            <h2 className="font-headline text-headline-lg text-dark-on-surface">
              Tipe kamar &amp; ketersediaan langsung
            </h2>
          </div>
          <span className="font-mono text-mono-sm text-dark-on-surface-muted">
            Diperbarui otomatis setiap 10 detik
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Featured Room Photo (7 cols) */}
          <div className="lg:col-span-7 relative rounded-md overflow-hidden border border-dark-outline">
            <SafeImage
              src={activeTier.image}
              alt={activeTier.imageAlt}
              className="w-full h-[360px] md:h-[420px] object-cover"
              fallbackLabel={activeTier.headline}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/50 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-0 inset-x-0 p-lg flex flex-wrap items-end justify-between gap-md">
              <div>
                <p className="font-mono text-mono-sm text-avail-open mb-xs tabular-nums">
                  Tersedia · {activeStats.openCount} unit
                </p>
                <h3 className="font-headline text-headline-md text-dark-on-surface">
                  {activeTier.headline}
                </h3>
                <p className="text-body-sm text-dark-on-surface-muted mt-xs">
                  {activeTier.detailedSpecs}
                </p>
              </div>
              <div className="text-right">
                <span className="font-mono text-mono-md text-dark-on-surface tabular-nums block">
                  {formatRupiah(activeTier.monthlyPrice)}
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface-muted">/ bulan</span>
              </div>
            </div>
          </div>

          {/* 3 Room Types Thin-Divider List (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="divide-y divide-dark-outline border-y border-dark-outline">
              {ROOM_TIERS.map((tier) => {
                const { openCount, lockedCount } = getTierAvailability(tier.id);
                const isSelected = activeTierId === tier.id;
                const isLockedDisplay = tier.id === 'deluxe' && lockedCount > 0;

                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setActiveTierId(tier.id)}
                    className={`w-full py-lg px-sm flex items-center justify-between gap-md text-left transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-dark-surface-panel/70'
                        : 'hover:bg-dark-surface-panel/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-sm">
                        <h3 className="font-headline text-title-md text-dark-on-surface">
                          {tier.name}
                        </h3>
                        {isSelected && (
                          <span className="font-mono text-mono-sm text-brand-accent">
                            · Dipilih
                          </span>
                        )}
                      </div>
                      <p className="text-body-sm text-dark-on-surface-muted mt-xs">
                        {tier.summarySpecs}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-mono-md text-dark-on-surface tabular-nums block">
                        {formatRupiah(tier.monthlyPrice)}
                      </span>
                      {isLockedDisplay ? (
                        <span className="inline-block mt-xs font-mono text-mono-sm text-avail-locked tabular-nums">
                          Tersedia ({openCount}) · 1 dikunci
                        </span>
                      ) : (
                        <span className="inline-block mt-xs font-mono text-mono-sm text-avail-open tabular-nums">
                          Tersedia ({openCount})
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-lg flex flex-wrap items-center gap-sm">
              <button
                type="button"
                onClick={() => onToggleMatrix(!showAllMatrix)}
                className="inline-flex items-center justify-center gap-sm h-10 px-lg rounded bg-dark-surface-panel text-dark-on-surface border border-dark-outline hover:bg-dark-surface-subtle hover:border-dark-outline-strong transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span className="text-label-lg">
                  {showAllMatrix ? 'Sembunyikan daftar unit' : 'Lihat semua kamar'}
                </span>
                {showAllMatrix ? (
                  <ChevronUp className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  const firstAvailable =
                    units.find((u) => u.tierId === activeTierId && u.status === 'open') ||
                    units.find((u) => u.tierId === activeTierId) ||
                    units[0];
                  onSelectUnitForBooking(firstAvailable);
                }}
                className="inline-flex items-center justify-center gap-sm h-10 px-lg rounded bg-light-primary text-light-on-primary border border-brand-accent/40 hover:bg-brand-accent-hover transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span className="text-label-lg">Pesan {activeTier.name}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Full 24-Unit Availability Explorer */}
        {showAllMatrix && (
          <div className="mt-2xl pt-xl border-t border-dark-outline">
            <div className="flex flex-wrap items-center justify-between gap-md mb-lg">
              <div>
                <h3 className="font-headline text-headline-md text-dark-on-surface">
                  Daftar 24 Unit &amp; Status Real-Time
                </h3>
                <p className="text-body-sm text-dark-on-surface-muted mt-xs tabular-nums">
                  Menampilkan {filteredUnits.length} dari {units.length} unit ·{' '}
                  {filteredUnits.filter((u) => u.status === 'open').length} siap huni
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-sm">
                <div className="flex items-center gap-xs p-xs rounded bg-dark-surface-panel border border-dark-outline">
                  {(
                    [
                      { id: 'all', label: 'Semua Tipe' },
                      { id: 'standard', label: 'Standard' },
                      { id: 'deluxe', label: 'Deluxe' },
                      { id: 'studio', label: 'Studio' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilterTier(tab.id)}
                      className={`px-sm py-1 rounded-sm font-mono text-mono-sm transition-colors cursor-pointer whitespace-nowrap ${
                        filterTier === tab.id
                          ? 'bg-dark-surface-subtle text-dark-on-surface border border-dark-outline'
                          : 'text-dark-on-surface-muted hover:text-dark-on-surface border border-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-xs p-xs rounded bg-dark-surface-panel border border-dark-outline">
                  <button
                    type="button"
                    onClick={() => setFilterStatus('all')}
                    className={`px-sm py-1 rounded-sm font-mono text-mono-sm transition-colors cursor-pointer whitespace-nowrap ${
                      filterStatus === 'all'
                        ? 'bg-dark-surface-subtle text-dark-on-surface border border-dark-outline'
                        : 'text-dark-on-surface-muted hover:text-dark-on-surface border border-transparent'
                    }`}
                  >
                    Semua Status
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterStatus('open')}
                    className={`px-sm py-1 rounded-sm font-mono text-mono-sm transition-colors cursor-pointer whitespace-nowrap ${
                      filterStatus === 'open'
                        ? 'bg-avail-open/20 text-avail-open border border-avail-open/30'
                        : 'text-dark-on-surface-muted hover:text-dark-on-surface border border-transparent'
                    }`}
                  >
                    Hanya Tersedia
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
              {filteredUnits.map((unit) => {
                const isOpen = unit.status === 'open';
                const isLocked = unit.status === 'locked';

                return (
                  <div
                    key={unit.id}
                    className="rounded-md bg-dark-surface-panel border border-dark-outline p-md flex flex-col justify-between gap-md hover:border-dark-outline-strong transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-sm mb-sm">
                        <span className="font-mono text-title-md text-dark-on-surface">
                          Kamar {unit.code}
                        </span>
                        {isOpen ? (
                          <span className="font-mono text-mono-sm text-avail-open">
                            Tersedia
                          </span>
                        ) : isLocked ? (
                          <span className="inline-flex items-center gap-xs font-mono text-mono-sm text-avail-locked">
                            <Lock className="w-3 h-3" aria-hidden="true" />
                            Dikunci
                          </span>
                        ) : (
                          <span className="font-mono text-mono-sm text-dark-on-surface-muted">
                            Terisi
                          </span>
                        )}
                      </div>

                      <div className="text-body-sm text-dark-on-surface-muted">
                        {unit.tierName} · Lantai {unit.floor} · {unit.sizeSqm} m²
                      </div>

                      <div className="mt-sm font-mono text-mono-md text-dark-on-surface tabular-nums">
                        {formatRupiah(unit.monthlyPrice)}{' '}
                        <span className="text-mono-sm text-dark-on-surface-muted">/ bln</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectUnitForBooking(unit)}
                      disabled={unit.status === 'occupied'}
                      className={`w-full h-9 px-md rounded text-label-lg transition-colors whitespace-nowrap ${
                        unit.status === 'occupied'
                          ? 'bg-dark-surface text-dark-on-surface-muted border border-dark-outline cursor-not-allowed opacity-60'
                          : 'bg-dark-surface-subtle text-dark-on-surface border border-dark-outline hover:border-brand-accent/60 hover:bg-brand-accent/15 cursor-pointer'
                      }`}
                    >
                      {unit.status === 'occupied'
                        ? 'Sedang Dihuni'
                        : isLocked
                          ? 'Lanjutkan Kunci Slot'
                          : 'Pilih & Pesan'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-lg flex justify-center">
              <button
                type="button"
                onClick={() => onToggleMatrix(false)}
                className="inline-flex items-center gap-xs text-body-sm text-dark-on-surface-muted hover:text-dark-on-surface cursor-pointer"
              >
                <ChevronDown className="w-4 h-4 rotate-180" aria-hidden="true" />
                Tutup daftar lengkap unit
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
