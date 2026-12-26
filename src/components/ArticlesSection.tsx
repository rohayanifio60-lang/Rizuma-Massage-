import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { REGION_ARTICLES, type RegionArticle } from '../data/site';
import {
  filterArticlesByRegion,
  type RegionFilterValue,
} from '../utils/filters';
import { buildWhatsAppUrl, formatRegionMessage } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ArticlesSectionProps {
  onReadArticle: (article: RegionArticle) => void;
}

const FILTER_OPTIONS: { value: RegionFilterValue; label: string }[] = [
  { value: 'semua', label: 'Semua Wilayah' },
  ...REGION_ARTICLES.map((region) => ({
    value: region.slug,
    label: region.name,
  })),
];

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({
  onReadArticle,
}) => {
  const [selectedFilter, setSelectedFilter] =
    useState<RegionFilterValue>('semua');

  const visibleArticles = filterArticlesByRegion(
    REGION_ARTICLES,
    selectedFilter,
  );

  return (
    <section
      id="artikel"
      className="scroll-mt-16 border-b border-[#DFE7E3] bg-[#F6F8F7] py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#14533D] sm:text-sm">
            Panduan & Artikel Wilayah
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold leading-tight tracking-tight text-[#12201B]">
            Informasi layanan per wilayah Jakarta
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A5D55]">
            Saring panduan sesuai domisili atau lokasi menginap Anda untuk melihat cakupan kawasan dan tips persiapan sesi pijat panggilan.
          </p>
        </div>

        {/* Interactive filter tab bar */}
        <div
          role="tablist"
          aria-label="Filter wilayah artikel"
          className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1 pr-4 sm:flex-wrap sm:overflow-visible sm:pr-0"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = selectedFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedFilter(option.value)}
                className={`inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D] ${
                  isActive
                    ? 'border-[#14533D] bg-[#14533D] text-white'
                    : 'border-[#DFE7E3] bg-white text-[#12201B] hover:border-[#14533D]/40 hover:text-[#14533D]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div
          data-testid="article-list"
          className={`mt-7 grid grid-cols-1 gap-5 ${
            visibleArticles.length === 1
              ? 'md:max-w-2xl'
              : 'md:grid-cols-2 lg:grid-cols-6'
          }`}
        >
          {visibleArticles.map((article, index) => {
            const waHref = buildWhatsAppUrl(formatRegionMessage(article.name));
            const desktopSpanClass =
              visibleArticles.length === 5
                ? index < 3
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3'
                : visibleArticles.length === 1
                  ? ''
                  : 'lg:col-span-2';
            return (
              <article
                key={article.slug}
                data-testid={`article-card-${article.slug}`}
                className={`flex flex-col rounded-2xl border border-[#DFE7E3] bg-white p-5 transition-colors hover:border-[#14533D]/35 sm:p-6 ${desktopSpanClass}`}
              >
                <p className="text-xs font-semibold text-[#14533D]">
                  {article.name}
                  <span className="mx-1.5 text-[#4A5D55]/45" aria-hidden="true">·</span>
                  24 Jam
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#12201B]">
                  {article.articleTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5D55]">
                  {article.readSummary}
                </p>

                <p className="mt-4 flex-1 border-t border-[#DFE7E3] pt-3.5 text-xs leading-relaxed text-[#4A5D55]">
                  Cakupan: {article.areas.join(' · ')}
                </p>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => onReadArticle(article)}
                    aria-label={`Baca artikel lengkap ${article.name}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DFE7E3] bg-[#F6F8F7] px-4 py-2 text-sm font-semibold text-[#12201B] transition-colors hover:border-[#14533D]/40 hover:text-[#14533D] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    <span>Baca Artikel</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp wilayah ${article.name}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#168A47] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>WA {article.shortLabel}</span>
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
