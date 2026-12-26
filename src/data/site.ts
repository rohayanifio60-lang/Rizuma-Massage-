export type RegionSlug =
  | 'jakarta-pusat'
  | 'jakarta-selatan'
  | 'jakarta-timur'
  | 'jakarta-utara'
  | 'jakarta-barat';

export type LocationType = 'Rumah' | 'Apartemen' | 'Hotel';
export type ArrivalWindow = 'Secepatnya' | 'Malam Ini' | 'Besok' | 'Jadwal Khusus';

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDesc: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  sessionFlow: string[];
  suitableFor: string[];
}

export interface RegionArticle {
  slug: RegionSlug;
  name: string;
  shortLabel: string;
  areas: string[];
  cardSummary: string;
  articleTitle: string;
  readSummary: string;
  paragraphs: string[];
  coverageHighlights: string[];
  preparationTips: string[];
}

export interface HighlightCard {
  number: string;
  title: string;
  description: string;
}

export interface BookingStep {
  step: string;
  title: string;
  description: string;
}

export interface TrustPillar {
  title: string;
  description: string;
}

export const SITE = {
  brandName: 'Rizuma Massage Home service',
  headerName: 'Rizuma Massage',
  domain: 'www.rizumamassage.my.id',
  siteUrl: 'https://www.rizumamassage.my.id',
  whatsappDisplay: '081401610376',
  whatsappIntl: '6281401610376',
  hoursLabel: 'Buka Setiap Hari · 24 Jam',
  coverageLabel: 'Seluruh Wilayah Jakarta',
  heroImage: './src/assets/images/hero_spa_sanctuary_1798316624440.jpg',
  heroImageAlt: 'Suasana kamar perawatan spa botani di rumah oleh Rizuma Massage Home service',
  heroHeadline: 'Relaksasi tenang, langsung di ruang nyaman Anda.',
  heroDescription:
    'Layanan pijat panggilan profesional yang siap hadir ke rumah, apartemen, maupun hotel di seluruh Jakarta setiap hari selama 24 jam. Pemesanan praktis langsung melalui WhatsApp resmi.',
  footerSummary:
    'Layanan pijat panggilan profesional untuk rumah, apartemen, dan hotel di Jakarta Pusat, Selatan, Timur, Utara, dan Barat. Informasi lengkap serta penjadwalan langsung melalui WhatsApp resmi kami.',
  copyright: '© 2026 Rizuma Massage Home service. Seluruh hak cipta dilindungi.',
} as const;

export const HERO_HIGHLIGHTS: HighlightCard[] = [
  {
    number: '01',
    title: 'Buka 24 Jam',
    description: 'Siap melayani pagi, sore, hingga malam hari setiap hari termasuk akhir pekan.',
  },
  {
    number: '02',
    title: 'Terapis Profesional',
    description: 'Berpengalaman, ramah, sopan, serta mengutamakan etika dan kenyamanan tamu.',
  },
  {
    number: '03',
    title: 'Privasi Terjaga',
    description: 'Sesi berlangsung tenang di kamar atau ruang pilihan Anda tanpa perlu bermacet-macetan.',
  },
  {
    number: '04',
    title: 'Seluruh Jakarta',
    description: 'Menjangkau area Pusat, Selatan, Timur, Utara, dan Barat secara fleksibel.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'body-massage',
    slug: 'body-massage',
    number: '01',
    title: 'Body Massage',
    shortDesc:
      'Pijatan relaksasi menyeluruh dengan tekanan terukur untuk meredakan pegal, ketegangan bahu, dan lelah setelah aktivitas seharian.',
    image: './src/assets/images/service_body_massage_1798316623552.jpg',
    imageAlt: 'Perlengkapan Body Massage dengan handuk hijau botani, batu hangat, dan minyak pijat',
    benefits: [
      'Membantu meredakan otot kaku pada leher, bahu, punggung, dan kaki.',
      'Mendukung rasa rileks yang lebih dalam dan kualitas istirahat malam.',
      'Menyesuaikan ritme serta tingkat tekanan sesuai kenyamanan tubuh Anda.',
    ],
    sessionFlow: [
      'Konsultasi singkat area pegal dan preferensi tekanan bersama terapis.',
      'Pemanasan otot serta pijatan bertahap mulai dari punggung, bahu, hingga tungkai.',
      'Sentuhan penutup ringan untuk membantu tubuh kembali terasa segar.',
    ],
    suitableFor: [
      'Pekerja kantoran yang duduk lama di depan layar.',
      'Tamu yang baru menempuh perjalanan jauh atau menginap di hotel.',
      'Siapa saja yang membutuhkan waktu jeda dan relaksasi menyeluruh di rumah.',
    ],
  },
  {
    id: 'body-massage-scrub',
    slug: 'body-massage-scrub',
    number: '02',
    title: 'Body Massage Scrub',
    shortDesc:
      'Perpaduan pijat relaksasi tubuh dan perawatan lulur lembut untuk membantu mengangkat sel kulit mati agar kulit terasa lebih halus dan segar.',
    image: './src/assets/images/service_body_scrub_1798316624920.jpg',
    imageAlt: 'Mangkuk lulur botani alami dan bunga kamboja putih untuk layanan Body Massage Scrub',
    benefits: [
      'Membantu menyegarkan tekstur kulit sekaligus mengurangi rasa kusam.',
      'Menggabungkan ketenangan pijatan otot dengan eksfoliasi lembut yang nyaman.',
      'Menghadirkan aroma botani lembut yang menenangkan suasana ruangan.',
    ],
    sessionFlow: [
      'Sesi pijatan awal untuk melemaskan otot dan mempersiapkan permukaan kulit.',
      'Pengaplikasian scrub lembut secara merata dengan gerakan memutar yang tenang.',
      'Pembersihan sisa lulur dan relaksasi ringan agar tubuh terasa ringan.',
    ],
    suitableFor: [
      'Anda yang ingin merasakan perawatan tubuh lengkap tanpa keluar rumah.',
      'Momen pemulihan di akhir pekan setelah padatnya rutinitas harian.',
      'Tamu apartemen maupun hotel yang mendambakan suasana spa pribadi.',
    ],
  },
  {
    id: 'massage-vitality',
    slug: 'massage-vitality',
    number: '03',
    title: 'Massage Vitality',
    shortDesc:
      'Terapi pijat fokus kebugaran yang dirancang untuk membantu mengembalikan energi, melancarkan rasa nyaman tubuh, dan mengurangi rasa lesu.',
    image: './src/assets/images/service_vitality_1798316624507.jpg',
    imageAlt: 'Kompres herbal hangat, jahe, serai, dan minyak aromaterapi untuk Massage Vitality',
    benefits: [
      'Membantu menyegarkan kembali tubuh yang terasa berat atau kurang bertenaga.',
      'Memberikan perhatian ekstra pada titik ketegangan di punggung bawah dan panggul.',
      'Memadukan teknik pijat terarah dengan nuansa aromaterapi hangat yang menenangkan.',
    ],
    sessionFlow: [
      'Diskusi singkat mengenai area tubuh yang paling membutuhkan pemulihan energi.',
      'Pijatan ritmis terfokus dengan tekanan yang disesuaikan secara bertahap.',
      'Peregangan ringan dan relaksasi penutup agar tubuh terasa lebih bugar.',
    ],
    suitableFor: [
      'Anda yang memiliki jadwal kerja padat dan mobilitas tinggi di Jakarta.',
      'Pemulihan kenyamanan tubuh setelah berolahraga atau aktivitas fisik berat.',
      'Tamu yang menginginkan sesi pijat lebih fokus dan menyegarkan.',
    ],
  },
  {
    id: 'massage-body-to-body',
    slug: 'massage-body-to-body',
    number: '04',
    title: 'Massage Body to Body',
    shortDesc:
      'Sesi relaksasi privat dengan sentuhan mengalir halus dan penggunaan minyak hangat yang membantu tubuh melepaskan stres secara menyeluruh.',
    image: './src/assets/images/service_body_to_body_1798316626241.jpg',
    imageAlt: 'Suasana kamar suite tenang dengan linen krem hangat, lilin lembut, dan minyak pijat',
    benefits: [
      'Menghadirkan pengalaman relaksasi privat yang tenang, hangat, dan menyeluruh.',
      'Membantu melepaskan ketegangan pikiran setelah hari yang panjang.',
      'Gerakan mengalir lembut berpadu aroma minyak hangat yang menenangkan.',
    ],
    sessionFlow: [
      'Persiapan ruang nyaman dengan pencahayaan tenang sesuai preferensi tamu.',
      'Penggunaan minyak hangat secara bertahap disertai ritme gerakan lembut dan tenang.',
      'Waktu jeda rileks di akhir sesi sebelum terapis berpamitan dengan sopan.',
    ],
    suitableFor: [
      'Tamu hotel atau apartemen yang mengutamakan suasana privat dan tenang.',
      'Anda yang mencari pengalaman relaksasi lembut berbeda dari pijat tradisional biasa.',
      'Momen istirahat malam yang santai tanpa perlu meninggalkan tempat.',
    ],
  },
];

export const REGION_ARTICLES: RegionArticle[] = [
  {
    slug: 'jakarta-pusat',
    name: 'Jakarta Pusat',
    shortLabel: 'Jakpus',
    areas: ['Menteng', 'Sudirman', 'Thamrin', 'Kemayoran', 'Tanah Abang', 'Cikini', 'Salemba', 'Senayan'],
    cardSummary:
      'Menjangkau hunian, apartemen pusat kota, dan hotel bisnis di kawasan Menteng, Sudirman, Thamrin, hingga Kemayoran.',
    articleTitle: 'Layanan Pijat Panggilan 24 Jam di Jakarta Pusat',
    readSummary:
      'Solusi relaksasi tenang di tengah padatnya aktivitas perkantoran Sudirman–Thamrin dan kawasan hunian Menteng.',
    paragraphs: [
      'Jakarta Pusat merupakan pusat bisnis, pemerintahan, sekaligus area menginap favorit bagi pelancong kerja. Setelah seharian menjalani rapat di sekitar Sudirman, Thamrin, atau Kemayoran, kembali ke kamar hotel atau apartemen sering kali diikuti rasa pegal pada bahu, leher, dan pinggang.',
      'Rizuma Massage Home service hadir langsung ke lokasi Anda tanpa perlu menembus kemacetan sore maupun malam hari. Tim kami siap menjangkau rumah tinggal di Menteng dan Cikini, apartemen sekitar Tanah Abang dan Senayan, hingga hotel bintang di koridor pusat kota selama 24 jam penuh.',
      'Cukup kirimkan nama layanan, lokasi lengkap, dan waktu kedatangan yang diinginkan melalui WhatsApp resmi. Admin kami akan mengonfirmasi ketersediaan terapis secara jelas dan cepat sebelum keberangkatan.',
    ],
    coverageHighlights: ['Menteng', 'Sudirman', 'Thamrin', 'Kemayoran', 'Tanah Abang', 'Cikini', 'Gambir', 'Cempaka Putih'],
    preparationTips: [
      'Sampaikan nomor kamar atau petunjuk lobi jika Anda menginap di hotel atau apartemen.',
      'Siapkan ruangan dengan pencahayaan redup atau suhu pendingin sesuai kenyamanan.',
      'Hubungi WhatsApp resmi sedikit lebih awal pada jam pulang kantor agar penjadwalan semakin lancar.',
    ],
  },
  {
    slug: 'jakarta-selatan',
    name: 'Jakarta Selatan',
    shortLabel: 'Jaksel',
    areas: ['Kemang', 'Senopati', 'Pondok Indah', 'Kuningan', 'Tebet', 'Cilandak', 'Gandaria', 'Blok M'],
    cardSummary:
      'Layanan fleksibel untuk rumah, townhouse, apartemen, dan hotel di Kemang, Senopati, Pondok Indah, Kuningan, serta Tebet.',
    articleTitle: 'Pijat Home Service Nyaman untuk Wilayah Jakarta Selatan',
    readSummary:
      'Nikmati perawatan tubuh privat tanpa macet di kawasan Kemang, Senopati, Kuningan, hingga Pondok Indah.',
    paragraphs: [
      'Jakarta Selatan dikenal dengan ritme hidup dinamis di kawasan Senopati, Kuningan, dan Blok M sekaligus area hunian asri seperti Kemang, Pondok Indah, serta Cilandak. Mobilitas harian yang padat membuat banyak warga memilih perawatan langsung di rumah.',
      'Melalui layanan 24 jam Rizuma Massage Home service, Anda dapat menikmati pilihan Body Massage, Body Massage Scrub, Massage Vitality, hingga Massage Body to Body di ruang pribadi sendiri. Tidak perlu khawatir mencari parkir atau menghabiskan waktu di perjalanan.',
      'Seluruh komunikasi dan pemesanan dilayani langsung melalui satu nomor WhatsApp resmi agar koordinasi lokasi, patokan alamat, dan waktu kedatangan berlangsung rapi serta menjaga privasi Anda.',
    ],
    coverageHighlights: ['Kemang', 'Senopati', 'Pondok Indah', 'Kuningan', 'Tebet', 'Cilandak', 'Gandaria', 'Fatmawati'],
    preparationTips: [
      'Sertakan patokan jalan atau nama cluster agar terapis lebih cepat menemukan titik lokasi.',
      'Pastikan akses lift atau izin tamu apartemen telah diinformasikan jika diperlukan.',
      'Minum air putih sebelum dan sesudah sesi agar tubuh terasa semakin segar.',
    ],
  },
  {
    slug: 'jakarta-timur',
    name: 'Jakarta Timur',
    shortLabel: 'Jaktim',
    areas: ['Rawamangun', 'Duren Sawit', 'Jatinegara', 'Pulogadung', 'Cibubur', 'Matraman', 'Cawang', 'Kramat Jati'],
    cardSummary:
      'Hadir untuk keluarga dan profesional di kawasan Rawamangun, Duren Sawit, Jatinegara, Pulogadung, dan Cibubur.',
    articleTitle: 'Layanan Pijat Panggilan Rumah di Jakarta Timur',
    readSummary:
      'Kenyamanan relaksasi profesional langsung ke hunian di Rawamangun, Duren Sawit, Jatinegara, hingga Cibubur.',
    paragraphs: [
      'Kawasan hunian luas di Jakarta Timur seperti Rawamangun, Duren Sawit, Pulogadung, hingga Cibubur sering kali memiliki jarak tempuh cukup jauh menuju tempat spa. Kehadiran pijat panggilan menjadi pilihan praktis untuk menghemat waktu sekaligus tetap mendapatkan suasana istirahat maksimal.',
      'Rizuma Massage Home service melayani kunjungan ke rumah tinggal, apartemen area Cawang dan Jatinegara, hingga penginapan sekitar Matraman dan Kramat Jati. Anda bebas menentukan jadwal pagi, sore sepulang kerja, maupun malam hari.',
      'Sebelum sesi dimulai, terapis akan menanyakan preferensi tekanan pijat serta area tubuh yang paling terasa lelah agar pengalaman terasa personal dan nyaman.',
    ],
    coverageHighlights: ['Rawamangun', 'Duren Sawit', 'Jatinegara', 'Pulogadung', 'Cibubur', 'Matraman', 'Cawang', 'Cipayung'],
    preparationTips: [
      'Pilih sudut ruangan yang tenang dengan sirkulasi udara nyaman.',
      'Jika Anda berada di perumahan dengan gerbang satu pintu, tuliskan nama klaster pada catatan alamat.',
      'Simpan nomor WhatsApp resmi Rizuma Massage untuk pemesanan ulang yang lebih praktis.',
    ],
  },
  {
    slug: 'jakarta-utara',
    name: 'Jakarta Utara',
    shortLabel: 'Jakut',
    areas: ['Kelapa Gading', 'PIK', 'Pluit', 'Sunter', 'Ancol', 'Muara Karang', 'Penjaringan', 'Tanjung Priok'],
    cardSummary:
      'Melayani apartemen, perumahan, dan hotel kawasan Kelapa Gading, PIK, Pluit, Sunter, serta Ancol.',
    articleTitle: 'Pijat Panggilan Privat 24 Jam di Jakarta Utara',
    readSummary:
      'Relaksasi praktis setelah aktivitas padat di Kelapa Gading, Pantai Indah Kapuk, Pluit, Sunter, dan Ancol.',
    paragraphs: [
      'Dari hunian modern di Kelapa Gading dan Sunter hingga kawasan pesisir PIK, Pluit, dan Ancol, warga Jakarta Utara sering menempuh perjalanan panjang melintasi tol setiap hari. Waktu istirahat di rumah menjadi sangat berharga.',
      'Rizuma Massage Home service membawa ketenangan spa langsung ke ruang kamar Anda. Baik Anda memilih pijatan relaksasi menyeluruh, perawatan lulur, maupun sesi vitalitas untuk memulihkan stamina, semuanya dapat diatur lewat WhatsApp resmi dalam hitungan menit.',
      'Kami terbuka setiap hari selama 24 jam sehingga sangat cocok bagi Anda yang baru tiba dari perjalanan malam, jadwal penerbangan larut, ataupun ingin bersantai di akhir pekan.',
    ],
    coverageHighlights: ['Kelapa Gading', 'PIK', 'Pluit', 'Sunter', 'Ancol', 'Muara Karang', 'Penjaringan', 'Pademangan'],
    preparationTips: [
      'Cantumkan menara (tower) dan lantai apabila lokasi Anda berupa apartemen.',
      'Sampaikan jenis layanan pilihan agar terapis menyiapkan perlengkapan sesuai kebutuhan.',
      'Atur waktu pemesanan fleksibel melalui fitur Booking via WhatsApp di halaman ini.',
    ],
  },
  {
    slug: 'jakarta-barat',
    name: 'Jakarta Barat',
    shortLabel: 'Jakbar',
    areas: ['Puri Indah', 'Kebon Jeruk', 'Tanjung Duren', 'Grogol', 'Slipi', 'Palmerah', 'Cengkareng', 'Kalideres'],
    cardSummary:
      'Siap hadir ke kawasan Puri Indah, Kebon Jeruk, Tanjung Duren, Grogol, Slipi, hingga Cengkareng.',
    articleTitle: 'Layanan Massage Home Service di Jakarta Barat',
    readSummary:
      'Pemesanan cepat dan nyaman untuk rumah, apartemen, serta hotel di Puri Indah, Kebon Jeruk, Grogol, dan Slipi.',
    paragraphs: [
      'Jakarta Barat mempertemukan kawasan perkantoran Slipi dan Kebon Jeruk, area ramai Tanjung Duren dan Grogol, hingga hunian nyaman di Puri Indah. Saat tubuh terasa kaku akibat kepadatan aktivitas dan lalu lintas, sesi pijat di lokasi sendiri menjadi jalan paling nyaman untuk memulihkan tenaga.',
      'Rizuma Massage Home service siap melayani seluruh wilayah Jakarta Barat setiap hari 24 jam penuh. Anda bisa memilih jadwal segera, malam ini, besok, maupun jadwal khusus sesuai agenda pribadi.',
      'Seluruh koordinasi hanya menggunakan WhatsApp resmi agar proses pesan jelas, ramah, dan menjaga kenyamanan tamu sejak pesan pertama hingga sesi selesai.',
    ],
    coverageHighlights: ['Puri Indah', 'Kebon Jeruk', 'Tanjung Duren', 'Grogol', 'Slipi', 'Palmerah', 'Cengkareng', 'Kalideres'],
    preparationTips: [
      'Tulis patokan gedung terdekat seperti mall, rumah sakit, atau pintu tol bila diperlukan.',
      'Pastikan ruangan cukup nyaman dan memiliki alas bersih untuk kenyamanan sesi.',
      'Hubungi admin WhatsApp resmi jika ingin menjadwalkan kunjungan lebih awal.',
    ],
  },
];

export const BOOKING_STEPS: BookingStep[] = [
  {
    step: '01',
    title: 'Pilih Layanan & Wilayah',
    description:
      'Tentukan jenis pijat yang sesuai kebutuhan tubuh serta area Jakarta lokasi kunjungan Anda.',
  },
  {
    step: '02',
    title: 'Kirim Pesan via WhatsApp',
    description:
      'Buka formulir booking untuk menyusun pesan otomatis yang rapi, lalu kirimkan ke WhatsApp resmi kami.',
  },
  {
    step: '03',
    title: 'Terapis Datang ke Lokasi',
    description:
      'Setelah jadwal dikonfirmasi oleh admin, terapis hadir tepat waktu ke rumah, apartemen, atau hotel Anda.',
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    title: 'Terapis Terlatih & Sopan',
    description:
      'Mengutamakan etika pelayanan, sikap ramah, dan teknik pijat yang menyesuaikan kenyamanan tamu.',
  },
  {
    title: 'Perlengkapan Higienis',
    description:
      'Menyiapkan bahan serta perlengkapan perawatan yang bersih agar setiap sesi terasa tenang dan segar.',
  },
  {
    title: 'Respon Cepat 24 Jam',
    description:
      'Admin WhatsApp resmi aktif setiap hari untuk membantu informasi layanan dan konfirmasi jadwal.',
  },
  {
    title: 'Komunikasi Jelas di Awal',
    description:
      'Seluruh detail sesi dan ketersediaan dikonfirmasi langsung melalui WhatsApp resmi sebelum keberangkatan.',
  },
];

export const LOCATION_TYPES: LocationType[] = ['Rumah', 'Apartemen', 'Hotel'];
export const ARRIVAL_WINDOWS: ArrivalWindow[] = ['Secepatnya', 'Malam Ini', 'Besok', 'Jadwal Khusus'];
