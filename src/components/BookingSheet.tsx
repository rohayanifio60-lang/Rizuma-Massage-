import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  ARRIVAL_WINDOWS,
  LOCATION_TYPES,
  REGION_ARTICLES,
  SERVICES,
  SITE,
  type ArrivalWindow,
  type LocationType,
} from '../data/site';
import { buildWhatsAppUrl, formatBookingMessage } from '../utils/whatsapp';
import { SheetModal } from './SheetModal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSheetProps {
  open: boolean;
  initialService?: string;
  initialRegion?: string;
  onClose: () => void;
}

export const BookingSheet: React.FC<BookingSheetProps> = ({
  open,
  initialService,
  initialRegion,
  onClose,
}) => {
  const serviceId = useId();
  const regionId = useId();
  const nameId = useId();
  const landmarkId = useId();
  const customTimeId = useId();

  const [service, setService] = useState<string>(SERVICES[0].title);
  const [region, setRegion] = useState<string>(REGION_ARTICLES[0].name);
  const [locationType, setLocationType] = useState<LocationType>('Rumah');
  const [arrivalTime, setArrivalTime] = useState<ArrivalWindow>('Secepatnya');
  const [customSchedule, setCustomSchedule] = useState('');
  const [name, setName] = useState('');
  const [landmark, setLandmark] = useState('');

  useEffect(() => {
    if (open) {
      if (initialService) setService(initialService);
      if (initialRegion) setRegion(initialRegion);
    }
  }, [open, initialService, initialRegion]);

  const previewMessage = useMemo(
    () =>
      formatBookingMessage({
        service,
        region,
        locationType,
        arrivalTime,
        customSchedule,
        name,
        landmark,
      }),
    [service, region, locationType, arrivalTime, customSchedule, name, landmark],
  );

  const waHref = useMemo(
    () => buildWhatsAppUrl(previewMessage),
    [previewMessage],
  );

  return (
    <SheetModal
      open={open}
      title="Booking Terapis via WhatsApp"
      subtitle={`WhatsApp Resmi ${SITE.whatsappDisplay} · ${SITE.hoursLabel}`}
      maxWidthClass="md:max-w-xl"
      onClose={onClose}
      footer={
        <div className="flex flex-col gap-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="booking-wa-submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#168A47] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#12743B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
            <span>Kirim Pesan ke WhatsApp</span>
          </a>
          <p className="text-center text-xs text-[#4A5D55]">
            Detail layanan dan ketersediaan terapis dikonfirmasi langsung melalui admin resmi.
          </p>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Layanan & Wilayah */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={serviceId}
              className="block text-sm font-semibold text-[#12201B]"
            >
              Pilih Layanan
            </label>
            <select
              id={serviceId}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DFE7E3] bg-white px-3 text-sm text-[#12201B] transition-colors focus:border-[#14533D] focus:outline-none focus:ring-2 focus:ring-[#14533D]/20"
            >
              {SERVICES.map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={regionId}
              className="block text-sm font-semibold text-[#12201B]"
            >
              Wilayah Jakarta
            </label>
            <select
              id={regionId}
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DFE7E3] bg-white px-3 text-sm text-[#12201B] transition-colors focus:border-[#14533D] focus:outline-none focus:ring-2 focus:ring-[#14533D]/20"
            >
              {REGION_ARTICLES.map((item) => (
                <option key={item.slug} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Jenis Lokasi */}
        <fieldset>
          <legend className="text-sm font-semibold text-[#12201B]">
            Jenis Lokasi
          </legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {LOCATION_TYPES.map((type) => {
              const active = locationType === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLocationType(type)}
                  className={`min-h-[44px] rounded-xl border px-3 text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#14533D] bg-[#14533D] text-white'
                      : 'border-[#DFE7E3] bg-[#F6F8F7] text-[#12201B] hover:border-[#14533D]/40'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Waktu Kedatangan */}
        <fieldset>
          <legend className="text-sm font-semibold text-[#12201B]">
            Waktu Kedatangan
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {ARRIVAL_WINDOWS.map((windowOpt) => {
              const active = arrivalTime === windowOpt;
              return (
                <button
                  key={windowOpt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setArrivalTime(windowOpt)}
                  className={`min-h-[44px] rounded-xl border px-3 text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#14533D] bg-[#14533D] text-white'
                      : 'border-[#DFE7E3] bg-[#F6F8F7] text-[#12201B] hover:border-[#14533D]/40'
                  }`}
                >
                  {windowOpt}
                </button>
              );
            })}
          </div>

          {arrivalTime === 'Jadwal Khusus' && (
            <div className="mt-2.5">
              <label
                htmlFor={customTimeId}
                className="block text-xs font-medium text-[#4A5D55]"
              >
                Tanggal / jam pilihan (opsional)
              </label>
              <input
                id={customTimeId}
                type="text"
                value={customSchedule}
                onChange={(e) => setCustomSchedule(e.target.value)}
                placeholder="Contoh: Minggu pukul 20.00"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#DFE7E3] bg-white px-3.5 text-sm text-[#12201B] placeholder:text-[#4A5D55]/60 focus:border-[#14533D] focus:outline-none focus:ring-2 focus:ring-[#14533D]/20"
              />
            </div>
          )}
        </fieldset>

        {/* Optional Fields */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={nameId}
              className="block text-sm font-semibold text-[#12201B]"
            >
              Nama <span className="font-normal text-[#4A5D55]">(opsional)</span>
            </label>
            <input
              id={nameId}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama panggilan Anda"
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DFE7E3] bg-white px-3.5 text-sm text-[#12201B] placeholder:text-[#4A5D55]/60 focus:border-[#14533D] focus:outline-none focus:ring-2 focus:ring-[#14533D]/20"
            />
          </div>

          <div>
            <label
              htmlFor={landmarkId}
              className="block text-sm font-semibold text-[#12201B]"
            >
              Patokan Alamat{' '}
              <span className="font-normal text-[#4A5D55]">(opsional)</span>
            </label>
            <input
              id={landmarkId}
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="Tower / nama hotel / jalan"
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DFE7E3] bg-white px-3.5 text-sm text-[#12201B] placeholder:text-[#4A5D55]/60 focus:border-[#14533D] focus:outline-none focus:ring-2 focus:ring-[#14533D]/20"
            />
          </div>
        </div>

        {/* Live Message Preview */}
        <div className="rounded-xl border border-[#DFE7E3] bg-[#F6F8F7] p-4">
          <p className="text-xs font-semibold text-[#14533D]">
            Pratinjau Pesan WhatsApp
          </p>
          <pre
            data-testid="booking-message-preview"
            className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#12201B] sm:text-[13px]"
          >
            {previewMessage}
          </pre>
        </div>
      </div>
    </SheetModal>
  );
};
