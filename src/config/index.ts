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
      { name: "MySQL", icon: "/icon_skills/mysql.png" },
      { name: "PostgreSQL", icon: "/icon_skills/postgresql.png" },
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
      name: "ERP MSC",
      category: "website",
      summary:
        "ERP MSC adalah aplikasi web ERP berbasis Vue 3, Vite, Pinia, Vue Router, dan Tailwind CSS yang terintegrasi dengan REST API dinamis untuk mengelola operasional bisnis secara end-to-end. Sistem ini mencakup modul Setup (company, user/role/responsibility, menu, approval, format penomoran), Inventory (master gudang/item, stock adjustment, transform/bundle, stock opname, transfer warehouse & konfirmasi, peminjaman/pengembalian barang, laporan stok), Purchasing (PO, revisi/closing, penerimaan barang, purchase invoice/return, laporan), Impor (alur PO impor hingga barang masuk), Marketing/Sales dan E-Commerce (quotation, SO, approval, delivery order/surat jalan, sales invoice, faktur pajak, retur, laporan penjualan), Service After-Sales (penerimaan service, peminjaman part, service final, service keluar, invoice/nota service, hingga pengembalian barang & pelacakan status), Fixed Asset (siklus aset & depresiasi), serta Accounting (jurnal/kas-bank, hutang-piutang, rekonsiliasi, closing periode, laporan keuangan seperti GL, trial balance, laba rugi, neraca, dan PPN), dengan fitur lintas modul seperti RBAC, approval workflow, penomoran dokumen otomatis, cetak dokumen, validasi transaksi, dan ekspor laporan (Excel/PDF).",
      image: "/erp-msc.png",
      techStack: ["Vue 3", "Vite", "Pinia", "Vue Router", "Tailwind CSS"],
    },
    {
      name: "Sistem Manajemen Minimarket",
      category: "website",
      summary:
        "Proyek Sistem Manajemen Minimarket adalah aplikasi web terintegrasi yang membangun alur operasional toko dari hulu ke hilir, dengan backend Node.js/Express, Prisma, dan PostgreSQL/Supabase serta frontend Vue 3, TypeScript, Pinia, dan Vue Router. Sistem dimulai dari autentikasi dan RBAC untuk empat peran—Super Admin, Admin, Kasir, dan Gudang—lalu pengelolaan master data pengguna, menu, kategori/rak, satuan, item, supplier, dan katalog harga modal. Pengaturan ROP dan stok minimum memicu notifikasi serta Auto-PR otomatis saat stok menurun, yang kemudian dikonversi menjadi purchase order, dikirim, dan dilacak ke supplier. Alur pembelian dilanjutkan dengan penerimaan barang yang menambah stok Gudang, penanganan barang rusak dan retur, verifikasi tiga arah antara PO–penerimaan–retur untuk mengunci nilai invoice, serta pencatatan utang dan pembayaran. Stok Gudang lalu dimutasikan ke Rak, koreksi fisik dilakukan lewat stock opname, dan kasir melakukan checkout yang langsung menurunkan stok Rak serta mencatat omzet; penutupan shift menggunakan blind closing sehingga sistem sendiri yang menghitung ekspektasi kas dan selisihnya. Dashboard role-aware dan notifikasi merangkum seluruh aktivitas, sementara penjualan harian kembali memperbarui ROP dan memicu Auto-PR berikutnya. Dengan transaksi atomik, kartu stok, dan pembatasan akses per role, proyek ini menghadirkan siklus inventory–purchasing–POS yang konsisten, aman, dan siap digunakan untuk operasional minimarket.",
      image: "/minimarket.png",
      techStack: ["Vue 3", "TypeScript", "Express.js", "Prisma", "PostgreSQL"],
    },
    {
      name: "CatatanKeu",
      category: "website",
      summary:
        "CatatanKeu adalah aplikasi web pencatatan keuangan pribadi berbasis Vue 3 dan REST API Node.js/Express dengan database PostgreSQL yang membantu pengguna mengelola keuangan secara terstruktur dan aman melalui autentikasi akun (registrasi/login JWT). Aplikasi ini menyediakan fitur pengelolaan kategori pemasukan dan pengeluaran (kategori default maupun kustom), pencatatan transaksi dengan filter periode/tipe serta opsi pengaitan pengeluaran ke sumber budget pemasukan, perencanaan budget bulanan per kategori dengan indikator progres (terpakai/sisa) termasuk pembuatan transaksi pemasukan otomatis dari budget, serta dashboard ringkasan yang menampilkan total pemasukan, pengeluaran, saldo, dan rincian transaksi per kategori berdasarkan bulan dan tahun sehingga pengguna dapat memantau arus kas dan mengontrol anggaran dengan lebih mudah.",
      image: "/catatankeu.png",
      techStack: ["Vue 3", "Express.js", "PostgreSQL", "JWT"],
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
      name: "CatatanKeu",
      category: "mobile",
      summary:
        "CatatanKeu adalah aplikasi mobile Flutter untuk pencatatan keuangan pribadi yang membantu pengguna mengelola keuangan secara terstruktur melalui fitur autentikasi (registrasi, login, dan logout dengan sesi token aman), dashboard ringkasan yang menampilkan sapaan pengguna, pemilih periode bulan/tahun, total pemasukan–pengeluaran bulanan serta saldo keseluruhan, dan ringkasan pengeluaran/pemasukan per kategori; dilengkapi manajemen transaksi (tambah, lihat, filter berdasarkan tipe dan periode, edit, dan hapus) dengan dukungan pemilihan kategori, tanggal, sumber dana dari budget pemasukan, serta penanda transaksi otomatis yang dihasilkan dari budget, manajemen kategori pemasukan/pengeluaran, dan manajemen budget bulanan dengan indikator progres sisa/terpakai beserta perhitungan otomatis, sehingga pengguna dapat memantau arus kas, mengontrol anggaran, dan mengambil keputusan finansial dengan lebih mudah dalam satu aplikasi yang terintegrasi dengan REST API.",
      image: "/catatankeu-mobile.jpg",
      techStack: ["Flutter", "Dart", "REST API"],
    },
  ],
  about: {
    description: `
      Hai, saya Muhammad Dwi Kurniawan, seorang Software Developer yang berfokus pada pengembangan aplikasi web (Full-Stack) dan mobile Android, sekaligus mahasiswa Teknik Informatika di Universitas 17 Agustus 1945 Surabaya. Berbekal latar belakang pendidikan jurusan Multimedia saat SMK di SMK Wachid Hasyim, saya terbiasa memadukan kepekaan desain visual dengan logika pemrograman yang terstruktur.

      Pengalaman di bidang desain grafis (Canva dan Photoshop) membantu saya merancang antarmuka yang rapi dan nyaman digunakan, sementara pengalaman sebagai Software Developer mengasah kemampuan saya dalam membangun aplikasi web maupun Android yang responsif, skalabel, dan siap mendukung kebutuhan bisnis nyata—didukung manajemen proyek, pemecahan masalah teknis, serta kerja sama tim.
    `,
    image: "/foto mantap.jpeg",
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
