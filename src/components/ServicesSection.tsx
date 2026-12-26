import React from 'react';
import { ChevronRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/site';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServicesSectionProps {
  onSelectDetail: (service: ServiceItem) => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectDetail,
  onBookService,
}) => {
  return (
    <section
      id="layanan"
      className="scroll-mt-16 border-t border-[#DFE7E3] bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#14533D] sm:text-sm">
            Pilihan Perawatan
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold leading-tight tracking-tight text-[#12201B]">
            Layanan pijat panggilan untuk kenyamanan tubuh Anda
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A5D55]">
            Pilih sesi yang paling sesuai kebutuhan istirahat Anda. Seluruh informasi lengkap dan konfirmasi ketersediaan terapis terhubung langsung ke WhatsApp resmi.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#DFE7E3] bg-[#F6F8F7]/65 transition-colors hover:border-[#14533D]/35"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#DFE7E3]/40">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-xs font-semibold tabular-nums text-[#14533D]">
                  {service.number} · Home Service 24 Jam
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#12201B]">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5D55] sm:text-[15px]">
                  {service.shortDesc}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => onBookService(service.title)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Booking via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectDetail(service)}
                    aria-label={`Detail Layanan ${service.title}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-[#DFE7E3] bg-white px-4 py-2.5 text-sm font-semibold text-[#12201B] transition-colors hover:border-[#14533D]/40 hover:text-[#14533D] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    <span>Detail Layanan</span>
                    <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
