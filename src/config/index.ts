import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Dwi Kurniawan — Fullstack & Mobile Developer",
  author: "Muhammad Dwi Kurniawan",
  description:
    "Saya adalah seorang Full-Stack Web & Mobile Developer yang berdedikasi dengan keahlian kuat di bidang Front-End, Back-End, serta pengembangan aplikasi Android. Saya membangun aplikasi web dan Android yang berkualitas tinggi, responsif, dan scalable menggunakan teknologi modern untuk menghadirkan pengalaman pengguna yang optimal.",
  lang: "id",
  siteLogo: "/dwi-avatar.jpg",
  navLinks: [
    { text: "Pengalaman", href: "#experience" },
    { text: "Proyek", href: "#projects" },
    { text: "Tentang", href: "#about" },
    { text: "Kontak", href: "#contact" },
  ],
  socialLinks: [
    { text: "LinkedIn", href: "https://linkedin.com" },
    { text: "Github", href: "https://github.com" },
    { text: "Instagram", href: "https://instagram.com" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    greetingPrefix: "Halo!",
    name: "Dwi Kurniawan",
    greetingSuffix: "di sini",
    specialty: "Fullstack & Mobile Developer",
    summary:
      "Saya adalah seorang Full-Stack Web & Mobile Developer yang berdedikasi dengan keahlian kuat di bidang Front-End, Back-End, serta pengembangan aplikasi Android. Saya membangun aplikasi web dan Android yang berkualitas tinggi, responsif, dan scalable menggunakan teknologi modern untuk menghadirkan pengalaman pengguna yang optimal.",
    email: "mdwikurniawan160126@gmail.com",
    skills: [
      { name: "Vue.js", icon: "/icon_skills/vue-js.png" },
      { name: "JavaScript", icon: "/icon_skills/javascript.png" },
      { name: "Laravel", icon: "/icon_skills/laravel.png" },
      { name: "PHP", icon: "/icon_skills/php.png" },
      {
        name: "Express.js",
        icon: "/icon_skills/express-js.png",
        invertInDark: true,
      },
      { name: "Flutter", icon: "/icon_skills/flutter.png" },
      { name: "Dart", icon: "/icon_skills/dart.png" },
      { name: "Git", icon: "/icon_skills/git.png" },
      { name: "GitHub", icon: "/icon_skills/github.png", invertInDark: true },
      { name: "VS Code", icon: "/icon_skills/visual-studio-code.png" },
      { name: "Antigravity", icon: "/icon_skills/antigravity-logo.png" },
    ],
  },
  experience: [
    {
      company: "PT Quantum Leap",
      position: "Fullstack & Mobile Developer",
      startDate: "13 Juni",
      endDate: "Sekarang",
      summary: [
        "Perusahaan yang bergerak di bidang solusi bisnis terintegrasi (Integrated Business Solution) dan pengembangan perangkat lunak, dengan fokus utama pada sistem ERP (Enterprise Resource Planning) modular berteknologi AI serta dasbor analitik real-time untuk berbagai sektor industri (manufaktur, ritel & distribusi, HRIS, manajemen proyek, dan SIMRS).",
        "Menyediakan ekosistem layanan teknologi yang mencakup pengembangan website, sistem manajemen bisnis, konsultasi IT & manajemen, hingga pelatihan IT (qqltech.com).",
      ],
    },
    {
      company: "Matadewa Acrylic",
      position: "Magang",
      startDate: "Oktober 2022",
      endDate: "Desember 2022",
      summary: [
        "Usaha yang bergerak di bidang industri fabrikasi kustom, periklanan luar ruang, dan percetakan kreatif berbasis pengolahan material akrilik, logam, serta non-logam di Surabaya.",
        "Melayani pembuatan reklame (neon box, huruf timbul, ACP), pemrosesan presisi (laser cutting, CNC router, grafir, print UV flatbed, sticker cutting), hingga produk kustom seperti plakat, piala, rak display, dan suvenir.",
      ],
    },
    {
      company: "Cortez Studio",
      position: "Magang",
      startDate: "September 2022",
      endDate: "Oktober 2022",
      summary: [
        "Usaha yang bergerak di bidang industri jasa fotografi komersial dan dokumentasi studio.",
        "Melayani pemotretan studio dengan latar belakang 3D maupun polos untuk berbagai kebutuhan acara, seperti wisuda, ulang tahun, foto keluarga, pre-wedding, hingga pernikahan.",
      ],
    },
  ],
  projects: [
    {
      name: "Bosbaut",
      category: "website",
      summary:
        "Bos Baut (Hutomo Group ERP) adalah aplikasi web Enterprise Resource Planning (ERP) berskala enterprise yang mengintegrasikan seluruh operasional bisnis perusahaan dalam satu platform terpusat. Aplikasi ini mencakup enam modul utama—Setup & Administrasi, Purchasing & Subkontrak, Inventory/Gudang, Marketing & POS Kasir Ritel, Production/Manufaktur, serta Accounting & Pelaporan Keuangan—yang didukung oleh arsitektur komponen berbasis AG Grid, validasi form (VeeValidate & Zod), visualisasi data (Chart.js), diagram struktur organisasi interaktif (Vue Flow & Dagre), pemetaan lokasi (Leaflet), serta cetak dan ekspor PDF dokumen transaksi. Dari sisi pengalaman pengguna dan keamanan, sistem ini dilengkapi kontrol akses RBAC multi-responsibility, workflow approval bertingkat dengan notifikasi real-time, proteksi dirty form, AFK auto-logout lintas tab, dashboard dinamis per role, hingga navigasi cerdas menggunakan AI Chatbot dan pencarian menu berbasis suara (Voice Menu Search).",
      image: "/bosbaut.png",
      techStack: ["Vue 3", "TypeScript", "Tailwind CSS", "Express.js"],
    },
    {
      name: "Bintang Lima Rice Mill (BLP)",
      category: "website",
      summary:
        "Bintang Lima Rice Mill (BLP) — Sistem ERP Penggilingan Padi (SSOPO Admin) merupakan aplikasi Enterprise Resource Planning berbasis web untuk industri penggilingan padi (rice mill) yang dibangun menggunakan Laravel (PHP), Vue 3 (Composition API), Blade, Tailwind CSS, dan AG-Grid dengan arsitektur Single Page Application terintegrasi REST API. Sistem ini mendigitalisasi seluruh alur operasional pabrik dari hulu ke hilir, mencakup modul Pengaturan (manajemen hak akses, user, penomoran otomatis, armada kendaraan, dan operator), Pembelian (rencana pembelian, penerimaan gabah dengan pencatatan sortiran dan kadar air, pembelian bahan mentah maupun barang/jasa, faktur, dan retur), Produksi dua tahap (SPK & hasil produksi material/pengeringan dryer, SPK & hasil produksi lanjutan, uji lab harian, serta rendemen), Persediaan (stok multi-gudang dan dryer, transfer gudang/dryer, penyesuaian stok, dan stock opname), Penjualan (penentuan harga bertingkat, order penjualan, surat jalan, daftar muat truk dengan kontrol kapasitas, faktur penjualan, dan retur), hingga Keuangan & Aset Tetap (COA, kas/bank, pembayaran hutang, penerimaan piutang, memo jurnal, serta pengelolaan dan penyusutan aset).",
      image: "/blp.jpg",
      techStack: ["PHP & Laravel", "Vue 3", "Tailwind CSS"],
    },
    {
      name: "My MSC (MSC HRIS)",
      category: "mobile",
      summary:
        "My MSC (MSC HRIS) adalah aplikasi mobile HRIS berbasis Flutter yang saya kembangkan untuk mendigitalisasi kebutuhan administrasi SDM karyawan MSC dalam satu platform. Aplikasi ini mencakup autentikasi dan manajemen sesi pengguna, pengecekan pembaruan versi aplikasi, serta dashboard utama yang memuat informasi karyawan seperti saldo cuti dan pengumuman. Fitur intinya meliputi presensi check-in/check-out/istirahat berbasis lokasi secara real-time dengan validasi radius, foto selfie kamera depan, deteksi wajah (ML Kit), dan pencegahan fake GPS, lengkap dengan riwayat kehadiran. Selain itu, aplikasi menyediakan pengajuan dan pemantauan izin/cuti, perjalanan dinas (SPD) beserta realisasinya, akses slip gaji dalam bentuk PDF, perpanjangan kontrak, notifikasi aktivitas, logbook harian, unduh berkas/dokumen, hingga pengelolaan profil dan biodata karyawan. Untuk peran superadmin, tersedia alur persetujuan (approval) bertahap untuk memproses pengajuan seperti cuti, dinas, lembur, dan realisasi dinas, sehingga keseluruhan proses kehadiran hingga persetujuan administrasi karyawan dapat berjalan terintegrasi, terpantau, dan lebih efisien.",
      image: "/msc-hris.jpg",
      techStack: ["Flutter", "Dart"],
    },
    {
      name: "Proyek Mobile 2",
      category: "mobile",
      summary:
        "Slot proyek aplikasi Android kedua — siap diisi dengan detail dan pratinjau aplikasi Android yang pernah Anda kerjakan.",
      techStack: ["Android"],
    },
  ],
  about: {
    description: `
      Hai, saya Muhammad Dwi Kurniawan, seorang Software Developer yang berfokus pada pengembangan aplikasi web (Full-Stack) dan mobile Android, sekaligus mahasiswa Teknik Informatika di Universitas 17 Agustus 1945 Surabaya. Berbekal latar belakang pendidikan jurusan Multimedia saat SMK di SMK Wachid Hasyim, saya terbiasa memadukan kepekaan desain visual dengan logika pemrograman yang terstruktur.

      Pengalaman di bidang desain grafis (Canva dan Photoshop) membantu saya merancang antarmuka yang rapi dan nyaman digunakan, sementara pengalaman sebagai Software Developer mengasah kemampuan saya dalam membangun aplikasi web maupun Android yang responsif, skalabel, dan siap mendukung kebutuhan bisnis nyata—didukung manajemen proyek, pemecahan masalah teknis, serta kerja sama tim.
    `,
    image: "/dwi-big.png",
  },
  contact: {
    title: "Punya Ide atau Proyek?",
    subtitle: "Ceritakan kepada saya.",
    description:
      "Saya terbuka untuk proyek freelance, peluang kerja penuh waktu, maupun kolaborasi yang bermakna.",
    email: "mdwikurniawan160126@gmail.com",
    whatsapp: "6287785216067",
  },
};

// #5755ff
