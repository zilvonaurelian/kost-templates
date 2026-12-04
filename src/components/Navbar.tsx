import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenPortal: () => void;
  onOpenSearchRooms: () => void;
  bookingCount: number;
}

const NAV_LINKS = [
  { href: '#kamar', label: 'Kamar' },
  { href: '#fasilitas', label: 'Fasilitas' },
  { href: '#cara-pesan', label: 'Cara Pesan' },
  { href: '#lokasi', label: 'Lokasi' },
  { href: '#kontak', label: 'Kontak' },
];

export function Navbar({ onOpenPortal, onOpenSearchRooms, bookingCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-dark-surface/85 backdrop-blur-md border-b border-dark-outline">
      <div className="max-w-[1280px] mx-auto px-lg h-16 flex items-center justify-between gap-md md:gap-lg">
        <a
          href="#"
          className="flex items-center gap-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
        >
          <span className="w-7 h-7 rounded-sm bg-dark-surface-subtle border border-dark-outline flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M2.5 7L8 2.5L13.5 7V13.5H10V9.5H6V13.5H2.5V7Z"
                stroke="#6366F1"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-headline text-label-lg text-dark-on-surface tracking-tight whitespace-nowrap shrink-0">
            Kost Griya Nusantara
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-lg">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-body-sm text-dark-on-surface-muted hover:text-dark-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-sm shrink-0">
          <button
            type="button"
            onClick={onOpenPortal}
            className="hidden sm:inline-flex items-center justify-center gap-xs h-9 px-md rounded bg-transparent text-dark-on-surface-muted hover:text-dark-on-surface hover:bg-dark-surface-subtle transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            <span className="text-label-lg">Masuk</span>
            {bookingCount > 0 && (
              <span className="font-mono text-mono-sm text-brand-accent tabular-nums">
                ({bookingCount})
              </span>
            )}
          </button>

          <a
            href="#kamar"
            onClick={onOpenSearchRooms}
            className="inline-flex items-center justify-center h-9 px-md rounded bg-light-primary text-light-on-primary border border-brand-accent/40 hover:bg-brand-accent-hover transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            <span className="text-label-lg">Cari Kamar</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-dark-outline bg-dark-surface-panel text-dark-on-surface hover:bg-dark-surface-subtle transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-dark-outline bg-dark-surface-panel px-lg py-md flex flex-col gap-xs"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="py-sm text-body-md text-dark-on-surface-muted hover:text-dark-on-surface border-b border-dark-outline/60"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPortal();
            }}
            className="sm:hidden py-sm text-left text-body-md text-brand-accent font-medium cursor-pointer"
          >
            Masuk Portal Penghuni {bookingCount > 0 ? `(${bookingCount})` : ''}
          </button>
        </nav>
      )}
    </header>
  );
}
