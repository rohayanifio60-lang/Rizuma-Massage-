import type { ArrivalWindow, LocationType } from '../data/site';

export const OFFICIAL_WA_RAW = '081401610376';
export const OFFICIAL_WA_INTL = '6281401610376';

/**
 * Normalizes an Indonesian phone number string into international digits-only format (62...).
 */
export function normalizeWhatsAppNumber(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (!digits) {
    return OFFICIAL_WA_INTL;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('8')) {
    return `62${digits}`;
  }
  return digits;
}

/**
 * Builds an official wa.me URL with properly URI-encoded Indonesian message text.
 */
export function buildWhatsAppUrl(
  message: string,
  phone: string = OFFICIAL_WA_INTL,
): string {
  const normalized = normalizeWhatsAppNumber(phone);
  const trimmed = message.trim();
  if (!trimmed) {
    return `https://wa.me/${normalized}`;
  }
  return `https://wa.me/${normalized}?text=${encodeURIComponent(trimmed)}`;
}

export interface BookingMessageInput {
  service: string;
  region: string;
  locationType: LocationType;
  arrivalTime: ArrivalWindow;
  customSchedule?: string;
  name?: string;
  landmark?: string;
}

/**
 * Generates a neat Indonesian booking message preview for WhatsApp.
 */
export function formatBookingMessage(input: BookingMessageInput): string {
  const arrivalLine =
    input.arrivalTime === 'Jadwal Khusus' && input.customSchedule?.trim()
      ? `${input.arrivalTime} (${input.customSchedule.trim()})`
      : input.arrivalTime;

  const lines = [
    'Halo Rizuma Massage Home service, saya ingin memesan layanan pijat panggilan.',
    '',
    `Layanan: ${input.service}`,
    `Wilayah: ${input.region}`,
    `Jenis Lokasi: ${input.locationType}`,
    `Waktu Kedatangan: ${arrivalLine}`,
  ];

  if (input.name?.trim()) {
    lines.push(`Nama: ${input.name.trim()}`);
  }

  if (input.landmark?.trim()) {
    lines.push(`Patokan Alamat: ${input.landmark.trim()}`);
  }

  lines.push('');
  lines.push('Mohon informasi ketersediaan terapis dan konfirmasi jadwalnya. Terima kasih.');

  return lines.join('\n');
}

export function formatGeneralMessage(): string {
  return 'Halo Rizuma Massage Home service, saya ingin mendapatkan informasi layanan dan jadwal pemesanan 24 jam.';
}

export function formatRegionMessage(regionName: string): string {
  return `Halo Rizuma Massage Home service, saya ingin booking layanan pijat panggilan untuk area ${regionName}. Mohon info ketersediaan terapis.`;
}

export function formatServiceMessage(serviceName: string): string {
  return `Halo Rizuma Massage Home service, saya tertarik memesan layanan ${serviceName}. Mohon info ketersediaan terapis.`;
}
