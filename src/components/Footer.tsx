import React from 'react';
import { ArrowUp } from 'lucide-react';
import {
  REGION_ARTICLES,
  SERVICES,
  SITE,
  type RegionArticle,
  type ServiceItem,
} from '../data/site';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onOpenBooking: () => void;
  onSelectService: (service: ServiceItem) => void;
  onSelectArticle: (article: RegionArticle) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenBooking,
  onSelectService,
  onSelectArticle,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#DFE7E3] bg-[#0B221A] pt-14 pb-28 text-white md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-white">
              {SITE.brandName}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9DDD3]">
              {SITE.footerSummary}
            </p>
            <p className="mt-4 text-xs font-medium text-[#9BD5BA]">
              {SITE.hoursLabel} · WhatsApp{' '}
              <span className="tabular-nums">{SITE.whatsappDisplay}</span>
            </p>

            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#168A47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Booking via WhatsApp</span>
            </button>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-sm font-semibold text-[#9BD5BA]">Layanan</h3>
            <ul className="mt-3.5 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left text-sm text-[#D8E7E0] transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Regions Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#9BD5BA]">Wilayah Jakarta</h3>
            <ul className="mt-3.5 space-y-2.5">
              {REGION_ARTICLES.map((region) => (
                <li key={region.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(region)}
                    className="text-left text-sm text-[#D8E7E0] transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {region.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
          <div className="space-y-1 text-xs text-[#C9DDD3]">
            <p>{SITE.copyright}</p>
            <p className="text-[#9BD5BA]">{SITE.domain}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#9BD5BA] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke atas</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
