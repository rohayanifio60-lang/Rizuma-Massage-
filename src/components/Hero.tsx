import React from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_HIGHLIGHTS, SITE } from '../data/site';
import { buildWhatsAppUrl, formatGeneralMessage } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const waHref = buildWhatsAppUrl(formatGeneralMessage());

  return (
    <section
      id="beranda"
      className="scroll-mt-16 pt-6 pb-14 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#14533D] sm:text-sm">
              {SITE.hoursLabel} · {SITE.coverageLabel}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.6vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#12201B]">
              {SITE.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5D55] sm:text-[17px]">
              {SITE.heroDescription}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#168A47] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                <span>Booking via WhatsApp</span>
              </button>

              <a
                href="#layanan"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DFE7E3] bg-white px-6 py-3 text-sm font-semibold text-[#12201B] transition-colors hover:border-[#14533D]/40 hover:text-[#14533D] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
              >
                <span>Lihat Layanan</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#4A5D55]">
              <span>WhatsApp Resmi:</span>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold tabular-nums text-[#14533D] underline-offset-4 hover:underline"
              >
                {SITE.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* Media Column */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#DFE7E3] bg-white aspect-[16/11] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[400px]">
              <SafeImage
                src={SITE.heroImage}
                alt={SITE.heroImageAlt}
                fallbackTitle={SITE.brandName}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4 Advantage Summary Cards (Full-width balanced row) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-[#DFE7E3] bg-white p-5 transition-colors hover:border-[#14533D]/30"
            >
              <span className="block text-xs font-semibold tabular-nums text-[#14533D]">
                {item.number}
              </span>
              <h2 className="mt-2 font-display text-lg font-semibold text-[#12201B]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A5D55]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
