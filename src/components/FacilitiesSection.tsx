import { Bath, Car, ShieldCheck, Shirt, Utensils, Wifi, Wind } from 'lucide-react';
import { FACILITIES, FACILITY_INTERIOR_IMAGE_URL, FacilityItem } from '../data/kostData';
import { SafeImage } from './SafeImage';

function FacilityIcon({ name }: { name: FacilityItem['icon'] }) {
  const iconProps = { className: 'w-4 h-4 stroke-[1.5] text-brand-accent', 'aria-hidden': true as const };
  switch (name) {
    case 'wifi':
      return <Wifi {...iconProps} />;
    case 'wind':
      return <Wind {...iconProps} />;
    case 'bath':
      return <Bath {...iconProps} />;
    case 'car':
      return <Car {...iconProps} />;
    case 'utensils':
      return <Utensils {...iconProps} />;
    case 'shield-check':
      return <ShieldCheck {...iconProps} />;
    case 'shirt':
      return <Shirt {...iconProps} />;
  }
}

export function FacilitiesSection() {
  return (
    <section id="fasilitas" className="scroll-mt-16 py-2xl md:py-3xl border-b border-dark-outline">
      <div className="max-w-[1280px] mx-auto px-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-6">
            <span className="font-mono text-mono-sm uppercase text-brand-accent block mb-xs">
              Fasilitas Bersama &amp; Unit
            </span>
            <h2 className="font-headline text-headline-lg text-dark-on-surface mb-lg">
              Dirancang untuk fokus dan istirahat
            </h2>

            <ul className="divide-y divide-dark-outline border-y border-dark-outline">
              {FACILITIES.map((item) => (
                <li key={item.id} className="py-md flex items-center justify-between gap-md">
                  <span className="flex items-center gap-md">
                    <FacilityIcon name={item.icon} />
                    <span className="text-label-lg text-dark-on-surface">{item.name}</span>
                  </span>
                  <span className="text-body-sm text-dark-on-surface-muted text-right">
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-dark-outline">
              <SafeImage
                src={FACILITY_INTERIOR_IMAGE_URL}
                alt="Area dapur bersama dan lounge Kost Griya Nusantara"
                className="w-full h-[460px] object-cover"
                fallbackLabel="Area Dapur Bersama & Lounge Kost Griya Nusantara"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
