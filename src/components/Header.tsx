import React from 'react';
import { SITE } from '../data/site';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  return (
    <header className="sticky top-0 z-30 h-14 border-b border-[#DFE7E3]/90 bg-[#F6F8F7]/92 backdrop-blur-md md:h-16">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          className="font-display text-lg font-semibold tracking-tight text-[#14533D] whitespace-nowrap shrink-0 sm:text-xl"
        >
          {SITE.headerName}
        </a>

        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>Pesan WA</span>
        </button>
      </div>
    </header>
  );
};
