// Semua teks dan daftar proyek terpusat di sini agar mudah dirawat.

export type AccentTone = 'yellow' | 'blue' | 'green' | 'red'

export const brand = {
  name: 'binolus',
  domain: 'binolus.loc.cc',
}

export const nav = {
  links: [
    { label: 'Proyek', href: '#proyek' },
    { label: 'Tampilan', href: '#unggulan' },
    { label: 'Prinsip', href: '#prinsip' },
    { label: 'FAQ', href: '#faq' },
  ],
  signIn: { label: 'GitHub', href: 'https://github.com/binolus' },
  cta: { label: 'Lihat proyek', href: '#proyek' },
}

export const hero = {
  badge: 'Open source dari binolus',
  badgeHref: 'https://github.com/binolus',
  title: ['Aplikasi kecil untuk', 'hidup yang lebih sederhana'],
  description:
    'Utilitas Android, Windows, dan router lokal yang jalan offline, tanpa akun, dan tanpa iklan. Semua kodenya terbuka di GitHub.',
  primary: { label: 'Jelajahi proyek', href: '#proyek' },
  secondary: { label: 'Buka GitHub', href: 'https://github.com/binolus' },
  footnote: 'Gratis · Open source · Data tetap di perangkatmu',
}

export type Project = {
  key: string
  name: string
  shortName: string
  tagline: string
  description: string
  category: string
  platform: string
  tags: string[]
  accent: AccentTone
  featured: boolean
  repo: string
  site?: string
  download?: string
  badge?: string
}

export const projects = {
  eyebrow: 'Proyek Utama',
  title: 'Lima aplikasi inti yang aktif dirawat',
  description:
    'Semua dipakai sendiri sehari-hari, lalu dibuka kodenya agar bisa diaudit dan dipakai siapa saja tanpa ribet.',
  secondaryEyebrow: 'Proyek Lainnya',
  secondaryTitle: 'Utilitas tambahan untuk router dan media',
  items: [
    {
      key: 'bino-morphe-patch',
      name: 'Bino Morphe Patch',
      shortName: 'Morphe',
      tagline: 'Kumpulan patch Morphe untuk aplikasi Android.',
      description:
        'Satu repo untuk semua patch Morphe buatan binolus. Hapus paywall dan iklan, buka fitur premium, dan login Google lewat MicroG-RE pada aplikasi yang didukung.',
      category: 'Patch',
      platform: 'Android · Morphe',
      tags: ['Android', 'Morphe', 'Kotlin'],
      accent: 'yellow',
      featured: true,
      badge: 'Utama',
      repo: 'https://github.com/binolus/bino-morphe-patch',
      site: 'https://binolus.loc.cc/bino-morphe-patch/',
      download: 'https://github.com/binolus/bino-morphe-patch/releases/latest',
    },
    {
      key: 'librecan',
      name: 'LibreCAN',
      shortName: 'LibreCAN',
      tagline: 'Kontroler BLE Android open source untuk charger EV Huawei.',
      description:
        'Aplikasi native 1,30 MB untuk Huawei R4850G2, R4875G1, CAN-Control, dan HW Smart Charger (hwcdq). 100% BLE lokal tanpa telemetri cloud, tanpa pelacakan GPS, riwayat SQLite, dan lisensi GPL-3.0.',
      category: 'EV Charger',
      platform: 'Android 8.0+',
      tags: ['Android', 'BLE', 'EV Charger', 'GPL-3.0'],
      accent: 'blue',
      featured: true,
      badge: 'Baru',
      repo: 'https://github.com/binolus/LibreCAN',
      site: 'https://binolus.loc.cc/LibreCAN/',
      download: 'https://github.com/binolus/LibreCAN/releases/latest',
    },
    {
      key: 'catat-sehat',
      name: 'Catat Sehat',
      shortName: 'Catat Sehat',
      tagline: 'Pencatatan kesehatan pribadi, 100% offline.',
      description:
        'Pantau tekanan darah, gula darah, kolesterol, dan tujuh metrik kesehatan. Ada pengingat obat, ekspor PDF untuk dokter, dan backup terenkripsi.',
      category: 'Kesehatan',
      platform: 'Android',
      tags: ['Android', 'Flutter', 'Offline'],
      accent: 'green',
      featured: true,
      badge: 'Utama',
      repo: 'https://github.com/binolus/catat-sehat',
      site: 'https://binolus.loc.cc/catat-sehat/',
      download: 'https://github.com/binolus/catat-sehat/releases/latest',
    },
    {
      key: 'ev-speed',
      name: 'EV Speed',
      shortName: 'EV Speed',
      tagline: 'Speedometer GPS dan buku servis motor listrik.',
      description:
        'Catat rute, konsumsi Wh/km, biaya pengisian, dan jadwal servis komponen motor listrik. Bisa dipakai di HUD setang, lengkap dengan peta dan ekspor GPX.',
      category: 'Speedometer',
      platform: 'Android',
      tags: ['Android', 'Kotlin', 'Offline'],
      accent: 'blue',
      featured: true,
      badge: 'Utama',
      repo: 'https://github.com/binolus/ev-speed',
      site: 'https://binolus.loc.cc/ev-speed/',
      download: 'https://github.com/binolus/ev-speed/releases/latest',
    },
    {
      key: 'yahya-drive',
      name: 'Yahya Drive',
      shortName: 'Yahya Drive',
      tagline: 'Telegram jadi cloud drive portabel di Windows.',
      description:
        'Satu file EXE tanpa installer. Bisa dipasang sebagai drive di File Explorer, memakai akun Telegram sendiri, dan memperbarui diri dari GitHub Releases.',
      category: 'Cloud drive',
      platform: 'Windows',
      tags: ['Windows', 'Dart', 'Portable'],
      accent: 'red',
      featured: true,
      badge: 'Utama',
      repo: 'https://github.com/binolus/yahya-drive',
      site: 'https://binolus.loc.cc/yahya-drive/',
      download: 'https://github.com/binolus/yahya-drive/releases/latest',
    },
    {
      key: 'midea-ac-monitor',
      name: 'Midea AC Monitor',
      shortName: 'Midea AC',
      tagline: 'Monitor dan kendali AC Midea lewat LAN lokal.',
      description:
        'Satu biner Go statis untuk OpenWrt atau Linux. Pantau watt, suhu, dan biaya listrik AC, lalu atur AC langsung dari PWA tanpa cloud.',
      category: 'Listrik',
      platform: 'OpenWrt · Linux',
      tags: ['OpenWrt', 'Go', 'PWA', 'LAN lokal'],
      accent: 'blue',
      featured: false,
      repo: 'https://github.com/binolus/Midea-AC-monitor',
      site: 'https://binolus.loc.cc/Midea-AC-monitor/',
      download: 'https://github.com/binolus/Midea-AC-monitor/releases/latest',
    },
    {
      key: 'pockettube',
      name: 'PocketTube',
      shortName: 'PocketTube',
      tagline: 'Klien YouTube untuk layar sentuh Android.',
      description:
        'Fork SmartTube untuk ponsel: putar di latar belakang, Picture-in-Picture, SponsorBlock, DeArrow, unduh offline, dan masuk dengan kode tanpa berbagi kata sandi.',
      category: 'YouTube',
      platform: 'Android',
      tags: ['Android', 'Java', 'Media3'],
      accent: 'red',
      featured: false,
      repo: 'https://github.com/binolus/PocketTube',
      site: 'https://binolus.loc.cc/PocketTube/',
      download: 'https://github.com/binolus/PocketTube/releases/latest',
    },
  ] satisfies Project[],
}

export const featuredProjects = projects.items.filter((p) => p.featured)
export const secondaryProjects = projects.items.filter((p) => !p.featured)

export const showcase = {
  eyebrow: 'Tampilan Aplikasi',
  title: 'Lihat antarmuka sebelum mengunduh',
  tabs: [
    {
      key: 'librecan',
      title: 'LibreCAN',
      accent: 'blue' as AccentTone,
      description:
        'Monitor tegangan, arus, suhu, dan proteksi charger Huawei R4850G2/R4875G1 serta riwayat SQLite sepenuhnya lewat BLE lokal.',
      href: 'https://binolus.loc.cc/LibreCAN/',
      layout: 'phone' as const,
      images: [
        { src: '/shots/librecan-1.png', alt: 'Monitor dan proteksi LibreCAN', width: 920, height: 1680 },
        { src: '/shots/librecan-2.png', alt: 'Pemindaian dan koneksi BLE LibreCAN', width: 920, height: 1680 },
        { src: '/shots/librecan-3.png', alt: 'Riwayat pengisian SQLite LibreCAN', width: 920, height: 1680 },
      ],
    },
    {
      key: 'catat-sehat',
      title: 'Catat Sehat',
      accent: 'green' as AccentTone,
      description:
        'Dasbor kesehatan, tren tekanan darah, dan setup awal. Semua data tersimpan lokal di perangkat.',
      href: 'https://binolus.loc.cc/catat-sehat/',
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
      accent: 'blue' as AccentTone,
      description:
        'Cockpit speedometer, riwayat perjalanan, dan buku servis motor listrik dalam satu aplikasi.',
      href: 'https://binolus.loc.cc/ev-speed/',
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
      accent: 'red' as AccentTone,
      description:
        'Drive Telegram di File Explorer Windows. Kelola file, atur preset tampilan, dan pasang huruf drive dalam sekali klik.',
      href: 'https://binolus.loc.cc/yahya-drive/',
      layout: 'desktop' as const,
      images: [
        { src: '/shots/yahya-drive-1.webp', alt: 'Yahya Drive di Windows', width: 1400, height: 875 },
      ],
    },
  ],
}

export const steps = {
  eyebrow: 'Prinsip',
  title: 'Sederhana, privat, dan terbuka',
  items: [
    {
      code: '01',
      title: 'Data tetap di perangkatmu',
      description:
        'Catat Sehat, EV Speed, dan LibreCAN berjalan offline atau BLE lokal. Tidak ada server yang mengumpulkan data pribadimu.',
    },
    {
      code: '02',
      title: 'Tanpa akun dan tanpa iklan',
      description: 'Buka aplikasi dan langsung pakai. Tidak perlu mendaftar, tidak ada pelacak, dan tanpa langganan.',
    },
    {
      code: '03',
      title: 'Kode terbuka di GitHub',
      description: 'Setiap proyek bisa kamu baca, audit keamanannya, laporkan masalahnya, atau bantu kembangkan.',
    },
  ],
}

export type MetricItem = {
  value: number
  decimals?: number
  label: string
  suffix?: string
  note?: string
}

export const metrics: MetricItem[] = [
  {
    value: projects.items.length,
    label: 'Proyek open source aktif',
    note: `${featuredProjects.length} proyek utama · ${secondaryProjects.length} tambahan`,
  },
  {
    value: 1.3,
    decimals: 1,
    suffix: ' MB',
    label: 'Ukuran APK native LibreCAN',
    note: 'Rilis GitHub tanpa telemetri',
  },
  {
    value: 0,
    label: 'Akun yang dibutuhkan',
    note: 'Langsung pakai secara lokal',
  },
  {
    value: 0,
    label: 'Iklan di dalam aplikasi',
    note: 'Tanpa analitik pihak ketiga',
  },
]

export const faq = {
  eyebrow: 'FAQ',
  title: 'Pertanyaan yang sering muncul',
  items: [
    {
      q: 'Apakah semua proyek gratis?',
      a: 'Ya. Semua proyek gratis dan open source. Tidak ada langganan atau fitur berbayar.',
    },
    {
      q: 'Apakah aku harus membuat akun?',
      a: 'Tidak. Catat Sehat, EV Speed, LibreCAN, Bino Morphe Patch, Midea AC Monitor, dan PocketTube tidak meminta akun. Yahya Drive memakai akun Telegram milikmu sendiri.',
    },
    {
      q: 'Di mana data aku disimpan?',
      a: 'Di perangkatmu sendiri. Catat Sehat, EV Speed, dan LibreCAN menyimpan riwayat secara lokal (termasuk SQLite di perangkat). Midea AC Monitor berjalan di router di jaringan lokalmu.',
    },
    {
      q: 'Charger apa saja yang didukung LibreCAN?',
      a: 'LibreCAN mendukung charger EV Huawei R4850G2 dan R4875G1 melalui modul CAN-Control (CAN_/CEV_/ODM_) serta HW Smart Charger (HWCDQBLE_NIUB / hwcdq) lewat koneksi BLE lokal.',
    },
    {
      q: 'Apakah aplikasi Android tersedia di Play Store?',
      a: 'Belum. APK bisa diunduh langsung dari halaman GitHub Releases tiap proyek. Izinkan instalasi dari sumber tidak dikenal saat memasangnya.',
    },
    {
      q: 'Bisa dipakai di iPhone?',
      a: 'Belum. Saat ini aplikasi mobile dibuat untuk Android, Yahya Drive untuk Windows, dan Midea AC Monitor untuk OpenWrt atau Linux.',
    },
  ],
}

export const cta = {
  title: 'Punya ide atau menemukan masalah?',
  description: 'Buka repo di GitHub untuk melapor, memberi saran, atau memeriksa kode sumber. Semua proyek ada di satu tempat.',
  primary: { label: 'Buka GitHub', href: 'https://github.com/binolus' },
  secondary: { label: 'Lihat semua proyek', href: '#proyek' },
}

export const footer = {
  blurb: 'Proyek open source buatan binolus. Offline-first, tanpa iklan, dan data tetap di perangkatmu.',
  columns: [
    {
      title: 'Proyek Utama',
      links: [
        { label: 'Bino Morphe Patch', href: 'https://binolus.loc.cc/bino-morphe-patch/' },
        { label: 'LibreCAN', href: 'https://binolus.loc.cc/LibreCAN/' },
        { label: 'Catat Sehat', href: 'https://binolus.loc.cc/catat-sehat/' },
        { label: 'EV Speed', href: 'https://binolus.loc.cc/ev-speed/' },
        { label: 'Yahya Drive', href: 'https://binolus.loc.cc/yahya-drive/' },
      ],
    },
    {
      title: 'Lainnya',
      links: [
        { label: 'Midea AC Monitor', href: 'https://binolus.loc.cc/Midea-AC-monitor/' },
        { label: 'PocketTube', href: 'https://binolus.loc.cc/PocketTube/' },
        { label: 'GitHub binolus', href: 'https://github.com/binolus' },
        { label: 'Semua repo', href: 'https://github.com/binolus?tab=repositories' },
      ],
    },
    {
      title: 'Halaman',
      links: [
        { label: 'Proyek', href: '#proyek' },
        { label: 'Tampilan', href: '#unggulan' },
        { label: 'Prinsip', href: '#prinsip' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
  ],
  legal: `© ${new Date().getFullYear()} binolus`,
}
