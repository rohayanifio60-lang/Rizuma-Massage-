import React from 'react';
import { BookOpen, Home, Leaf } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export type NavSectionId = 'beranda' | 'layanan' | 'artikel';

interface BottomNavProps {
  activeSection: NavSectionId;
  onOpenBooking: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeSection,
  onOpenBooking,
}) => {
  const navItemClass = (isActive: boolean) =>
    `flex min-h-[50px] flex-col items-center justify-center gap-0.5 px-1 py-1 text-[11px] font-medium tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14533D] ${
      isActive ? 'text-[#14533D]' : 'text-[#4A5D55] hover:text-[#12201B]'
    }`;

  return (
    <nav
      aria-label="Navigasi utama mobile"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#DFE7E3] bg-white/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid h-[58px] grid-cols-4 items-center">
        <a
          href="#beranda"
          aria-current={activeSection === 'beranda' ? 'location' : undefined}
          className={navItemClass(activeSection === 'beranda')}
        >
          <span
            className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
              activeSection === 'beranda' ? 'bg-[#14533D]/12' : 'bg-transparent'
            }`}
          >
            <Home
              className="h-[19px] w-[19px]"
              strokeWidth={activeSection === 'beranda' ? 2.25 : 1.8}
              aria-hidden="true"
            />
          </span>
          <span className={activeSection === 'beranda' ? 'font-semibold' : ''}>
            Beranda
          </span>
        </a>

        <a
          href="#layanan"
          aria-current={activeSection === 'layanan' ? 'location' : undefined}
          className={navItemClass(activeSection === 'layanan')}
        >
          <span
            className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
              activeSection === 'layanan' ? 'bg-[#14533D]/12' : 'bg-transparent'
            }`}
          >
            <Leaf
              className="h-[19px] w-[19px]"
              strokeWidth={activeSection === 'layanan' ? 2.25 : 1.8}
              aria-hidden="true"
            />
          </span>
          <span className={activeSection === 'layanan' ? 'font-semibold' : ''}>
            Layanan
          </span>
        </a>

        <a
          href="#artikel"
          aria-current={activeSection === 'artikel' ? 'location' : undefined}
          className={navItemClass(activeSection === 'artikel')}
        >
          <span
            className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
              activeSection === 'artikel' ? 'bg-[#14533D]/12' : 'bg-transparent'
            }`}
          >
            <BookOpen
              className="h-[19px] w-[19px]"
              strokeWidth={activeSection === 'artikel' ? 2.25 : 1.8}
              aria-hidden="true"
            />
          </span>
          <span className={activeSection === 'artikel' ? 'font-semibold' : ''}>
            Artikel
          </span>
        </a>

        <button
          type="button"
          onClick={onOpenBooking}
          className="flex min-h-[50px] flex-col items-center justify-center gap-0.5 px-1 py-1 text-[11px] font-semibold tracking-tight text-[#168A47] transition-colors hover:text-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#168A47]"
        >
          <span className="flex h-7 w-12 items-center justify-center rounded-full bg-[#168A47]/12">
            <WhatsAppIcon className="h-[19px] w-[19px]" />
          </span>
          <span className="whitespace-nowrap">WA 24 Jam</span>
        </button>
      </div>
    </nav>
  );
};
