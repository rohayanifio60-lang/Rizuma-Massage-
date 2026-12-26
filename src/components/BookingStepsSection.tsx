import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BOOKING_STEPS, SITE, TRUST_PILLARS } from '../data/site';
import { buildWhatsAppUrl, formatGeneralMessage } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export const BookingStepsSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(SITE.whatsappDisplay);
      } else {
        const input = document.createElement('textarea');
        input.value = SITE.whatsappDisplay;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const waHref = buildWhatsAppUrl(formatGeneralMessage());

  return (
    <section
      id="cara-pesan"
      className="scroll-mt-16 bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#14533D] sm:text-sm">
            Cara Pesan & Keunggulan
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold leading-tight tracking-tight text-[#12201B]">
            Tiga langkah mudah menuju sesi relaksasi Anda
          </h2>
        </div>

        {/* 3 Steps */}
        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BOOKING_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#DFE7E3] bg-[#F6F8F7]/70 p-6"
            >
              <span className="font-display text-3xl font-semibold tabular-nums text-[#14533D]">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#12201B]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5D55]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* 4 Trust Pillars separated cleanly by hairline */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#DFE7E3] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar) => (
            <div key={pillar.title}>
              <h3 className="font-display text-lg font-semibold text-[#12201B]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5D55]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Official WhatsApp Contact Card */}
        <div className="mt-12 rounded-2xl border border-[#DFE7E3] bg-[#F6F8F7] p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#14533D] sm:text-sm">
              Kontak WhatsApp Resmi · {SITE.hoursLabel}
            </p>
            <p className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tabular-nums tracking-tight text-[#12201B]">
              {SITE.whatsappDisplay}
            </p>
            <p className="mt-1.5 text-sm text-[#4A5D55]">
              Seluruh informasi layanan dan konfirmasi jadwal hanya melalui nomor resmi ini.
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-0 sm:flex-row sm:shrink-0">
            <button
              type="button"
              onClick={handleCopyNumber}
              aria-live="polite"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#DFE7E3] bg-white px-5 py-2.5 text-sm font-semibold text-[#12201B] transition-colors hover:border-[#14533D]/40 hover:text-[#14533D] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#168A47]" aria-hidden="true" />
                  <span>Nomor Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Salin Nomor</span>
                </>
              )}
            </button>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#168A47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Chat WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
