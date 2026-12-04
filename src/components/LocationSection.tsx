import { useState } from 'react';
import { LANDMARKS, LandmarkItem } from '../data/kostData';

export function LocationSection() {
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkItem | null>(LANDMARKS[1]);

  return (
    <section id="lokasi" className="scroll-mt-16 py-2xl md:py-3xl border-b border-dark-outline">
      <div className="max-w-[1280px] mx-auto px-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
          {/* Interactive Stylized Map Panel */}
          <div className="lg:col-span-7 relative h-[360px] rounded-md bg-dark-surface-panel border border-dark-outline overflow-hidden">
            <svg viewBox="0 0 700 360" className="w-full h-full" aria-hidden="true">
              <rect width="700" height="360" fill="#111114" />
              <path
                d="M0 90 H700 M0 180 H700 M0 270 H700 M140 0 V360 M350 0 V360 M520 0 V360"
                stroke="#27272A"
                strokeWidth="1"
              />
              <path d="M40 320 L350 180 L660 60" stroke="#3F3F46" strokeWidth="2" fill="none" />
              <path d="M140 30 L520 330" stroke="#27272A" strokeWidth="1.5" fill="none" />

              <text x="24" y="172" fill="#52525B" fontSize="10" fontFamily="Geist Mono, monospace">
                Jl. Kemang Raya
              </text>
              <text x="362" y="340" fill="#52525B" fontSize="10" fontFamily="Geist Mono, monospace">
                Jl. Kemang Timur
              </text>

              {/* Route highlight line from Kost (350, 180) to selected landmark */}
              {selectedLandmark && (
                <line
                  x1="350"
                  y1="180"
                  x2={selectedLandmark.x}
                  y2={selectedLandmark.y}
                  stroke="#6366F1"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
              )}
            </svg>

            {/* Landmark Interactive Pins */}
            {LANDMARKS.map((landmark) => {
              const isSelected = selectedLandmark?.id === landmark.id;
              return (
                <button
                  key={landmark.id}
                  type="button"
                  onClick={() =>
                    setSelectedLandmark((prev) => (prev?.id === landmark.id ? null : landmark))
                  }
                  style={{
                    left: `${(landmark.x / 700) * 100}%`,
                    top: `${(landmark.y / 360) * 100}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`px-2 py-0.5 rounded-sm border font-mono text-mono-sm whitespace-nowrap transition-colors mb-1 ${
                      isSelected
                        ? 'bg-dark-primary-container border-brand-accent text-dark-on-primary-container'
                        : 'bg-dark-surface/95 border-dark-outline text-dark-on-surface-muted group-hover:text-dark-on-surface group-hover:border-dark-outline-strong'
                    }`}
                  >
                    {landmark.name}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full border border-dark-surface transition-transform ${
                      isSelected
                        ? 'bg-brand-accent scale-125'
                        : 'bg-dark-outline-strong group-hover:bg-dark-on-surface-muted'
                    }`}
                  />
                </button>
              );
            })}

            {/* Kost Center Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
              <div className="px-md py-xs rounded-sm bg-dark-surface border border-brand-accent/70 shadow-lg mb-xs">
                <span className="font-mono text-mono-sm text-dark-on-surface whitespace-nowrap">
                  Kost Griya Nusantara
                </span>
              </div>
              <span className="w-4 h-4 rounded-full bg-brand-accent border-2 border-dark-surface shadow-md" />
            </div>

            {selectedLandmark && (
              <div className="absolute bottom-md left-md right-md sm:right-auto px-md py-sm rounded-sm bg-dark-surface/95 border border-dark-outline flex items-center justify-between gap-md">
                <span className="text-body-sm text-dark-on-surface">{selectedLandmark.name}</span>
                <span className="font-mono text-mono-sm text-brand-accent tabular-nums">
                  {selectedLandmark.duration} · {selectedLandmark.distance}
                </span>
              </div>
            )}
          </div>

          {/* Address & Landmarks */}
          <div className="lg:col-span-5">
            <span className="font-mono text-mono-sm uppercase text-brand-accent block mb-xs">
              Lokasi Strategis
            </span>
            <h2 className="font-headline text-headline-lg text-dark-on-surface mb-sm">
              Kemang Timur, Jakarta Selatan
            </h2>
            <p className="text-body-md text-dark-on-surface-muted mb-lg">
              Jl. Kemang Timur No. 48, Bangka, Mampang Prapatan, Jakarta Selatan 12730
            </p>

            <ul className="divide-y divide-dark-outline border-y border-dark-outline">
              {LANDMARKS.map((landmark) => {
                const isSelected = selectedLandmark?.id === landmark.id;
                return (
                  <li key={landmark.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedLandmark((prev) =>
                          prev?.id === landmark.id ? null : landmark
                        )
                      }
                      className={`w-full py-md px-xs flex items-center justify-between text-left transition-colors cursor-pointer ${
                        isSelected ? 'bg-dark-surface-panel' : 'hover:bg-dark-surface-panel/50'
                      }`}
                    >
                      <span
                        className={`text-body-md ${
                          isSelected ? 'text-brand-accent' : 'text-dark-on-surface'
                        }`}
                      >
                        {landmark.name}
                      </span>
                      <span className="font-mono text-mono-sm text-dark-on-surface-muted tabular-nums">
                        {landmark.duration}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
