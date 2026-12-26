# Rizuma Massage Home service

Website profil dan pemesanan bergaya aplikasi Android yang modern, cepat, dan responsif untuk **Rizuma Massage Home service** — layanan pijat panggilan 24 jam setiap hari di seluruh wilayah Jakarta (rumah, apartemen, dan hotel).

## Identitas & Kontak Resmi

- **Nama Brand**: Rizuma Massage Home service
- **Domain Kustom**: `www.rizumamassage.my.id`
- **WhatsApp Resmi**: `081401610376` (`6281401610376`)
- **Jam Layanan**: Buka Setiap Hari · 24 Jam
- **Kebijakan Konten**: Tidak menampilkan daftar harga, tarif, atau nominal mata uang di seluruh halaman. Seluruh informasi layanan dan pemesanan terhubung langsung ke WhatsApp resmi.

## Teknologi

- React 19 + TypeScript
- Vite 8 (`base: './'`)
- Tailwind CSS v4
- Tipografi: **Fraunces** (judul) & **Plus Jakarta Sans** (isi)
- Unit test menggunakan Node.js test runner (`node:test`) melalui `tsx`

## Perintah Pengembangan

```bash
# Pasang dependensi
npm install

# Jalankan server lokal
npm run dev

# Pemeriksaan tipe TypeScript
npm run lint

# Jalankan unit test
npm test

# Build produksi ke folder dist/
npm run build
```

## Struktur Utama

- `src/data/site.ts` — Data brand, daftar 4 layanan, 5 wilayah Jakarta, artikel lengkap, langkah pemesanan, dan pilar kepercayaan.
- `src/utils/whatsapp.ts` — Fungsi normalisasi nomor WhatsApp, format pesan otomatis Bahasa Indonesia, dan pembuat URL `wa.me`.
- `src/utils/filters.ts` — Fungsi filter artikel berdasarkan wilayah Jakarta.
- `src/utils/site.test.ts` — Unit test untuk normalisasi WA, URL WA, filter wilayah, ketersediaan aset gambar, dan validasi bebas kata/nominal harga.
- `src/components/` — Komponen modular (Header, Hero, ServicesSection, RegionsSection, ArticlesSection, BookingStepsSection, Footer, BottomNav, ScrollTopButton, BookingSheet, ServiceDetailSheet, ArticleSheet, WhatsAppIcon, SafeImage).
- `public/` — Aset statis GitHub Pages & SEO (`CNAME`, `favicon.svg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `404.html`, `og-image.jpg`).

## Deploy ke GitHub Pages

1. Push repositori ke branch `main`.
2. Di pengaturan repositori GitHub, buka **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy-pages.yml` akan otomatis membangun aplikasi dan memublikasikan isi folder `dist/` termasuk file `CNAME` (`www.rizumamassage.my.id`).
4. Pastikan DNS domain `www.rizumamassage.my.id` diarahkan ke GitHub Pages sesuai dokumentasi GitHub.
