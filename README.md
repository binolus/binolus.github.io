# binolus.loc.cc · Portal Aplikasi Open Source Offline-First

**binolus.loc.cc** adalah situs resmi dan direktori utilitas open source buatan [binolus](https://github.com/binolus) untuk **Android, Windows, dan OpenWrt atau Linux**. Seluruh aplikasi dirancang offline-first, gratis, tanpa akun wajib, tanpa iklan, dan tanpa telemetri cloud sehingga data pengguna tetap sepenuhnya di perangkat sendiri.

- **Situs resmi**: https://binolus.loc.cc/
- **Sitemap**: https://binolus.loc.cc/sitemap.xml
- **Semua repositori**: https://github.com/binolus?tab=repositories

![Pratinjau portal aplikasi open source offline-first binolus.loc.cc](app/public/og-image.jpg)

## Daftar proyek open source

### Proyek utama

| Proyek | Platform dan teknologi | Fungsi utama | Unduh dan situs |
| :--- | :--- | :--- | :--- |
| **Bino Morphe Patch** | Android · Morphe · Kotlin | Kumpulan patch Morphe buatan binolus untuk menghapus paywall dan iklan serta dukungan login MicroG-RE. | [Website](https://binolus.loc.cc/bino-morphe-patch/) · [GitHub Releases](https://github.com/binolus/bino-morphe-patch/releases/latest) · [Kode](https://github.com/binolus/bino-morphe-patch) |
| **LibreCAN** | Android 8.0+ · BLE · GPL-3.0 | Kontroler BLE lokal 1,30 MB untuk charger EV Huawei R4850G2/R4875G1, CAN-Control, dan HW Smart Charger (hwcdq) dengan riwayat SQLite. | [Website](https://binolus.loc.cc/LibreCAN/) · [GitHub Releases](https://github.com/binolus/LibreCAN/releases/latest) · [Kode](https://github.com/binolus/LibreCAN) |
| **Catat Sehat** | Android · Kotlin · Jetpack Compose · Offline | Pencatatan kesehatan pribadi 100% offline: tekanan darah, gula darah, kolesterol, pengingat obat, ekspor PDF dokter, dan backup terenkripsi. | [Website](https://binolus.loc.cc/catat-sehat/) · [GitHub Releases](https://github.com/binolus/catat-sehat/releases/latest) · [Kode](https://github.com/binolus/catat-sehat) |
| **EV Speed** | Android · Kotlin · Offline | Speedometer GPS HUD dan buku servis motor listrik: konsumsi Wh/km, biaya pengisian, jadwal servis, peta, dan ekspor GPX. | [Website](https://binolus.loc.cc/ev-speed/) · [GitHub Releases](https://github.com/binolus/ev-speed/releases/latest) · [Kode](https://github.com/binolus/ev-speed) |
| **Yahya Drive** | Windows · Dart · Portabel | Satu berkas EXE portabel untuk menjadikan akun Telegram pribadi sebagai drive huruf di File Explorer Windows. | [Website](https://binolus.loc.cc/yahya-drive/) · [GitHub Releases](https://github.com/binolus/yahya-drive/releases/latest) · [Kode](https://github.com/binolus/yahya-drive) |

### Proyek tambahan

| Proyek | Platform dan teknologi | Fungsi utama | Unduh dan situs |
| :--- | :--- | :--- | :--- |
| **Midea AC Monitor** | OpenWrt · Linux · Go · PWA | Biner Go statis untuk memantau konsumsi watt, suhu, biaya listrik, dan kendali AC Midea lewat LAN lokal tanpa cloud. | [Website](https://binolus.loc.cc/Midea-AC-monitor/) · [GitHub Releases](https://github.com/binolus/Midea-AC-monitor/releases/latest) · [Kode](https://github.com/binolus/Midea-AC-monitor) |
| **PocketTube** | Android · Java · Media3 | Klien YouTube layar sentuh Android berbasis SmartTube dengan putar latar belakang, PiP, SponsorBlock, DeArrow, dan unduh offline. | [Website](https://binolus.loc.cc/PocketTube/) · [GitHub Releases](https://github.com/binolus/PocketTube/releases/latest) · [Kode](https://github.com/binolus/PocketTube) |

## Prinsip dan arsitektur situs

- **Stack**: Vite 8 + React 19 + TypeScript + Tailwind CSS v4 + Motion (`app/`).
- **Sistem desain dan interaksi**: adaptasi tema terang arsitektural DJI (`DESIGN.md`) dengan referensi interaksi Open UI (`1487118317`, `1471171147`, `1130451690`, `1855533807`, `1934107458`), menu ponsel dan lightbox berbasis `<dialog>` native, serta font variabel lokal (`app/public/fonts/google-sans-var.woff2`) tanpa permintaan pihak ketiga.
- **Struktur halaman**: 5 bagian tanpa duplikasi (navigasi atas, direktori proyek langsung dengan pencarian dan filter platform, etalase tampilan dengan lightbox, prinsip dan panduan pemasangan yang digabung, serta penutup dan footer arang gelap).
- **SEO dan metadata**: meta tag teroptimasi, Open Graph, Twitter Card, structured data JSON-LD (`WebSite`, `Person`, `CollectionPage`, `ItemList`), `robots.txt`, dan `sitemap.xml`.

## Pengembangan lokal

```sh
cd app
bun install
bun run dev            # mengambil info rilis terbaru ke public/releases.json lalu menjalankan Vite
bun run typecheck
bun run test
bun run check:links    # verifikasi seluruh tautan di src/content.ts mengembalikan HTTP 2xx/3xx
bun run build
```

- `bun run fetch:releases` menyinkronkan tag dan tanggal rilis terbaru dari GitHub Releases ke `app/public/releases.json`.
- Arah desain lengkap dan referensi Open UI terdokumentasi di `DESIGN.md`.

## Deploy GitHub Pages

- **Domain kustom**: `binolus.loc.cc` (dikonfigurasi melalui file `CNAME` dan DNS Cloudflare).
- **Build source**: GitHub Actions (`.github/workflows/deploy.yml`). Setiap push ke `main` yang mengubah `app/` atau workflow akan otomatis menjalankan `typecheck`, `test`, `check:links`, `build`, lalu memublikasikan `app/dist/client/` ke https://binolus.loc.cc/.
- Aset SEO statis (`og-image.jpg`, `robots.txt`, `sitemap.xml`, `favicon.svg`) berada di `app/public/`.
