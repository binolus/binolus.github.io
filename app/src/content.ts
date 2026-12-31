// Semua teks, filter, dan daftar proyek terpusat di sini agar mudah dirawat.

export type PlatformGroup = 'android' | 'windows' | 'router'
export type FilterKey = 'semua' | PlatformGroup

export const brand = {
  name: 'binolus',
  domain: 'binolus.loc.cc',
  github: 'https://github.com/binolus',
}

export const nav = {
  links: [
    { label: 'Proyek', href: '#proyek' },
    { label: 'Tampilan', href: '#tampilan' },
    { label: 'Prinsip', href: '#prinsip' },
  ],
  github: { label: 'GitHub', href: 'https://github.com/binolus' },
}

export type Project = {
  key: string
  name: string
  platform: string
  platformGroup: PlatformGroup
  description: string
  featured: boolean
  repo: string
  site: string
  download: string
}

export const directory = {
  title: 'Aplikasi kecil yang berjalan lokal di perangkatmu',
  description:
    'Tujuh utilitas open source buatan binolus untuk Android, Windows, dan OpenWrt tanpa akun wajib dan tanpa iklan.',
  filters: [
    { key: 'semua', label: 'Semua' },
    { key: 'android', label: 'Android' },
    { key: 'windows', label: 'Windows' },
    { key: 'router', label: 'OpenWrt atau Linux' },
  ] satisfies { key: FilterKey; label: string }[],
  items: [
    {
      key: 'bino-morphe-patch',
      name: 'Bino Morphe Patch',
      platform: 'Android · Morphe',
      platformGroup: 'android',
      description:
        'Kumpulan patch Morphe untuk menghapus paywall dan iklan serta dukungan login Google lewat MicroG-RE pada aplikasi yang didukung.',
      featured: true,
      repo: 'https://github.com/binolus/bino-morphe-patch',
      site: 'https://binolus.loc.cc/bino-morphe-patch/',
      download: 'https://github.com/binolus/bino-morphe-patch/releases/latest',
    },
    {
      key: 'librecan',
      name: 'LibreCAN',
      platform: 'Android 8.0+ · BLE',
      platformGroup: 'android',
      description:
        'Kontroler BLE lokal 1,30 MB untuk charger EV Huawei R4850G2, R4875G1, CAN-Control, dan HW Smart Charger (hwcdq) dengan riwayat SQLite.',
      featured: true,
      repo: 'https://github.com/binolus/LibreCAN',
      site: 'https://binolus.loc.cc/LibreCAN/',
      download: 'https://github.com/binolus/LibreCAN/releases/latest',
    },
    {
      key: 'catat-sehat',
      name: 'Catat Sehat',
      platform: 'Android · Kotlin · Jetpack Compose',
      platformGroup: 'android',
      description:
        'Pencatatan kesehatan pribadi offline untuk tekanan darah, gula darah, kolesterol, pengingat obat, ekspor PDF dokter, dan cadangan terenkripsi.',
      featured: true,
      repo: 'https://github.com/binolus/catat-sehat',
      site: 'https://binolus.loc.cc/catat-sehat/',
      download: 'https://github.com/binolus/catat-sehat/releases/latest',
    },
    {
      key: 'ev-speed',
      name: 'EV Speed',
      platform: 'Android · Kotlin',
      platformGroup: 'android',
      description:
        'Speedometer GPS HUD dan buku servis motor listrik untuk mencatat rute, konsumsi Wh/km, biaya pengisian, jadwal servis, dan ekspor GPX.',
      featured: true,
      repo: 'https://github.com/binolus/ev-speed',
      site: 'https://binolus.loc.cc/ev-speed/',
      download: 'https://github.com/binolus/ev-speed/releases/latest',
    },
    {
      key: 'yahya-drive',
      name: 'Yahya Drive',
      platform: 'Windows · Portabel',
      platformGroup: 'windows',
      description:
        'Satu berkas EXE tanpa installer untuk menjadikan akun Telegram pribadimu sebagai drive huruf di File Explorer Windows.',
      featured: true,
      repo: 'https://github.com/binolus/yahya-drive',
      site: 'https://binolus.loc.cc/yahya-drive/',
      download: 'https://github.com/binolus/yahya-drive/releases/latest',
    },
    {
      key: 'midea-ac-monitor',
      name: 'Midea AC Monitor',
      platform: 'OpenWrt atau Linux · Go',
      platformGroup: 'router',
      description:
        'Biner Go statis untuk memantau daya listrik, suhu, dan kendali AC Midea lewat jaringan LAN lokal dan PWA tanpa cloud.',
      featured: false,
      repo: 'https://github.com/binolus/Midea-AC-monitor',
      site: 'https://binolus.loc.cc/Midea-AC-monitor/',
      download: 'https://github.com/binolus/Midea-AC-monitor/releases/latest',
    },
    {
      key: 'pockettube',
      name: 'PocketTube',
      platform: 'Android · Java',
      platformGroup: 'android',
      description:
        'Klien YouTube layar sentuh berbasis SmartTube dengan putar latar belakang, Picture-in-Picture, SponsorBlock, DeArrow, dan unduh offline.',
      featured: false,
      repo: 'https://github.com/binolus/PocketTube',
      site: 'https://binolus.loc.cc/PocketTube/',
      download: 'https://github.com/binolus/PocketTube/releases/latest',
    },
  ] satisfies Project[],
}

export const showcase = {
  title: 'Tampilan asli tiap aplikasi',
  description: 'Periksa antarmuka langsung sebelum mengunduh. Klik gambar mana saja untuk memperbesar.',
  tabs: [
    {
      key: 'librecan',
      title: 'LibreCAN',
      description:
        'Monitor tegangan, arus, suhu, dan proteksi charger Huawei R4850G2/R4875G1 serta riwayat SQLite lewat BLE lokal.',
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
      description: 'Ringkasan kesehatan, tren tekanan darah, dan pengaturan profil awal. Semua data tersimpan lokal di ponsel.',
      href: 'https://binolus.loc.cc/catat-sehat/',
      layout: 'phone' as const,
      images: [
        { src: '/shots/catat-sehat-1.webp', alt: 'Beranda Catat Sehat', width: 720, height: 1348 },
        { src: '/shots/catat-sehat-2.webp', alt: 'Tekanan darah Catat Sehat', width: 720, height: 1348 },
        { src: '/shots/catat-sehat-3.webp', alt: 'Pengaturan profil awal Catat Sehat', width: 720, height: 1348 },
      ],
    },
    {
      key: 'ev-speed',
      title: 'EV Speed',
      description: 'Cockpit speedometer HUD gelap, riwayat perjalanan, dan buku servis motor listrik dalam satu aplikasi.',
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
      description: 'Drive Telegram di File Explorer Windows. Kelola berkas dan pasang huruf drive dalam sekali klik.',
      href: 'https://binolus.loc.cc/yahya-drive/',
      layout: 'desktop' as const,
      images: [
        { src: '/shots/yahya-drive-1.webp', alt: 'Tampilan Yahya Drive di Windows', width: 1400, height: 875 },
      ],
    },
  ],
}

export const principles = {
  title: 'Prinsip dan panduan pemasangan',
  description: 'Hal utama tentang privasi data, instalasi APK, dan dukungan perangkat.',
  items: [
    {
      title: 'Data tersimpan lokal di perangkat',
      description:
        'Catat Sehat, EV Speed, dan LibreCAN menyimpan riwayat langsung di perangkat (termasuk basis data SQLite). Midea AC Monitor berjalan di router pada jaringan LAN rumah tanpa server cloud.',
    },
    {
      title: 'Gratis, tanpa akun, dan tanpa iklan',
      description:
        'Semua proyek gratis dan open source tanpa langganan atau pelacak analitik. Hanya Yahya Drive yang memakai akun Telegram milikmu sendiri untuk menyimpan berkas.',
    },
    {
      title: 'Cara pasang APK dan status iPhone',
      description:
        'Aplikasi Android belum tersedia di Play Store. Unduh APK dari GitHub Releases lalu izinkan instalasi dari sumber tidak dikenal. Versi iPhone belum tersedia; Yahya Drive dibuat untuk Windows dan Midea AC Monitor untuk OpenWrt atau Linux.',
    },
    {
      title: 'Charger EV yang didukung LibreCAN',
      description:
        'LibreCAN mendukung charger EV Huawei R4850G2 dan R4875G1 lewat modul CAN-Control (awalan CAN_, CEV_, atau ODM_) serta HW Smart Charger (HWCDQBLE_NIUB atau hwcdq) melalui koneksi BLE lokal.',
    },
  ],
}

export const cta = {
  title: 'Periksa kode atau laporkan masalah di GitHub',
  description: 'Semua repositori terbuka untuk diaudit, diberi masukan, atau dikembangkan bersama.',
  primary: { label: 'Buka GitHub binolus', href: 'https://github.com/binolus' },
}

export const footer = {
  blurb: 'Direktori utilitas open source offline-first buatan binolus untuk Android, Windows, dan OpenWrt.',
  columns: [
    {
      title: 'Proyek utama',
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
      title: 'Bagian halaman',
      links: [
        { label: 'Daftar proyek', href: '#proyek' },
        { label: 'Tampilan aplikasi', href: '#tampilan' },
        { label: 'Prinsip dan panduan', href: '#prinsip' },
      ],
    },
  ],
  legal: `© ${new Date().getFullYear()} binolus`,
}
