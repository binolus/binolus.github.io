// All copy lives here so the page can be re-themed without touching layout.
// Sections read from this file; remove a section by deleting it from App.tsx.

export const brand = {
  name: 'binolus',
}

export const nav = {
  links: [
    { label: 'Proyek', href: '#proyek' },
    { label: 'Unggulan', href: '#unggulan' },
    { label: 'Prinsip', href: '#prinsip' },
    { label: 'FAQ', href: '#faq' },
  ],
  signIn: { label: 'GitHub', href: 'https://github.com/binolus' },
  cta: { label: 'Lihat proyek', href: '#proyek' },
}

export const hero = {
  badge: 'Proyek open source dari binolus',
  badgeHref: 'https://github.com/binolus',
  title: ['Aplikasi kecil untuk', 'hidup yang lebih sederhana'],
  highlight: 'sederhana',
  description:
    'Aplikasi Android, Windows, dan web yang jalan offline, tanpa akun, dan tanpa iklan. Semua kodenya terbuka di GitHub.',
  primary: { label: 'Jelajahi proyek', href: '#proyek' },
  secondary: { label: 'Lihat GitHub', href: 'https://github.com/binolus' },
  footnote: 'Gratis · Open source · Data tetap di perangkatmu',
}

export type Project = {
  key: string
  name: string
  tagline: string
  description: string
  category: string
  platform: string
  tags: string[]
  hue: number
  repo: string
  site?: string
  download?: string
}

export const projects = {
  eyebrow: 'Proyek',
  title: 'Sepuluh proyek, satu prinsip: berguna tanpa ribet',
  description: 'Aplikasi yang aku pakai sendiri, lalu aku buka kodenya. Pilih yang sesuai kebutuhanmu.',
  items: [
    {
      key: 'catat-sehat',
      name: 'Catat Sehat',
      tagline: 'Pencatatan kesehatan pribadi, 100% offline.',
      description:
        'Pantau tekanan darah, gula darah, kolesterol, dan tujuh metrik kesehatan. Ada pengingat obat, ekspor PDF untuk dokter, dan backup terenkripsi.',
      category: 'Kesehatan',
      platform: 'Android',
      tags: ['Android', 'Flutter', 'Offline'],
      hue: 165,
      repo: 'https://github.com/binolus/catat-sehat',
      site: 'https://binolus.github.io/catat-sehat/',
      download: 'https://github.com/binolus/catat-sehat/releases/latest',
    },
    {
      key: 'ev-speed',
      name: 'EV Speed',
      tagline: 'Speedometer GPS dan buku servis motor listrik.',
      description:
        'Catat rute, konsumsi Wh/km, biaya pengisian, dan jadwal servis komponen motor listrik. Bisa dipakai di HUD setang, lengkap dengan peta dan ekspor GPX.',
      category: 'Speedometer',
      platform: 'Android',
      tags: ['Android', 'Kotlin', 'Offline'],
      hue: 220,
      repo: 'https://github.com/binolus/ev-speed',
      site: 'https://binolus.github.io/ev-speed/',
      download: 'https://github.com/binolus/ev-speed/releases/latest',
    },
    {
      key: 'ev-maps',
      name: 'EV Maps',
      tagline: 'Peta offline SPKLU dan SPLU di Pulau Jawa.',
      description:
        '1.650+ titik pengisian daya untuk motor listrik, dengan filter R2, adapter Type 2, dan R4 DC. Titik baru bisa dilaporkan lewat GitHub.',
      category: 'SPKLU',
      platform: 'Android',
      tags: ['Android', 'Kotlin', 'OpenStreetMap'],
      hue: 140,
      repo: 'https://github.com/binolus/ev-maps',
    },
    {
      key: 'real-link',
      name: 'Real-link',
      tagline: 'Aplikasi pendamping Realme Watch 5 dengan sinkron Health Connect.',
      description:
        'Kotlin + Jetpack Compose. Baca data BLE VeryFit langsung tanpa cloud, simpan riwayat 30 hari, lihat grafik tren 7 hari, dan sinkronkan langkah, detak jantung, SpO2, tidur, serta workout ke Google Health Connect.',
      category: 'Wearable',
      platform: 'Android',
      tags: ['Android', 'Kotlin', 'Health Connect'],
      hue: 330,
      repo: 'https://github.com/binolus/Real-link',
      download: 'https://github.com/binolus/Real-link/releases/latest',
    },
    {
      key: 'midea-ac-monitor',
      name: 'Midea AC Monitor',
      tagline: 'Monitor dan kendali AC Midea lewat LAN lokal.',
      description:
        'Satu biner Go statis untuk OpenWrt. Pantau watt, suhu, dan biaya listrik AC, lalu atur AC langsung dari PWA tanpa cloud.',
      category: 'Listrik',
      platform: 'OpenWrt · Linux',
      tags: ['OpenWrt', 'Go', 'PWA', 'LAN lokal'],
      hue: 195,
      repo: 'https://github.com/binolus/Midea-AC-monitor',
    },
    {
      key: 'yahya-drive',
      name: 'Yahya Drive',
      tagline: 'Telegram jadi cloud drive portabel di Windows.',
      description:
        'Satu file EXE tanpa installer. Bisa dipasang sebagai drive di File Explorer, memakai akun Telegram sendiri, dan memperbarui diri dari GitHub Releases.',
      category: 'Cloud drive',
      platform: 'Windows',
      tags: ['Windows', 'Dart', 'Portable'],
      hue: 210,
      repo: 'https://github.com/binolus/yahya-drive',
      site: 'https://binolus.github.io/yahya-drive/',
      download: 'https://github.com/binolus/yahya-drive/releases/latest',
    },
    {
      key: 'pockettube',
      name: 'PocketTube',
      tagline: 'Klien YouTube untuk layar sentuh Android.',
      description:
        'Fork SmartTube untuk ponsel: putar di latar belakang, Picture-in-Picture, SponsorBlock, DeArrow, unduh offline, dan masuk dengan kode tanpa berbagi kata sandi.',
      category: 'YouTube',
      platform: 'Android',
      tags: ['Android', 'Java', 'Media3'],
      hue: 0,
      repo: 'https://github.com/binolus/PocketTube',
      download: 'https://github.com/binolus/PocketTube/releases/latest',
    },
    {
      key: 'bino-morphe-patch',
      name: 'Bino Morphe Patch',
      tagline: 'Kumpulan patch Morphe untuk aplikasi Android.',
      description:
        'Satu repo untuk semua patch Morphe buatan binolus. Hapus paywall dan iklan, buka fitur premium, dan login Google lewat MicroG-RE pada aplikasi yang didukung.',
      category: 'Patch',
      platform: 'Android · Morphe',
      tags: ['Android', 'Morphe', 'Kotlin'],
      hue: 45,
      repo: 'https://github.com/binolus/bino-morphe-patch',
      download: 'https://github.com/binolus/bino-morphe-patch/releases/latest',
    },
    {
      key: 'media-service-core',
      name: 'MediaServiceCore',
      tagline: 'API Java tidak resmi untuk YouTube.',
      description:
        'Pustaka Java untuk mengambil metadata, pencarian, dan stream YouTube. Dipakai bersama proyek pemutar video.',
      category: 'Library',
      platform: 'Java',
      tags: ['Java', 'Library'],
      hue: 28,
      repo: 'https://github.com/binolus/MediaServiceCore',
    },
    {
      key: 'shared-modules',
      name: 'SharedModules',
      tagline: 'Utilitas bersama untuk proyek pemutar.',
      description:
        'Kumpulan modul Java yang dipakai bersama oleh proyek seperti SmartYouTubeTV dan PocketTube.',
      category: 'Library',
      platform: 'Java',
      tags: ['Java', 'Library'],
      hue: 260,
      repo: 'https://github.com/binolus/SharedModules',
    },
  ] satisfies Project[],
}

export const showcase = {
  eyebrow: 'Aplikasi unggulan',
  title: 'Lihat sekilas tampilannya',
  tabs: [
    {
      key: 'catat-sehat',
      title: 'Catat Sehat',
      description:
        'Dasbor kesehatan, tren tekanan darah, dan setup awal. Semua data tersimpan lokal di perangkat.',
      href: 'https://binolus.github.io/catat-sehat/',
      layout: 'phone' as const,
      images: [
        { src: '/shots/catat-sehat-1.webp', alt: 'Beranda Catat Sehat', width: 720, height: 1348 },
        { src: '/shots/catat-sehat-2.webp', alt: 'Tekanan darah Catat Sehat', width: 720, height: 1348 },
        { src: '/shots/catat-sehat-3.webp', alt: 'Setup profil awal Catat Sehat', width: 720, height: 1348 },
      ],
    },
    {
      key: 'ev-speed',
      title: 'EV Speed',
      description:
        'Cockpit speedometer, riwayat perjalanan, dan buku servis motor listrik dalam satu aplikasi.',
      href: 'https://binolus.github.io/ev-speed/',
      layout: 'phone' as const,
      images: [
        { src: '/shots/ev-speed-1.webp', alt: 'Cockpit EV Speed', width: 540, height: 1188 },
        { src: '/shots/ev-speed-2.webp', alt: 'Riwayat perjalanan EV Speed', width: 540, height: 1188 },
        { src: '/shots/ev-speed-3.webp', alt: 'Buku servis EV Speed', width: 540, height: 1188 },
      ],
    },
    {
      key: 'yahya-drive',
      title: 'Yahya Drive',
      description:
        'Drive Telegram di File Explorer Windows. Kelola file, atur preset tampilan, dan pasang drive huruf dalam sekali klik.',
      href: 'https://binolus.github.io/yahya-drive/',
      layout: 'desktop' as const,
      images: [
        { src: '/shots/yahya-drive-1.webp', alt: 'Yahya Drive di Windows', width: 1400, height: 875 },
      ],
    },
  ],
}

export const steps = {
  eyebrow: 'Cara aku membangun',
  title: 'Sederhana, privat, dan terbuka',
  items: [
    {
      title: 'Data tetap di perangkatmu',
      description: 'Sebagian besar aplikasi berjalan offline. Tidak ada server yang menyimpan data pribadimu.',
    },
    {
      title: 'Tanpa akun dan tanpa iklan',
      description: 'Buka aplikasi dan langsung pakai. Tidak perlu mendaftar atau membayar langganan.',
    },
    {
      title: 'Kode terbuka di GitHub',
      description: 'Setiap proyek bisa kamu baca, laporkan masalahnya, atau bantu kembangkan.',
    },
  ],
}

export const metrics: { value: number; label: string; suffix?: string; note?: string }[] = [
  { value: 10, label: 'Proyek open source' },
  { value: 1650, suffix: '+', label: 'Titik pengisian di EV Maps', note: 'Data OpenStreetMap dan Open Charge Map' },
  { value: 0, label: 'Akun yang dibutuhkan' },
  { value: 0, label: 'Iklan di dalam aplikasi' },
]

export const faq = {
  title: 'Pertanyaan yang sering muncul',
  items: [
    {
      q: 'Apakah semua proyek gratis?',
      a: 'Ya. Semua proyek gratis dan open source. Tidak ada langganan atau fitur berbayar.',
    },
    {
      q: 'Apakah aku harus membuat akun?',
      a: 'Tidak. Catat Sehat, EV Speed, EV Maps, Midea AC Monitor, dan PocketTube tidak meminta akun. Yahya Drive memakai akun Telegram milikmu sendiri.',
    },
    {
      q: 'Di mana data aku disimpan?',
      a: 'Di perangkatmu. Catat Sehat, EV Speed, dan EV Maps menyimpan data secara lokal. Midea AC Monitor berjalan di router di jaringanmu sendiri.',
    },
    {
      q: 'Apakah aplikasi Android tersedia di Play Store?',
      a: 'Belum. APK bisa diunduh langsung dari halaman GitHub Releases tiap proyek. Izinkan instalasi dari sumber tidak dikenal saat memasangnya.',
    },
    {
      q: 'Dari mana data titik pengisian di EV Maps?',
      a: 'Data awal berasal dari OpenStreetMap dan Open Charge Map. Pengguna bisa memverifikasi atau menambah titik lewat GitHub Issue.',
    },
    {
      q: 'Bisa dipakai di iPhone?',
      a: 'Belum. Saat ini aplikasi hanya tersedia untuk Android, Yahya Drive untuk Windows, dan Midea AC Monitor untuk OpenWrt atau Linux.',
    },
  ],
}

export const cta = {
  title: 'Punya ide atau menemukan masalah?',
  description: 'Buka repo di GitHub untuk melapor, memberi saran, atau melihat kode. Semua proyek ada di satu tempat.',
  primary: { label: 'Buka GitHub', href: 'https://github.com/binolus' },
  secondary: { label: 'Lihat semua proyek', href: '#proyek' },
}

export const footer = {
  blurb: 'Proyek open source buatan binolus. Offline-first, tanpa iklan, dan data tetap di perangkatmu.',
  columns: [
    {
      title: 'Proyek',
      links: [
        { label: 'Catat Sehat', href: 'https://binolus.github.io/catat-sehat/' },
        { label: 'EV Speed', href: 'https://binolus.github.io/ev-speed/' },
        { label: 'EV Maps', href: 'https://github.com/binolus/ev-maps' },
        { label: 'Real-link', href: 'https://github.com/binolus/Real-link' },
        { label: 'Midea AC Monitor', href: 'https://github.com/binolus/Midea-AC-monitor' },
        { label: 'Yahya Drive', href: 'https://binolus.github.io/yahya-drive/' },
        { label: 'PocketTube', href: 'https://github.com/binolus/PocketTube' },
        { label: 'Bino Morphe Patch', href: 'https://github.com/binolus/bino-morphe-patch' },
      ],
    },
    {
      title: 'Lainnya',
      links: [
        { label: 'GitHub binolus', href: 'https://github.com/binolus' },
        { label: 'Situs pribadi', href: 'https://binolus.github.io' },
        { label: 'Semua repo', href: 'https://github.com/binolus?tab=repositories' },
      ],
    },
    {
      title: 'Halaman',
      links: [
        { label: 'Proyek', href: '#proyek' },
        { label: 'Unggulan', href: '#unggulan' },
        { label: 'Prinsip', href: '#prinsip' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
  ],
  legal: `© ${new Date().getFullYear()} binolus`,
}
