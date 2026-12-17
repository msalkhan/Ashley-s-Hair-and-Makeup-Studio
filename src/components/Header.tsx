import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface HeaderProps {
  bagCount: number;
  onOpenDrawer: () => void;
}

const NAV_LINKS = [
  { label: 'Transformations', href: '#transformation-lab' },
  { label: 'Stylists', href: '#stylists' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
];

export function Header({ bagCount, onOpenDrawer }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#111111] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-[-0.03em] text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E5B]"
        >
          {STUDIO_INFO.shortName}
        </a>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav
          aria-label="Primary studio navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#111111]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#111111]/80 transition-colors duration-150 hover:text-[#111111] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C83E5B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E5B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu icon on small screens only) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex h-10 items-center gap-2 bg-[#C83E5B] px-4 text-xs font-semibold tracking-[0.06em] text-white uppercase transition-colors duration-150 hover:bg-[#A62F49] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={2} />
            <span>{bagCount > 0 ? `Studio Bag (${bagCount})` : 'Book Appointment'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#111111]/20 text-[#111111] md:hidden hover:bg-[#F4F4F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#111111] bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#111111]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-medium text-[#111111] transition-colors hover:text-[#C83E5B]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
