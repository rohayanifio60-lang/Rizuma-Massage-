import React from 'react';
import { MapPin } from 'lucide-react';
import type { RegionArticle } from '../data/site';
import { buildWhatsAppUrl, formatRegionMessage } from '../utils/whatsapp';
import { SheetModal } from './SheetModal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ArticleSheetProps {
  article: RegionArticle | null;
  onClose: () => void;
  onBookRegion: (regionName: string) => void;
}

export const ArticleSheet: React.FC<ArticleSheetProps> = ({
  article,
  onClose,
  onBookRegion,
}) => {
  if (!article) return null;

  const waHref = buildWhatsAppUrl(formatRegionMessage(article.name));

  return (
    <SheetModal
      open={Boolean(article)}
      title={article.articleTitle}
      subtitle={`${article.name} · Buka Setiap Hari · 24 Jam`}
      maxWidthClass="md:max-w-2xl"
      onClose={onClose}
      footer={
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Booking {article.name} via WA</span>
          </a>

          <button
            type="button"
            onClick={() => {
              const name = article.name;
              onClose();
              onBookRegion(name);
            }}
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#DFE7E3] bg-white px-5 py-2.5 text-sm font-semibold text-[#12201B] transition-colors hover:border-[#14533D]/40 hover:text-[#14533D]"
          >
            Atur Formulir Pesan
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="space-y-4">
          {article.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-[#12201B] sm:text-[15px]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="rounded-xl border border-[#DFE7E3] bg-[#F6F8F7] p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#14533D]">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Area yang Dijangkau di {article.name}</span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D55]">
            {article.coverageHighlights.join(' · ')}
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-[#14533D]">
            Tips Sebelum Terapis Tiba
          </h3>
          <ol className="mt-2.5 space-y-2">
            {article.preparationTips.map((tip, index) => (
              <li
                key={tip}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#4A5D55]"
              >
                <span className="mt-0.5 text-xs font-semibold tabular-nums text-[#14533D]">
                  0{index + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SheetModal>
  );
};
