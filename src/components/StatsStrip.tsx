import { useEffect, useRef, useState } from 'react';

interface StatsStripProps {
  totalRooms: number;
  occupancyPercent: number;
}

function CountUpNumber({ target }: { target: number }) {
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    setDisplayValue(target);
  }, [target]);

  useEffect(() => {
    const node = elRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            if (target === 0) {
              setDisplayValue(0);
              io.unobserve(entry.target);
              return;
            }
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 18));
            const timer = window.setInterval(() => {
              current += step;
              if (current >= target) {
                setDisplayValue(target);
                window.clearInterval(timer);
              } else {
                setDisplayValue(current);
              }
            }, 25);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [target]);

  return (
    <span ref={elRef} className="tabular-nums">
      {displayValue}
    </span>
  );
}

export function StatsStrip({ totalRooms, occupancyPercent }: StatsStripProps) {
  return (
    <section className="border-b border-dark-outline bg-dark-surface">
      <div className="max-w-[1280px] mx-auto px-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dark-outline">
          <div className="py-lg md:pr-lg flex items-baseline justify-between gap-md">
            <span className="font-mono text-headline-lg text-dark-on-surface tabular-nums">
              <CountUpNumber target={totalRooms} /> kamar
            </span>
            <span className="font-mono text-mono-sm text-dark-on-surface-muted">
              Unit aktif terkelola
            </span>
          </div>

          <div className="py-lg md:px-lg flex items-baseline justify-between gap-md">
            <span className="font-mono text-headline-lg text-dark-on-surface tabular-nums">
              <CountUpNumber target={occupancyPercent} />% tingkat hunian
            </span>
            <span className="font-mono text-mono-sm text-dark-on-surface-muted">
              Rata-rata kuartal ini
            </span>
          </div>

          <div className="py-lg md:pl-lg flex items-baseline justify-between gap-md">
            <span className="font-mono text-headline-lg text-dark-on-surface tabular-nums">
              <CountUpNumber target={0} /> jadwal ganda
            </span>
            <span className="font-mono text-mono-sm text-dark-on-surface-muted">
              Kunci slot real-time
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
