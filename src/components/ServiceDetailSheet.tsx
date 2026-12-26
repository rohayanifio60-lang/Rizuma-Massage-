import React from 'react';
import { Check } from 'lucide-react';
import type { ServiceItem } from '../data/site';
import { buildWhatsAppUrl, formatServiceMessage } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { SheetModal } from './SheetModal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServiceDetailSheetProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServiceDetailSheet: React.FC<ServiceDetailSheetProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  if (!service) return null;

  const directWaHref = buildWhatsAppUrl(formatServiceMessage(service.title));

  return (
    <SheetModal
      open={Boolean(service)}
      title={service.title}
      subtitle={`${service.number} · Layanan Home Service 24 Jam`}
      onClose={onClose}
      footer={
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              const title = service.title;
              onClose();
              onBookService(title);
            }}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Booking via WhatsApp</span>
          </button>

          <a
            href={directWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#DFE7E3] bg-white px-5 py-2.5 text-sm font-semibold text-[#12201B] transition-colors hover:border-[#14533D]/40 hover:text-[#14533D]"
          >
            Tanya Admin
          </a>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DFE7E3] bg-[#F6F8F7]">
          <SafeImage
            src={service.image}
            alt={service.imageAlt}
            fallbackTitle={service.title}
            className="h-full w-full object-cover"
          />
        </div>

        <p className="text-sm leading-relaxed text-[#12201B] sm:text-[15px]">
          {service.shortDesc}
        </p>

        <div>
          <h3 className="font-display text-lg font-semibold text-[#14533D]">
            Manfaat Utama
          </h3>
          <ul className="mt-2.5 space-y-2">
            {service.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4A5D55]"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#14533D]"
                  aria-hidden="true"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[#DFE7E3] pt-5">
          <h3 className="font-display text-lg font-semibold text-[#14533D]">
            Alur Sesi
          </h3>
          <ol className="mt-2.5 space-y-2.5">
            {service.sessionFlow.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#4A5D55]"
              >
                <span className="mt-0.5 text-xs font-semibold tabular-nums text-[#14533D]">
                  0{index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t border-[#DFE7E3] pt-5">
          <h3 className="font-display text-lg font-semibold text-[#14533D]">
            Cocok Untuk
          </h3>
          <ul className="mt-2.5 space-y-2">
            {service.suitableFor.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4A5D55]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14533D]/55"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SheetModal>
  );
};
