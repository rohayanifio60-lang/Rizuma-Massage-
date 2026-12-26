import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BOOKING_STEPS,
  HERO_HIGHLIGHTS,
  REGION_ARTICLES,
  SERVICES,
  SITE,
  TRUST_PILLARS,
} from '../data/site';
import { filterArticlesByRegion, findArticleByRegion } from './filters';
import {
  OFFICIAL_WA_INTL,
  buildWhatsAppUrl,
  formatBookingMessage,
  formatGeneralMessage,
  formatRegionMessage,
  formatServiceMessage,
  normalizeWhatsAppNumber,
} from './whatsapp';

const FORBIDDEN_PRICE_WORD_REGEX =
  /\b(harga|tarif|biaya|rupiah|idr|murah|mahal|diskon|promo|pricelist|price|pricerange|nominal)\b/i;
const FORBIDDEN_CURRENCY_REGEX = /\brp\.?\s*\d|\b\d{1,3}(?:[.,]\d{3})+\b/i;

test('normalisasi nomor WhatsApp resmi ke format internasional 62', () => {
  assert.equal(normalizeWhatsAppNumber('081401610376'), '6281401610376');
  assert.equal(normalizeWhatsAppNumber('+62 814-0161-0376'), '6281401610376');
  assert.equal(normalizeWhatsAppNumber('6281401610376'), '6281401610376');
  assert.equal(normalizeWhatsAppNumber('81401610376'), '6281401610376');
  assert.equal(normalizeWhatsAppNumber(''), OFFICIAL_WA_INTL);
});

test('format URL wa.me ter-encode dengan rapi dalam Bahasa Indonesia', () => {
  const msg = formatGeneralMessage();
  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith(`https://wa.me/${OFFICIAL_WA_INTL}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(decoded, msg);

  assert.equal(buildWhatsAppUrl('   '), `https://wa.me/${OFFICIAL_WA_INTL}`);
  assert.ok(formatRegionMessage('Jakarta Selatan').includes('Jakarta Selatan'));
  assert.ok(formatServiceMessage('Body Massage').includes('Body Massage'));
});

test('format pesan booking menyertakan pilihan wajib dan kolom opsional bila diisi', () => {
  const minimal = formatBookingMessage({
    service: 'Body Massage Scrub',
    region: 'Jakarta Pusat',
    locationType: 'Hotel',
    arrivalTime: 'Secepatnya',
  });
  assert.ok(minimal.includes('Layanan: Body Massage Scrub'));
  assert.ok(minimal.includes('Wilayah: Jakarta Pusat'));
  assert.ok(minimal.includes('Jenis Lokasi: Hotel'));
  assert.ok(minimal.includes('Waktu Kedatangan: Secepatnya'));
  assert.ok(!minimal.includes('Nama:'));
  assert.ok(!minimal.includes('Patokan Alamat:'));

  const full = formatBookingMessage({
    service: 'Massage Vitality',
    region: 'Jakarta Barat',
    locationType: 'Apartemen',
    arrivalTime: 'Jadwal Khusus',
    customSchedule: 'Sabtu pukul 21.00',
    name: 'Raka',
    landmark: 'Tower A dekat lobi utama',
  });
  assert.ok(full.includes('Waktu Kedatangan: Jadwal Khusus (Sabtu pukul 21.00)'));
  assert.ok(full.includes('Nama: Raka'));
  assert.ok(full.includes('Patokan Alamat: Tower A dekat lobi utama'));
});

test('filter artikel wilayah bekerja untuk Semua Wilayah dan masing-masing 5 wilayah', () => {
  assert.equal(filterArticlesByRegion(REGION_ARTICLES, 'semua').length, 5);

  const slugs = [
    'jakarta-pusat',
    'jakarta-selatan',
    'jakarta-timur',
    'jakarta-utara',
    'jakarta-barat',
  ] as const;

  for (const slug of slugs) {
    const filtered = filterArticlesByRegion(REGION_ARTICLES, slug);
    assert.equal(filtered.length, 1);
    assert.equal(filtered[0].slug, slug);
    assert.ok(findArticleByRegion(REGION_ARTICLES, slug));
  }
});

test('seluruh file gambar hero dan 4 layanan tersedia di disk', () => {
  const root = process.cwd();
  const imagePaths = [SITE.heroImage, ...SERVICES.map((s) => s.image)];
  assert.equal(imagePaths.length, 5);

  for (const relPath of imagePaths) {
    const cleanRel = relPath.replace(/^\.\//, '');
    const fullPath = path.resolve(root, cleanRel);
    assert.ok(
      fs.existsSync(fullPath),
      `File gambar tidak ditemukan: ${cleanRel}`,
    );
  }
});

test('file statis GitHub Pages & SEO tersedia di folder public/', () => {
  const root = process.cwd();
  const requiredFiles = [
    'public/favicon.svg',
    'public/manifest.webmanifest',
    'public/robots.txt',
    'public/sitemap.xml',
    'public/404.html',
    'public/CNAME',
    'public/og-image.jpg',
    'public/.nojekyll',
  ];

  for (const file of requiredFiles) {
    assert.ok(fs.existsSync(path.resolve(root, file)), `File tidak ditemukan: ${file}`);
  }

  const cname = fs.readFileSync(path.resolve(root, 'public/CNAME'), 'utf8').trim();
  assert.equal(cname, 'www.rizumamassage.my.id');

  const manifestRaw = fs.readFileSync(path.resolve(root, 'public/manifest.webmanifest'), 'utf8');
  const manifest = JSON.parse(manifestRaw) as { theme_color: string; short_name: string };
  assert.equal(manifest.theme_color, '#14533D');
  assert.ok(manifest.short_name.length <= 12);

  const bottomNav = fs.readFileSync(
    path.resolve(root, 'src/components/BottomNav.tsx'),
    'utf8',
  );
  assert.equal(/Sparkles/.test(bottomNav), false, 'BottomNav masih memakai ikon Sparkles');
});

test('tidak ada kata atau nominal harga di seluruh konten situs dan index.html', () => {
  const root = process.cwd();
  const indexHtml = fs.readFileSync(path.resolve(root, 'index.html'), 'utf8');

  const contentPayload = JSON.stringify({
    SITE,
    HERO_HIGHLIGHTS,
    SERVICES,
    REGION_ARTICLES,
    BOOKING_STEPS,
    TRUST_PILLARS,
  });

  assert.equal(
    FORBIDDEN_PRICE_WORD_REGEX.test(contentPayload),
    false,
    'Ditemukan kata terkait harga/tarif di data konten',
  );
  assert.equal(
    FORBIDDEN_CURRENCY_REGEX.test(contentPayload),
    false,
    'Ditemukan nominal mata uang di data konten',
  );

  const indexWithoutFontUrls = indexHtml.replace(
    /https:\/\/fonts\.googleapis\.com\/[^"']+/g,
    '',
  );

  assert.equal(
    FORBIDDEN_PRICE_WORD_REGEX.test(indexWithoutFontUrls),
    false,
    'Ditemukan kata terkait harga/tarif di index.html',
  );
  assert.equal(
    FORBIDDEN_CURRENCY_REGEX.test(indexWithoutFontUrls),
    false,
    'Ditemukan nominal mata uang di index.html',
  );
});
