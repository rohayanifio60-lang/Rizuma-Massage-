import React from 'react';
import { BookOpen } from 'lucide-react';
import { REGION_ARTICLES, type RegionArticle } from '../data/site';
import { buildWhatsAppUrl, formatRegionMessage } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RegionsSectionProps {
  onReadArticle: (article: RegionArticle) => void;
}

export const RegionsSection: React.FC<RegionsSectionProps> = ({ onReadArticle }) => {
  return (
    <section
      id="wilayah"
      className="scroll-mt-16 bg-[#0F2E23] py-14 text-white sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Balanced 3x2 grid on desktop: Intro block + 5 regional cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col justify-between py-2 sm:col-span-2 lg:col-span-1 lg:pr-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9BD5BA] sm:text-sm">
                Jangkauan Wilayah
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-white">
                Melayani seluruh area Jakarta setiap hari
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D4E4DC] sm:text-[15px]">
                Terapis kami siap menjangkau rumah tinggal, apartemen, dan hotel di lima wilayah administrasi Jakarta selama 24 jam penuh.
              </p>
            </div>
            <p className="mt-6 text-xs text-[#9BD5BA]">
              Pilih area Anda untuk membaca panduan wilayah atau langsung booking ke WhatsApp resmi.
            </p>
          </div>

          {REGION_ARTICLES.map((region) => {
            const waHref = buildWhatsAppUrl(formatRegionMessage(region.name));
            return (
              <article
                key={region.slug}
                className="flex flex-col rounded-2xl border border-white/12 bg-white/[0.06] p-5 transition-colors hover:border-[#9BD5BA]/45 hover:bg-white/[0.09] sm:p-6"
              >
                <p className="text-xs font-medium tracking-wide text-[#9BD5BA]">
                  {region.areas.slice(0, 3).join(' · ')}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  {region.name}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#D4E4DC]">
                  {region.cardSummary}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => onReadArticle(region)}
                    aria-label={`Baca Artikel ${region.name}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-transparent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/55 hover:bg-white/10 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Baca Artikel</span>
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Booking Area Ini ${region.name} via WhatsApp`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Booking Area Ini</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
