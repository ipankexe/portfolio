import { projects } from './projects';
import { experiences } from './experience';
import { skillsData } from './skills';
import { academicRecord, certificates } from './certificates';

export const DECK_CONTACT = {
  fullName: 'Muhammad Irfan Setiawan, S.Kom.',
  shortName: 'Muhammad Irfan Setiawan',
  role: 'Fullstack & Software Engineer',
  location: 'Semarang, Indonesia',
  email: 'irfaanmuh27@gmail.com',
  phoneDisplay: '+62 857-9947-9834',
  whatsappUrl: 'https://wa.me/6285799479834',
  linkedinDisplay: 'linkedin.com/in/irfanswettiawan',
  linkedinUrl: 'https://www.linkedin.com/in/irfanswettiawan',
  githubDisplay: 'github.com/ipankexe',
  githubUrl: 'https://github.com/ipankexe',
  portfolioDisplay: 'portfolioku-have-fun-irfun.vercel.app',
  portfolioUrl: 'https://portfolioku-have-fun-irfun.vercel.app',
  alirLiveDisplay: 'alirmoneytracker.vercel.app',
  alirLiveUrl: 'https://alirmoneytracker.vercel.app',
};

export const DECK_TOTAL_SLIDES = 12;

export const deckCopy = {
  id: {
    metaTitle: 'Muhammad Irfan Setiawan | Portofolio Presentasi 2026',
    toolbar: {
      back: 'Kembali ke Web',
      slideView: 'Mode Slide',
      allSlides: 'Semua Slide',
      downloadPdf: 'Unduh PDF',
      printDeck: 'Cetak',
      prev: 'Slide sebelumnya',
      next: 'Slide berikutnya',
      langSwitch: 'Ganti bahasa presentasi',
    },
    footerLabel: 'MUHAMMAD IRFAN SETIAWAN • PORTFOLIO DECK 2026',
    slide01: {
      kicker: 'PORTOFOLIO PRESENTASI 2026 / FULLSTACK & SOFTWARE ENGINEER',
      headlineLine1: 'Membangun Aplikasi Web',
      headlineAccent: 'dengan Arsitektur Teruji',
      headlineLine2: 'dan Siap Pakai di Lapangan.',
      subheadline:
        'Lulusan S1 Teknik Informatika UDINUS (S.Kom., IPK 3,24). Menggabungkan frontend modern (Next.js 15, React 19, TypeScript), backend transaksional yang ketat (Laravel 12, Express 5, SQL/NoSQL), serta fondasi analisis data dan AI.',
      proofs: [
        { label: 'PENDIDIKAN', value: 'S.Kom. UDINUS • IPK 3,24', sub: 'Terakreditasi Unggul • Lulus Jul 2026' },
        { label: 'STACK UTAMA', value: 'Next.js • Laravel • React', sub: 'TypeScript Strict, MySQL 3NF, MongoDB' },
        { label: 'REKAM JEJAK', value: 'Diskominfo & 2 Sistem POS', sub: 'Magang Instansi + BNSP Web Dev 2026' },
      ],
      photoCaption: 'Muhammad Irfan Setiawan, S.Kom.',
      photoSub: 'Semarang, Indonesia • Siap Kerja & Kolaborasi',
      ctaHint: '6 Proyek Publik • Live Demo Aktif • 4 Sertifikat Terverifikasi',
    },
    slide02: {
      section: '02 / PROFIL & NILAI JUAL',
      title: 'Siap Berkontribusi dari Hari Pertama: Kode Rapi, Data Aman, Komunikasi Jelas.',
      subtitle:
        'Kombinasi pengalaman membangun aplikasi produksi pribadi, magang instansi pemerintah, dan kerja tim operasional lapangan.',
      pillars: [
        {
          no: '01',
          tag: 'FULLSTACK END-TO-END',
          title: 'Dari Antarmuka Modern hingga Skema Database 3NF',
          desc: 'Merancang komponen UI responsif di Next.js 15 dan React 19, sekaligus menulis REST API modular, migrasi relasional MySQL, dan model MongoDB yang mudah dirawat.',
        },
        {
          no: '02',
          tag: 'INTEGRITAS DATA & TESTING',
          title: 'Transaksi Atomik, Audit Void, dan Pengujian Otomatis',
          desc: 'Terbiasa menerapkan DB::transaction, pessimistic locking (lockForUpdate), kalkulasi integer IDR bebas floating-point, validasi Zod, serta test suite PHPUnit (21 tests / 76 assertions) dan Vitest.',
        },
        {
          no: '03',
          tag: 'APLIKASI NYATA',
          title: 'Terbukti di Proyek Instansi & Bisnis F&B',
          desc: 'Mengembangkan Sistem Informasi Dinas Pemadam Kebakaran saat magang di Diskominfo Kota Semarang, aplikasi keuangan Alir (live di Vercel), dan dua sistem kasir POS berbasis Laravel 12.',
        },
        {
          no: '04',
          tag: 'OPERATIONAL GRIT',
          title: 'Komunikasi Lugas & Tenang di Bawah Tekanan',
          desc: 'Pengalaman kerja di Dikala Kopi Group membentuk kebiasaan koordinasi shift, manajemen prioritas saat jam sibuk, dan penyampaian progres teknis secara jelas ke pihak non-teknis.',
        },
      ],
      dossierTitle: 'Ringkasan Kandidat',
      dossierFacts: [
        { label: 'Gelar', value: 'S.Kom. (Teknik Informatika)' },
        { label: 'Kampus', value: 'UDINUS Semarang (Unggul)' },
        { label: 'IPK', value: '3,24 / 4,00 (Jul 2026)' },
        { label: 'Sertifikasi', value: 'BNSP Web Dev • AI • TOEFL 460' },
        { label: 'Target Peran', value: 'Software / Fullstack / Backend' },
        { label: 'Domisili', value: 'Semarang (Siap Remote/Relokasi)' },
      ],
    },
    slide03: {
      section: '03 / PETA PORTOFOLIO',
      title: '6 Proyek Nyata dari Repositori Publik GitHub',
      subtitle:
        'Setiap proyek dapat ditinjau langsung source code-nya di github.com/ipankexe, dilengkapi keputusan arsitektur dan studi kasus.',
      flagshipHeading: '3 APLIKASI WEB & POS UTAMA',
      secondaryHeading: '3 SISTEM INSTANSI, CAPSTONE & EKSPLORASI DATA/ML',
      flagships: [
        {
          no: '01',
          id: 'alir-money-tracker',
          badge: 'LIVE ON VERCEL',
          badgeTone: 'cobalt',
          title: 'Alir: Personal Finance & Cashflow Tracker',
          stack: 'Next.js 15 • React 19 • TypeScript • Recharts • Zod • Vitest',
          outcome: 'Pencatat arus kas Local-First dengan integer IDR engine, analitik 6 bulan, guardrail anggaran, dan ekspor CSV aman Excel.',
          image: '/projects/alirmoneytracker/dashboard-desktop.png',
          linkLabel: 'alirmoneytracker.vercel.app',
          linkUrl: 'https://alirmoneytracker.vercel.app',
        },
        {
          no: '02',
          id: 'pos-kulu-asri',
          badge: 'PRODUCTION-READY POS',
          badgeTone: 'emerald',
          title: 'POS Kulu Asri: Resto & QR Self-Order',
          stack: 'Laravel 12 • PHP 8.2+ • MySQL • Bootstrap 5 • Chart.js',
          outcome: 'Dual-channel ordering (Kasir + QR Meja tanpa app), audit void anti-fraud, kalkulasi Net Profit (Omzet - HPP), dan struk thermal.',
          image: '/projects/poskuluasri/06-pos-kasir-terminal.png',
          linkLabel: 'github.com/ipankexe/pos-kulu-asri',
          linkUrl: 'https://github.com/ipankexe/pos-kulu-asri',
        },
        {
          no: '03',
          id: 'pos-bergegaz',
          badge: '21 TESTS • 100% PASS',
          badgeTone: 'amber',
          title: 'Bergegas Series POS: Street Coffee PWA',
          stack: 'Laravel 12 • MySQL 8 • Tailwind v4 • Alpine.js • PHPUnit',
          outcome: 'POS ringan mobile-first dengan prinsip Zero Frontend Trust, lockForUpdate, rekonsiliasi shift kasir transparan, dan 76 assertions.',
          image: null,
          metrics: [
            { k: 'Automated Tests', v: '21 Tests / 76 Assertions' },
            { k: 'Keamanan Harga', v: 'Zero Frontend Trust' },
            { k: 'Mode Aplikasi', v: 'Standalone PWA (>=48px)' },
          ],
          linkLabel: 'github.com/ipankexe/pos-bergegaz',
          linkUrl: 'https://github.com/ipankexe/pos-bergegaz',
        },
      ],
      secondaries: [
        {
          no: '04',
          tag: 'MAGANG DISKOMINFO',
          title: 'Sistem Informasi Damkar Kota Semarang',
          stack: 'React 19 • Express 5 • MongoDB • Multer',
          desc: 'Portal layanan publik & pengajuan kunjungan edukatif resmi dengan upload berkas surat dan manajemen data instansi.',
          url: 'https://github.com/ipankexe/webdamkar',
        },
        {
          no: '05',
          tag: 'CAPSTONE PLATFORM',
          title: 'Bimkar Event Ticketing Platform',
          stack: 'Laravel • Blade • MySQL 3NF • Tailwind',
          desc: 'Reservasi tiket acara berjenjang dengan isolasi kuota per kategori event dan relasi order detail terstruktur.',
          url: 'https://github.com/ipankexe/ticketing_app',
        },
        {
          no: '06',
          tag: 'AKADEMIK DATA & ML',
          title: 'Computer Vision & Data Mining Pipelines',
          stack: 'Python • OpenCV • Pandas • Scikit-Learn • Django',
          desc: 'Augmentasi citra pelacakan wajah terhubung dashboard Django, serta pipeline EDA pembersihan data tabular.',
          url: 'https://github.com/ipankexe/ML-A11202214681-UAS',
        },
      ],
    },
    slide04: {
      section: '04 / STUDI KASUS UNGGULAN 01',
      badge: 'LIVE DEMO AKTIF • NEXT.JS 15 & TYPESCRIPT',
      title: 'Alir: Personal Finance & Cashflow Tracker',
      problemLabel: 'MASALAH PENGGUNA',
      problem:
        'Banyak aplikasi keuangan mewajibkan daftar akun sebelum bisa dicoba, lalu salah menghitung transfer antar dompet sebagai pengeluaran sehingga merusak laporan arus kas dan anggaran.',
      solutionLabel: 'SOLUSI YANG DIBANGUN',
      solution:
        'Aplikasi web Local-First dengan dataset demo 3 bulan yang langsung aktif tanpa login, pencatatan cepat (< 5 detik dengan preset nominal), serta isolasi penuh untuk transfer antar dompet agar total kekayaan bersih tetap akurat.',
      highlights: [
        { label: 'Presisi Hitung', value: 'Pure Integer IDR Engine (Bebas Floating-Point & NaN)' },
        { label: 'Pola Penyimpanan', value: 'FinanceRepository Interface (Siap Migrasi ke PostgreSQL)' },
        { label: 'Akses Live', value: 'alirmoneytracker.vercel.app' },
      ],
      desktopCaption: 'Dashboard Arus Kas Desktop (Mode Gelap)',
      mobileCaption: 'Tampilan Mobile Responsif',
    },
    slide05: {
      section: '05 / BEDAH ARSITEKTUR ALIR',
      title: 'Arsitektur di Balik Analitik 6 Bulan & Ekspor Data Aman',
      subtitle:
        'Dirancang seperti produk produksi: logika finansial terpisah dari UI, skema input tervalidasi Zod, dan ekspor CSV terlindungi oleh unit test Vitest.',
      analyticsCaption: 'Analitik 6 Bulan Recharts: Tren Pemasukan vs Pengeluaran, Harian & Pola Akhir Pekan',
      budgetsCaption: 'Guardrail Anggaran: Aman (<80%), Hati-hati (80-99%), Melebihi (>=100%)',
      budgetsNote: 'Transfer antar dompet dipisahkan otomatis dari batas anggaran kategori bulanan.',
      decisions: [
        {
          index: 'A',
          title: 'Pure Financial Engine (TypeScript Strict)',
          desc: 'Seluruh kalkulasi Total Kekayaan Bersih, Saving Rate (%), dan delta pengeluaran Month-over-Month berada di src/lib/finance-engine.ts sebagai pure functions integer Rupiah.',
        },
        {
          index: 'B',
          title: 'Decoupled Repository Pattern',
          desc: 'Akses data diabstraksikan lewat FinanceRepository (LocalStorageFinanceRepository) sehingga komponen React tidak terikat storage dan siap pindah ke Supabase/PostgreSQL.',
        },
        {
          index: 'C',
          title: 'Ekspor CSV Aman Formula Injection (Vitest)',
          desc: 'Utilitas csv-export.ts menambahkan UTF-8 BOM untuk Excel, RFC quoting, serta sanitasi prefix rumus (=, +, -, @) yang diverifikasi oleh unit test otomatis Vitest.',
        },
        {
          index: 'D',
          title: 'Validasi Zod & Backup JSON Penuh',
          desc: 'Setiap transaksi baru melewati validasi skema Zod. Pengguna dapat mencadangkan dan memulihkan seluruh riwayat dompet melalui ekspor/impor JSON penuh.',
        },
      ],
    },
    slide06: {
      section: '06 / STUDI KASUS UNGGULAN 02',
      badge: 'PRODUCTION-READY • LARAVEL 12 & MYSQL',
      title: 'POS Kulu Asri: Restoran Dual-Channel & QR Self-Order',
      problemLabel: 'TANTANGAN OPERASIONAL RESTO',
      problem:
        'Saat jam makan ramai, antrean pencatatan pelayan melambat, nota kertas sering tidak sinkron dengan kasir, dan pembatalan item manual rawan celah kecurangan kas.',
      solutionLabel: 'ARSITEKTUR DUAL-CHANNEL TERPUSAT',
      solution:
        'Menyatukan Terminal Kasir POS dan QR Code Meja Self-Order (tanpa instalasi aplikasi) ke satu antrean dapur dan pembukuan relasional yang sama.',
      pillars: [
        {
          title: 'Status Locking & Transaksi Atomik',
          desc: 'Status meja (Tersedia, Terisi, Menunggu Bayar) selalu sinkron meski pelanggan meja dan kasir menginput pesanan bersamaan.',
        },
        {
          title: 'Anti-Fraud Void Audit Trail & RBAC',
          desc: 'Setiap pembatalan item wajib mencatat nama petugas, alasan, waktu, dan nominal. Hak akses dipisah ketat antara Owner/Admin, Kasir, dan Guest QR.',
        },
        {
          title: 'Snapshot Harga Permanen & Thermal Print',
          desc: 'Harga menu saat transaksi disimpan permanen agar histori laporan keuangan tidak berubah saat harga naik. Mendukung cetak struk 58mm / 80mm.',
        },
      ],
      desktopCaption: 'Terminal Kasir POS Kulu Asri',
      mobileCaption: 'QR Meja Self-Order',
      bottomBar: 'Meja Patin 1-10 QR Sync • Antrean Dapur Tunggal • Cetak Struk Thermal 58/80mm (RawBT)',
    },
    slide07: {
      section: '07 / ANALITIK POS & KEANDALAN BACKEND',
      title: 'Dari Dashboard Laba Pemilik hingga POS Kopi dengan 21 Automated Tests',
      subtitle:
        'Dua proyek sistem kasir berbeda membuktikan konsistensi standar keamanan transaksi, pembukuan akurat, dan verifikasi kode otomatis.',
      leftBadge: 'POS KULU ASRI • ADMIN INTELLIGENCE',
      leftTitle: 'Dashboard Pemilik: Net Profit, DoD/MoM & Stok',
      leftCaption: 'Tampilan Admin Dashboard: Omset Harian, Pemisahan Kasir vs QR Meja, DoD & MoM',
      leftPoints: [
        'Kalkulasi otomatis estimasi Laba Bersih dari Omzet dikurangi HPP (COGS).',
        'Grafik perbandingan harian (DoD) dan bulanan (MoM) berbasis Chart.js.',
        'Peringatan stok minimum (Low Stock Alert) dan kontrol QR unik per meja.',
      ],
      rightBadge: 'BERGEGAS SERIES POS • MOBILE-FIRST PWA',
      rightTitle: 'Zero Frontend Trust & 100% Test Pass',
      rightHeroStat: '21 Tests',
      rightHeroSub: '76 Assertions • 100% Pass (PHPUnit)',
      rightPoints: [
        {
          label: 'Zero Frontend Trust',
          desc: 'Semua harga dan total dihitung ulang di server dalam blok DB::transaction + lockForUpdate untuk mencegah manipulasi klien dan race condition.',
        },
        {
          label: 'Rekonsiliasi Shift Kasir Transparan',
          desc: 'Siklus Buka Shift (modal awal), live tracking Cash/QRIS, hingga Closing Shift dengan deteksi selisih kas fisik vs sistem serta penguncian shift tertutup.',
        },
        {
          label: 'PWA Satu Tangan & Thermal 58/80mm',
          desc: 'Dapat diinstal fullscreen di Android dengan tombol ergonomis >=48px, nomor invoice BRG-YYYYMMDD-XXXX, dan log audit void otomatis.',
        },
      ],
      rightStack: ['Laravel 12', 'MySQL 8', 'Tailwind CSS v4', 'Alpine.js', 'PWA', 'PHPUnit'],
    },
    slide08: {
      section: '08 / PENGALAMAN LAPANGAN & ETOS KERJA',
      title: 'Pengalaman Instansi Pemerintah, Proyek Capstone & Operasional F&B',
      subtitle:
        'Memadukan ketelitian engineering dalam tim Git profesional dengan disiplin operasional di lingkungan berkecepatan tinggi.',
      internBadge: 'MAGANG INSTANSI • JUNI - SEPTEMBER 2025',
      internTitle: 'Fullstack Web Developer Intern',
      internOrg: 'Dinas Komunikasi dan Informatika (Diskominfo) Kota Semarang',
      internProject: 'Proyek: Sistem Informasi Dinas Pemadam Kebakaran Kota Semarang',
      internPoints: [
        'Membangun antarmuka responsif berbasis React 19, Tailwind CSS, dan Framer Motion.',
        'Mengembangkan REST API modular dengan Express.js 5 dan skema MongoDB Mongoose (Permohonan & Kontak).',
        'Mengimplementasikan fitur upload berkas surat permohonan kunjungan edukasi via Multer disk storage dengan penamaan unik.',
        'Melakukan debugging, pengujian fitur, serta kolaborasi tim pengembang via Git dan GitHub.',
      ],
      photoCaption: 'Sesi review kode dan pengesahan laporan magang bersama pembimbing di Diskominfo Kota Semarang',
      capstoneBadge: 'CAPSTONE PROJECT • APRIL - JUNI 2026',
      capstoneTitle: 'Fullstack Web Developer (POS Restoran Laravel 12)',
      capstoneDesc:
        'Merancang sistem POS end-to-end dengan transaksi atomik, lockForUpdate, RBAC, inventaris stok keluar, dan analitik Chart.js.',
      fnbBadge: 'TRANSFERABLE SOFT SKILLS • DIKALA KOPI GROUP',
      fnbTitle: 'Keterampilan Operasional yang Dibawa ke Tim Engineering',
      fnbPillars: [
        { title: 'Communication & Public Speaking', desc: 'Menyampaikan progres demo dan menerjemahkan kebutuhan non-teknis secara lugas.' },
        { title: 'Teamwork & Shift Coordination', desc: 'Sinkronisasi antar peran di lapangan, selaras dengan ritme sprint & code review.' },
        { title: 'Working Under Pressure', desc: 'Tetap tenang menjaga akurasi prosedur saat rush hours dan tenggat ketat.' },
        { title: 'Problem Solving & Adaptability', desc: 'Cepat menanggapi kendala harian dan menyesuaikan prioritas tanpa menurunkan mutu.' },
      ],
    },
    slide09: {
      section: '09 / MATRIKS KOMPETENSI TEKNIS',
      title: 'Tech Stack Terverifikasi Langsung pada Repositori Publik',
      subtitle:
        'Tanpa persentase subjektif. Setiap keahlian dipetakan ke tingkat penguasaan nyata dan proyek yang benar-benar memakainya.',
      evidenceBannerLabel: 'PRINSIP VERIFIKASI',
      evidenceBannerText:
        'Seluruh stack di atas dipakai secara nyata pada 6 repositori publik di github.com/ipankexe dan kurikulum S1 Teknik Informatika UDINUS.',
    },
    slide10: {
      section: '10 / PROYEK PENDUKUNG & EKSPLORASI DATA/AI',
      title: 'Skema Ticketing Relasional, Computer Vision & Data Mining',
      subtitle:
        'Memperluas fondasi rekayasa web dengan pemodelan database 3NF serta eksplorasi akademik Python untuk data dan machine learning.',
      cards: [
        {
          badge: 'COMPUTER VISION • AKADEMIK',
          title: 'Facial Tracking & Computer Vision Integration',
          repo: 'github.com/ipankexe/ML-A11202214681-UAS',
          url: 'https://github.com/ipankexe/ML-A11202214681-UAS',
          stack: ['Python', 'OpenCV', 'CNN', 'ImageDataGenerator', 'Django'],
          summary:
            'Pipeline preprocessing dan augmentasi citra untuk ketahanan deteksi wajah pada variasi sudut kamera dan pencahayaan, terintegrasi dengan web dashboard Django.',
          bullets: [
            'Normalisasi piksel float32 (X / 255.0) dan one-hot categorical encoding.',
            'Augmentasi dinamis: rotasi 20°, pergeseran lebar/tinggi 0.2, dan horizontal flip.',
            'Panel controller Django untuk memantau jumlah foto, pengguna, dan waktu pembaruan model.',
          ],
        },
        {
          badge: 'DATA SCIENCE • AKADEMIK',
          title: 'Data Mining & Exploratory Data Analysis',
          repo: 'github.com/ipankexe/DataMining24',
          url: 'https://github.com/ipankexe/DataMining24',
          stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-Learn'],
          summary:
            'Alur pembersihan data tabular mentah hingga siap dianalisis, berfokus pada audit kualitas data, penanganan missing values, dan visualisasi statistik.',
          bullets: [
            'Audit struktur tabel, deduplikasi baris, dan evaluasi mean/median berdasarkan skewness.',
            'Deteksi pencilan (outliers) melalui boxplot, histogram, dan scatter plot.',
            'Dokumentasi terstruktur dari raw data loading hingga visualisasi di Jupyter Notebook.',
          ],
        },
        {
          badge: 'WEB & DATABASE • CAPSTONE',
          title: 'Bimkar Event Ticketing Platform',
          repo: 'github.com/ipankexe/ticketing_app',
          url: 'https://github.com/ipankexe/ticketing_app',
          stack: ['Laravel', 'Blade', 'MySQL 3NF', 'Tailwind CSS', 'Vite'],
          summary:
            'Platform reservasi dan pembelian tiket acara berbasis Laravel dengan isolasi kuota tiket berjenjang dan pencatatan detail pesanan relasional.',
          bullets: [
            'Normalisasi database 3NF: kategoris, events, tikets, orders, dan detail_orders.',
            'Validasi kuota tiket per tier untuk mencegah overbooking acara.',
            'Pemisahan order induk dan detail item dengan foreign key cascade yang aman.',
          ],
        },
      ],
      honestNote:
        'Catatan Transparansi: Bidang Data Analytics dan Machine Learning disajikan jujur sebagai ranah eksplorasi akademik dan nilai tambah, melengkapi spesialisasi inti saya di Fullstack & Software Engineering.',
    },
    slide11: {
      section: '11 / PENDIDIKAN & SERTIFIKASI TERVERIFIKASI',
      title: 'Gelar S.Kom. Terakreditasi Unggul & 4 Sertifikat Resmi',
      subtitle:
        'Validasi akademik dan sertifikasi lintas bidang: standar kompetensi Web Development (BNSP), AI Literacy (Google.org & ADB), Bahasa Inggris (TOEFL), dan kesiapan industri.',
      degreeTitle: 'Sarjana Komputer (S.Kom.), S1 Teknik Informatika',
      degreeMeta: 'Universitas Dian Nuswantoro (UDINUS) • Fakultas Ilmu Komputer • Semarang • Lulus 8 Juli 2026',
      gpaLabel: 'IPK KUMULATIF',
      gpaValue: '3,24 / 4,00',
      accreditations: [
        'Prodi Terakreditasi Unggul (LAM INFOKOM)',
        'Universitas Terakreditasi Unggul (BAN-PT)',
        'Ijazah Terverifikasi Blockchain UDINUS',
      ],
      bnspBanner: {
        kicker: 'BADAN NASIONAL',
        title: 'Sertifikasi Profesi (BNSP)',
        sub: 'Skema Web Development',
      },
      certs: [
        {
          id: 'ai-literacy',
          preview: '/certificates/preview-ai-literacy-p1.jpg',
          tag: 'AI & CLOUD • NOV 2025',
          title: 'AI Literacy for Everyone',
          issuer: 'BASS • Google.org • ADB • UDINUS',
          metric: '16 JP • 9 Unit Kompetensi',
          detail: 'Prompt Engineering, Generative AI, LLM, Responsible AI & Cloud AI.',
          code: 'No: CERT-DFT0ZOEPC3AF',
        },
        {
          id: 'toefl-cflt',
          preview: '/certificates/preview-toefl-cflt-udinus.jpg',
          tag: 'BAHASA INGGRIS • JAN 2026',
          title: 'TOEFL-Equivalent (CFLT UDINUS)',
          issuer: 'Fakultas Ilmu Budaya UDINUS',
          metric: 'Total Skor 460',
          detail: 'Listening 48 • Structure 47 • Reading 43 (Berlaku s.d. Jan 2028).',
          code: 'No: CFLT-20260120-OL00810',
        },
        {
          id: 'workshop-bengkel-koding',
          preview: '/certificates/preview-workshop-bengkel-koding.jpg',
          tag: 'KARIR TI • DES 2025 - JAN 2026',
          title: 'Workshop Bimbingan Karir TI-S1',
          issuer: 'Bengkel Koding & FIK UDINUS',
          metric: '5 Minggu Intensif',
          detail: 'Standar praktik rekayasa perangkat lunak siap industri & portofolio teknis.',
          code: 'No: 0114/G.12/UDN-02/I/2026',
        },
        {
          id: 'bnsp-web-dev',
          preview: null,
          tag: 'SERTIFIKASI NASIONAL • 2026',
          title: 'Sertifikasi Kompetensi Web Development',
          issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
          metric: 'Terverifikasi BNSP • SKKNI',
          detail: 'Pengujian nasional standar SKKNI: arsitektur web, kode terstruktur, basis data, dan pengujian fungsional.',
          code: 'Salinan resmi tersedia saat proses rekrutmen',
        },
      ],
    },
    slide12: {
      section: '12 / LANGKAH SELANJUTNYA',
      kicker: 'TERBUKA UNTUK PELUANG KERJA & KOLABORASI PROYEK',
      headlineLine1: 'Mari Diskusikan Bagaimana',
      headlineAccent: 'Saya Bisa Membantu Tim Anda.',
      subheadline:
        'Siap bergabung segera untuk posisi Entry-Level Software Engineer, Fullstack Web Developer, atau Backend Developer. Seluruh tautan di bawah ini dapat langsung diklik dari PDF.',
      channelsHeading: 'HUBUNGI & TINJAU LANGSUNG',
      channels: [
        { label: 'WhatsApp (Respons Tercepat)', value: '+62 857-9947-9834', href: 'https://wa.me/6285799479834', tone: 'emerald' },
        { label: 'Email Resmi', value: 'irfaanmuh27@gmail.com', href: 'mailto:irfaanmuh27@gmail.com', tone: 'cobalt' },
        { label: 'LinkedIn', value: 'linkedin.com/in/irfanswettiawan', href: 'https://www.linkedin.com/in/irfanswettiawan', tone: 'cobalt' },
        { label: 'GitHub (Source Code Publik)', value: 'github.com/ipankexe', href: 'https://github.com/ipankexe', tone: 'slate' },
        { label: 'Website Portofolio Interaktif', value: 'portfolioku-have-fun-irfun.vercel.app', href: 'https://portfolioku-have-fun-irfun.vercel.app', tone: 'cobalt' },
        { label: 'Demo Langsung Aplikasi Alir', value: 'alirmoneytracker.vercel.app', href: 'https://alirmoneytracker.vercel.app', tone: 'emerald' },
      ],
      photoCaption: 'Siap Berdiskusi?',
      photoSub: 'Semarang, Indonesia • Remote / Onsite / Relokasi',
      availability: 'Tersedia untuk wawancara teknis, demo kode langsung, dan kolaborasi segera.',
    },
  },
  en: {
    metaTitle: 'Muhammad Irfan Setiawan | Portfolio Presentation Deck 2026',
    toolbar: {
      back: 'Back to Website',
      slideView: 'Slide View',
      allSlides: 'All Slides',
      downloadPdf: 'Download PDF',
      printDeck: 'Print',
      prev: 'Previous slide',
      next: 'Next slide',
      langSwitch: 'Switch presentation language',
    },
    footerLabel: 'MUHAMMAD IRFAN SETIAWAN • PORTFOLIO DECK 2026',
    slide01: {
      kicker: 'PORTFOLIO PRESENTATION DECK 2026 / FULLSTACK & SOFTWARE ENGINEER',
      headlineLine1: 'Building Web Applications',
      headlineAccent: 'with Tested Architecture',
      headlineLine2: 'Ready for Daily Operations.',
      subheadline:
        'B.S. Informatics Engineering graduate from UDINUS (S.Kom., GPA 3.24). Combining modern frontends (Next.js 15, React 19, TypeScript), strict transactional backends (Laravel 12, Express 5, SQL/NoSQL), and academic Data & AI foundations.',
      proofs: [
        { label: 'EDUCATION', value: 'B.S. CS UDINUS • GPA 3.24', sub: 'Excellent Accreditation • Graduated Jul 2026' },
        { label: 'CORE STACK', value: 'Next.js • Laravel • React', sub: 'Strict TypeScript, MySQL 3NF, MongoDB' },
        { label: 'TRACK RECORD', value: 'Diskominfo & 2 POS Apps', sub: 'Gov Agency Intern + BNSP Web Dev 2026' },
      ],
      photoCaption: 'Muhammad Irfan Setiawan, S.Kom.',
      photoSub: 'Semarang, Indonesia • Open to Work & Collaboration',
      ctaHint: '6 Public Repositories • Live Deployed Demo • 4 Verified Credentials',
    },
    slide02: {
      section: '02 / PROFILE & VALUE PROPOSITION',
      title: 'Ready to Contribute From Day One: Clean Code, Safe Data, Clear Communication.',
      subtitle:
        'Combining shipped personal software, a government agency engineering internship, and real-world operational team experience.',
      pillars: [
        {
          no: '01',
          tag: 'END-TO-END FULLSTACK',
          title: 'From Responsive Frontends to 3NF Database Schemas',
          desc: 'Designing accessible Next.js 15 and React 19 interfaces alongside modular REST APIs, normalized MySQL schemas, and Mongoose document models built for maintainability.',
        },
        {
          no: '02',
          tag: 'DATA INTEGRITY & TESTING',
          title: 'Atomic Transactions, Void Audits & Automated Tests',
          desc: 'Experienced with DB::transaction, pessimistic locks (lockForUpdate), integer IDR math free of floating-point drift, Zod validation, PHPUnit (21 tests / 76 assertions), and Vitest.',
        },
        {
          no: '03',
          tag: 'PROVEN SYSTEMS',
          title: 'Shipped Across Government Services & F&B Operations',
          desc: 'Built the Semarang Fire Department web system during an internship at Diskominfo Semarang, Alir finance tracker (live on Vercel), and two Laravel 12 Point of Sale platforms.',
        },
        {
          no: '04',
          tag: 'OPERATIONAL GRIT',
          title: 'Clear Communicator Under Peak Pressure',
          desc: 'Hands-on F&B operations at Dikala Kopi Group sharpened shift coordination, calm prioritization during peak demand, and straightforward communication with non-technical stakeholders.',
        },
      ],
      dossierTitle: 'Candidate Snapshot',
      dossierFacts: [
        { label: 'Degree', value: 'S.Kom. (B.S. Computer Science)' },
        { label: 'University', value: 'UDINUS Semarang (Excellent)' },
        { label: 'GPA', value: '3.24 / 4.00 (July 2026)' },
        { label: 'Credentials', value: 'BNSP Web Dev • AI • TOEFL 460' },
        { label: 'Target Roles', value: 'Software / Fullstack / Backend' },
        { label: 'Location', value: 'Semarang (Remote / Relocate)' },
      ],
    },
    slide03: {
      section: '03 / PORTFOLIO OVERVIEW',
      title: '6 Real Projects Backed by Public GitHub Repositories',
      subtitle:
        'Every project can be audited directly at github.com/ipankexe, documented with architecture choices and engineering trade-offs.',
      flagshipHeading: '3 FLAGSHIP WEB & POS APPLICATIONS',
      secondaryHeading: '3 AGENCY, CAPSTONE & DATA/ML SYSTEMS',
      flagships: [
        {
          no: '01',
          id: 'alir-money-tracker',
          badge: 'LIVE ON VERCEL',
          badgeTone: 'cobalt',
          title: 'Alir: Personal Finance & Cashflow Tracker',
          stack: 'Next.js 15 • React 19 • TypeScript • Recharts • Zod • Vitest',
          outcome: 'Local-First cashflow tracker with an integer IDR engine, 6-month Recharts analytics, budget guardrails, and formula-safe CSV export.',
          image: '/projects/alirmoneytracker/dashboard-desktop.png',
          linkLabel: 'alirmoneytracker.vercel.app',
          linkUrl: 'https://alirmoneytracker.vercel.app',
        },
        {
          no: '02',
          id: 'pos-kulu-asri',
          badge: 'PRODUCTION-READY POS',
          badgeTone: 'emerald',
          title: 'POS Kulu Asri: Resto & QR Self-Order',
          stack: 'Laravel 12 • PHP 8.2+ • MySQL • Bootstrap 5 • Chart.js',
          outcome: 'Dual-channel ordering (Cashier + app-free Table QR), anti-fraud void audit trail, estimated Net Profit (Revenue - COGS), and thermal receipts.',
          image: '/projects/poskuluasri/06-pos-kasir-terminal.png',
          linkLabel: 'github.com/ipankexe/pos-kulu-asri',
          linkUrl: 'https://github.com/ipankexe/pos-kulu-asri',
        },
        {
          no: '03',
          id: 'pos-bergegaz',
          badge: '21 TESTS • 100% PASS',
          badgeTone: 'amber',
          title: 'Bergegas Series POS: Street Coffee PWA',
          stack: 'Laravel 12 • MySQL 8 • Tailwind v4 • Alpine.js • PHPUnit',
          outcome: 'Lightweight mobile-first PWA enforcing Zero Frontend Trust, lockForUpdate, transparent shift reconciliation, and 76 PHPUnit assertions.',
          image: null,
          metrics: [
            { k: 'Automated Tests', v: '21 Tests / 76 Assertions' },
            { k: 'Pricing Security', v: 'Zero Frontend Trust' },
            { k: 'App Mode', v: 'Standalone PWA (>=48px)' },
          ],
          linkLabel: 'github.com/ipankexe/pos-bergegaz',
          linkUrl: 'https://github.com/ipankexe/pos-bergegaz',
        },
      ],
      secondaries: [
        {
          no: '04',
          tag: 'DISKOMINFO INTERNSHIP',
          title: 'Semarang Fire Department Info System',
          stack: 'React 19 • Express 5 • MongoDB • Multer',
          desc: 'Public portal and digital educational visit request workflow with official document uploads and inquiry management.',
          url: 'https://github.com/ipankexe/webdamkar',
        },
        {
          no: '05',
          tag: 'CAPSTONE PLATFORM',
          title: 'Bimkar Event Ticketing Platform',
          stack: 'Laravel • Blade • MySQL 3NF • Tailwind',
          desc: 'Event reservation platform with tiered ticket quota enforcement and normalized relational order tracking.',
          url: 'https://github.com/ipankexe/ticketing_app',
        },
        {
          no: '06',
          tag: 'ACADEMIC DATA & ML',
          title: 'Computer Vision & Data Mining Pipelines',
          stack: 'Python • OpenCV • Pandas • Scikit-Learn • Django',
          desc: 'Image augmentation face-tracking pipeline paired with a Django monitor, plus tabular data cleaning EDA notebooks.',
          url: 'https://github.com/ipankexe/ML-A11202214681-UAS',
        },
      ],
    },
    slide04: {
      section: '04 / FLAGSHIP CASE STUDY 01',
      badge: 'LIVE DEMO • NEXT.JS 15 & TYPESCRIPT',
      title: 'Alir: Personal Finance & Cashflow Tracker',
      problemLabel: 'THE PROBLEM',
      problem:
        'Many finance trackers block users behind mandatory sign-ups before testing, misclassify inter-wallet transfers as expenses, and distort monthly cashflow totals.',
      solutionLabel: 'THE SOLUTION',
      solution:
        'A Local-First web app opening directly with a 3-month demo dataset, sub-5-second transaction entry via preset IDR increments, and strict transfer isolation so net worth and budgets stay exact.',
      highlights: [
        { label: 'Calculation Precision', value: 'Pure Integer IDR Engine (Zero Floating-Point / NaN)' },
        { label: 'Storage Abstraction', value: 'FinanceRepository Interface (Ready for PostgreSQL)' },
        { label: 'Live Deployment', value: 'alirmoneytracker.vercel.app' },
      ],
      desktopCaption: 'Desktop Cashflow Dashboard (Dark Mode)',
      mobileCaption: 'Responsive Mobile View',
    },
    slide05: {
      section: '05 / ALIR ENGINEERING DEEP DIVE',
      title: 'Architecture Behind 6-Month Analytics & Safe Data Export',
      subtitle:
        'Engineered with production discipline: pure domain math decoupled from UI, Zod schema validation, and Vitest-tested spreadsheet export protection.',
      analyticsCaption: '6-Month Recharts Analytics: Income vs Expense, Daily Spend & Weekday vs Weekend',
      budgetsCaption: 'Budget Guardrails: Safe (<80%), Caution (80-99%), Exceeded (>=100%)',
      budgetsNote: 'Inter-wallet transfers are automatically excluded from monthly category budget caps.',
      decisions: [
        {
          index: 'A',
          title: 'Pure Financial Engine (Strict TypeScript)',
          desc: 'All Net Worth, Saving Rate (%), and Month-over-Month expense delta math lives in src/lib/finance-engine.ts as pure integer-IDR functions.',
        },
        {
          index: 'B',
          title: 'Decoupled Repository Pattern',
          desc: 'Storage sits behind a FinanceRepository interface (LocalStorageFinanceRepository), allowing direct migration to Supabase or PostgreSQL without rewriting UI components.',
        },
        {
          index: 'C',
          title: 'Formula-Safe CSV Export (Vitest Tested)',
          desc: 'csv-export.ts adds UTF-8 BOM for clean Excel imports, RFC quoting, and prefix sanitization against spreadsheet formula injection (=, +, -, @), verified by Vitest.',
        },
        {
          index: 'D',
          title: 'Zod Validation & Full JSON Backup',
          desc: 'Every entry passes strict Zod schema validation, paired with complete JSON backup and restore across wallets, budgets, and historical transactions.',
        },
      ],
    },
    slide06: {
      section: '06 / FLAGSHIP CASE STUDY 02',
      badge: 'PRODUCTION-READY • LARAVEL 12 & MYSQL',
      title: 'POS Kulu Asri: Dual-Channel Resto & QR Self-Order',
      problemLabel: 'OPERATIONAL BOTTLENECK',
      problem:
        'Peak dining hours overwhelm manual waiter ordering, paper dockets drift out of sync with the register, and unlogged order cancellations invite cashier leakage.',
      solutionLabel: 'UNIFIED DUAL-CHANNEL ARCHITECTURE',
      solution:
        'Synchronizes Front-Desk Cashier POS and app-free Table QR Self-Ordering into one centralized kitchen ticket stream and relational accounting ledger.',
      pillars: [
        {
          title: 'Atomic Transactions & Table Locking',
          desc: 'Table states (Available, Occupied, Awaiting Payment) remain consistent even when seated guests and front-desk cashiers order simultaneously.',
        },
        {
          title: 'Anti-Fraud Void Audit Trail & RBAC',
          desc: 'Every voided item records operator identity, mandatory reason, timestamp, and amount. Strict role separation across Owner/Admin, Cashier, and Table Guest.',
        },
        {
          title: 'Immutable Price Snapshots & Thermal Print',
          desc: 'Line-item prices are snapshotted permanently so menu price updates never alter historical reports. Supports 58mm and 80mm thermal receipts.',
        },
      ],
      desktopCaption: 'POS Kulu Asri Cashier Terminal',
      mobileCaption: 'Mobile QR Self-Order',
      bottomBar: 'Tables 1-10 Live QR Sync • Unified Kitchen Queue • 58/80mm Thermal Receipts (RawBT)',
    },
    slide07: {
      section: '07 / POS ANALYTICS & BACKEND RELIABILITY',
      title: 'From Owner Profit Intelligence to a 21-Test Street Coffee PWA',
      subtitle:
        'Two distinct POS platforms demonstrating consistent transactional rigor, clear owner metrics, and automated test coverage.',
      leftBadge: 'POS KULU ASRI • OWNER DASHBOARD',
      leftTitle: 'Financial Intelligence: Net Profit, DoD/MoM & Stock',
      leftCaption: 'Admin Dashboard: Daily Revenue, Cashier vs QR Split, DoD & MoM Comparison',
      leftPoints: [
        'Automated estimated Net Profit computed from Revenue minus COGS (HPP).',
        'Interactive daily (DoD) and monthly (MoM) trend charts powered by Chart.js.',
        'Automated Low Stock Alerts and unique QR code management per dining table.',
      ],
      rightBadge: 'BERGEGAS SERIES POS • MOBILE-FIRST PWA',
      rightTitle: 'Zero Frontend Trust & 100% Test Pass',
      rightHeroStat: '21 Tests',
      rightHeroSub: '76 Assertions • 100% Pass (PHPUnit)',
      rightPoints: [
        {
          label: 'Zero Frontend Trust',
          desc: 'All prices and totals are recalculated server-side inside atomic DB::transaction blocks with pessimistic lockForUpdate against tampering and race conditions.',
        },
        {
          label: 'Transparent Shift Reconciliation',
          desc: 'Full Opening Float, real-time Cash/QRIS tracking, and Closing Shift variance checks comparing physical drawer cash vs system totals, locking closed shifts.',
        },
        {
          label: 'One-Handed PWA & 58/80mm Receipts',
          desc: 'Installable fullscreen on Android with >=48px ergonomic touch targets, BRG-YYYYMMDD-XXXX invoicing, and audited atomic void rollbacks.',
        },
      ],
      rightStack: ['Laravel 12', 'MySQL 8', 'Tailwind CSS v4', 'Alpine.js', 'PWA', 'PHPUnit'],
    },
    slide08: {
      section: '08 / FIELD EXPERIENCE & TEAM DISCIPLINE',
      title: 'Government Agency Internship, Capstone Build & F&B Grit',
      subtitle:
        'Pairing collaborative Git software engineering with dependable operational habits tested in fast-moving environments.',
      internBadge: 'GOVERNMENT INTERNSHIP • JUNE - SEPTEMBER 2025',
      internTitle: 'Fullstack Web Developer Intern',
      internOrg: 'Semarang City Communications & Informatics Agency (Diskominfo)',
      internProject: 'Project: Semarang City Fire Department Web Information System',
      internPoints: [
        'Engineered responsive user interfaces with React 19, Tailwind CSS, and Framer Motion.',
        'Built modular Express.js 5 REST APIs backed by MongoDB Mongoose models (Permohonan & Kontak).',
        'Implemented official educational visit request letter uploads via Multer disk storage with unique timestamps.',
        'Collaborated with the agency dev team via Git and GitHub through debugging, testing, and deployment.',
      ],
      photoCaption: 'Code review and internship sign-off session with supervisor at Diskominfo Kota Semarang',
      capstoneBadge: 'CAPSTONE PROJECT • APRIL - JUNE 2026',
      capstoneTitle: 'Fullstack Web Developer (Laravel 12 Restaurant POS)',
      capstoneDesc:
        'Engineered end-to-end POS workflows with atomic rollbacks, lockForUpdate, RBAC access controls, inventory tracking, and Chart.js reporting.',
      fnbBadge: 'TRANSFERABLE SOFT SKILLS • DIKALA KOPI GROUP',
      fnbTitle: 'Operational Habits Carried Into Engineering Teams',
      fnbPillars: [
        { title: 'Communication & Public Speaking', desc: 'Clear project demos and translating non-technical needs into structured requirements.' },
        { title: 'Teamwork & Shift Coordination', desc: 'Reliable handoffs across shifts, directly supporting agile sprints and code reviews.' },
        { title: 'Working Under Pressure', desc: 'Composed accuracy and triage during high-volume rush hours and tight deadlines.' },
        { title: 'Problem Solving & Adaptability', desc: 'Fast response to unexpected daily bottlenecks while protecting delivery quality.' },
      ],
    },
    slide09: {
      section: '09 / TECHNICAL CAPABILITY MATRIX',
      title: 'Verified Tech Stack Grounded in Public Repositories',
      subtitle:
        'No arbitrary skill percentages. Every capability maps directly to its real working proficiency and the shipped repositories that prove it.',
      evidenceBannerLabel: 'VERIFICATION STANDARD',
      evidenceBannerText:
        'Every skill above is actively used across 6 public repositories at github.com/ipankexe and accredited B.S. Informatics Engineering coursework at UDINUS.',
    },
    slide10: {
      section: '10 / ADDITIONAL SYSTEMS & DATA/AI EXPLORATION',
      title: 'Relational Event Ticketing, Computer Vision & Data Mining',
      subtitle:
        'Complementing core web engineering with 3NF database modeling and academic Python pipelines in computer vision and exploratory analysis.',
      cards: [
        {
          badge: 'COMPUTER VISION • ACADEMIC',
          title: 'Facial Tracking & Computer Vision Integration',
          repo: 'github.com/ipankexe/ML-A11202214681-UAS',
          url: 'https://github.com/ipankexe/ML-A11202214681-UAS',
          stack: ['Python', 'OpenCV', 'CNN', 'ImageDataGenerator', 'Django'],
          summary:
            'Image preprocessing and augmentation pipeline improving face-tracking robustness across lighting and angles, paired with a Django monitoring view.',
          bullets: [
            'Float32 pixel normalization (X / 255.0) and one-hot categorical encoding.',
            'Dynamic augmentation: 20° rotation, 0.2 width/height shifts, and horizontal flip.',
            'Django controller dashboard displaying dataset photo counts, users, and model updates.',
          ],
        },
        {
          badge: 'DATA SCIENCE • ACADEMIC',
          title: 'Data Mining & Exploratory Data Analysis',
          repo: 'github.com/ipankexe/DataMining24',
          url: 'https://github.com/ipankexe/DataMining24',
          stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-Learn'],
          summary:
            'Structured tabular data cleaning pipelines focusing on missing-value auditing, distribution checks, and reproducible statistical visualization.',
          bullets: [
            'Missing-value auditing, row deduplication, and skewness-aware mean/median imputation.',
            'Outlier inspection and feature distribution plotting with boxplots, histograms, and scatter plots.',
            'Modular Jupyter Notebook workflow from raw loading to exploratory charts.',
          ],
        },
        {
          badge: 'WEB & DATABASE • CAPSTONE',
          title: 'Bimkar Event Ticketing Platform',
          repo: 'github.com/ipankexe/ticketing_app',
          url: 'https://github.com/ipankexe/ticketing_app',
          stack: ['Laravel', 'Blade', 'MySQL 3NF', 'Tailwind CSS', 'Vite'],
          summary:
            'Laravel event reservation and ticket booking platform managing tiered event quotas and itemized relational customer orders.',
          bullets: [
            'Normalized 3NF relational schema: categories, events, tickets, orders, and order details.',
            'Tiered quota allocation safeguards preventing event overbooking.',
            'Parent order and line-item separation reinforced with safe foreign key cascades.',
          ],
        },
      ],
      honestNote:
        'Transparency Note: Data Analytics and Machine Learning are presented honestly as academic exploration and added value alongside my primary focus in Fullstack & Software Engineering.',
    },
    slide11: {
      section: '11 / EDUCATION & VERIFIED CREDENTIALS',
      title: 'Excellent-Accredited CS Degree + 4 Verified Credentials',
      subtitle:
        'Academic rigor paired with national web competency certification (BNSP), AI Literacy (Google.org & ADB), English proficiency (TOEFL), and career engineering training.',
      degreeTitle: 'Bachelor of Informatics Engineering (S.Kom.)',
      degreeMeta: 'Dian Nuswantoro University (UDINUS) • Faculty of Computer Science • Semarang • Graduated July 8, 2026',
      gpaLabel: 'CUMULATIVE GPA',
      gpaValue: '3.24 / 4.00',
      accreditations: [
        'Excellent Program Accreditation (LAM INFOKOM)',
        'Excellent University Accreditation (BAN-PT)',
        'UDINUS Blockchain Verified Diploma',
      ],
      bnspBanner: {
        kicker: 'NATIONAL AUTHORITY',
        title: 'Professional Certification (BNSP)',
        sub: 'Web Development Scheme',
      },
      certs: [
        {
          id: 'ai-literacy',
          preview: '/certificates/preview-ai-literacy-p1.jpg',
          tag: 'AI & CLOUD • NOV 2025',
          title: 'AI Literacy for Everyone',
          issuer: 'BASS • Google.org • ADB • UDINUS',
          metric: '16 Hours • 9 Competencies',
          detail: 'Prompt Engineering, Generative AI, LLMs, Responsible AI & Cloud AI.',
          code: 'ID: CERT-DFT0ZOEPC3AF',
        },
        {
          id: 'toefl-cflt',
          preview: '/certificates/preview-toefl-cflt-udinus.jpg',
          tag: 'ENGLISH • JAN 2026',
          title: 'TOEFL-Equivalent (CFLT UDINUS)',
          issuer: 'Faculty of Humanities, UDINUS',
          metric: 'Total Score 460',
          detail: 'Listening 48 • Structure 47 • Reading 43 (Valid through Jan 2028).',
          code: 'ID: CFLT-20260120-OL00810',
        },
        {
          id: 'workshop-bengkel-koding',
          preview: '/certificates/preview-workshop-bengkel-koding.jpg',
          tag: 'CAREER ENG • DEC 2025 - JAN 2026',
          title: 'Informatics Career Workshop',
          issuer: 'Bengkel Koding & FIK UDINUS',
          metric: '5-Week Intensive',
          detail: 'Industry software engineering standards, portfolio architecture & hiring readiness.',
          code: 'ID: 0114/G.12/UDN-02/I/2026',
        },
        {
          id: 'bnsp-web-dev',
          preview: null,
          tag: 'NATIONAL CERTIFICATION • 2026',
          title: 'Web Development Competency Scheme',
          issuer: 'Indonesian Professional Certification Authority (BNSP)',
          metric: 'Verified by BNSP • SKKNI',
          detail: 'National SKKNI occupational assessment covering web architecture, structured code, database integration & testing.',
          code: 'Official copy available on request',
        },
      ],
    },
    slide12: {
      section: '12 / NEXT STEPS',
      kicker: 'OPEN FOR FULL-TIME ROLES & PROJECT COLLABORATION',
      headlineLine1: "Let's Discuss How I Can",
      headlineAccent: 'Contribute to Your Team.',
      subheadline:
        'Immediately available for Entry-Level Software Engineer, Fullstack Web Developer, or Backend Developer roles. Every contact and demo link below is clickable directly inside this PDF.',
      channelsHeading: 'DIRECT CHANNELS & LIVE LINKS',
      channels: [
        { label: 'WhatsApp (Fastest Reply)', value: '+62 857-9947-9834', href: 'https://wa.me/6285799479834', tone: 'emerald' },
        { label: 'Direct Email', value: 'irfaanmuh27@gmail.com', href: 'mailto:irfaanmuh27@gmail.com', tone: 'cobalt' },
        { label: 'LinkedIn Profile', value: 'linkedin.com/in/irfanswettiawan', href: 'https://www.linkedin.com/in/irfanswettiawan', tone: 'cobalt' },
        { label: 'GitHub Public Repositories', value: 'github.com/ipankexe', href: 'https://github.com/ipankexe', tone: 'slate' },
        { label: 'Interactive Portfolio Website', value: 'portfolioku-have-fun-irfun.vercel.app', href: 'https://portfolioku-have-fun-irfun.vercel.app', tone: 'cobalt' },
        { label: 'Alir Live Web App Demo', value: 'alirmoneytracker.vercel.app', href: 'https://alirmoneytracker.vercel.app', tone: 'emerald' },
      ],
      photoCaption: 'Ready to Talk?',
      photoSub: 'Semarang, Indonesia • Remote / Onsite / Open to Relocate',
      availability: 'Available immediately for technical interviews, live code walkthroughs, and onboarding.',
    },
  },
};

export const deckSourceData = {
  projects,
  experiences,
  skillsData,
  academicRecord,
  certificates,
};
