# DESIGN.md

Arah desain `binolus.loc.cc`, mengadopsi sistem desain **Raycast** dari koleksi `awesome-design-md` dengan pola interaksi dari **Open UI**.

## Identitas

Situs pribadi satu orang untuk kumpulan utilitas open source yang offline-first, tanpa akun, dan tanpa iklan. Nada halaman: tenang, presisi, langsung ke produk, seperti etalase launcher dan tool buatan sendiri.

## Palet Warna (Raycast Dark Ladder)

Satu mode gelap yang konsisten dari hero hingga footer. Kedalaman dibentuk oleh **surface ladder** + border hairline 1px, tanpa drop shadow berat.

- **Canvas**: `#07080a` (latar utama halaman)
- **Surface**: `#0d0d0d` (kartu utama, panel command-hub, panel showcase)
- **Surface Elevated**: `#101111` (tombol tersier, pill tab aktif, kartu sorotan)
- **Surface Card**: `#121212` (tile ikon aplikasi, keycap, baris aktif command-hub)
- **Hairline**: `#242728` (garis tepi 1px di semua kartu dan panel)
- **Hairline Soft / Strong**: `rgb(255 255 255 / 0.08)` · `rgb(255 255 255 / 0.16)`
- **Teks**: `#f4f4f6` (ink/judul), `#cdcdcd` (body), `#9c9c9d` (mute), `#6a6b6c` (ash)
- **Aksi Utama (Primary CTA)**: Putih solid `#ffffff` dengan teks hitam `#000000` (pressed: `#e8e8e8`). Putih adalah satu-satunya warna CTA utama.
- **Hero Stripe Accent**: Pita gradasi merah diagonal (`#ff5757` -> `#a1131a`) hanya muncul sekali di bagian atas hero.
- **Aksen Kategori** (hanya di tile ikon proyek & indikator status, bukan di tombol/chrome):
  - Yellow `#ffc533` · Blue `#57c1ff` · Green `#59d499` · Red `#ff6161`

## Tipografi

Menggunakan variable font sans yang di-host sendiri di `app/public/fonts/google-sans-var.woff2` (tanpa request ke server pihak ketiga), dengan `font-feature-settings: "calt", "kern", "liga", "ss03"`.

- Display Hero: `40px` -> `64px`, weight `600`, line-height `1.08`, tracking `-0.025em`
- Judul Bagian: `30px` -> `44px`, weight `500`, line-height `1.15`
- Judul Kartu: `18px` -> `20px`, weight `500`, line-height `1.35`
- Teks Isi: `14px` -> `16px`, weight `400`, line-height `1.6`
- Metadata / Keycap: `12px` -> `13px`, tabular-nums

## Bentuk & Radius

- `xs`: `4px` (keycap, badge kecil)
- `sm`: `6px` (baris command-hub, chip)
- `md`: `8px` (tombol standar, tile ikon aplikasi, kartu proyek tambahan)
- `lg`: `10px` (kartu proyek utama, panel FAQ)
- `xl`: `16px` (wadah command-hub hero, panel showcase screenshot)
- `full`: `9999px` (pill tab, titik status)

## Interaksi (Referensi Open UI)

- **Hero Command Hub** (`1010964595` Family Fluid Tab Switch · `1188853640` Perplexity Tab Switcher): Daftar 5 proyek utama interaktif dengan pintasan keyboard (`1`–`5` / panah), indikator baris aktif dengan spring physics, dan panel detail langsung yang berganti halus.
- **Showcase Tampilan** (`1188853640` Perplexity Tab Switcher · `3325970406` Ferrari Luce Multigraph Tabs): Segmented pill switcher dengan spring indicator, tinggi panel konsisten tanpa layout jump, dan dukungan keyboard penuh.
- **Akordeon FAQ & Sheet Mobile** (`3474951791` Skiper UI Accordion · `1317709420` Amie Menu Sheet): Ekspansi vertikal halus, rotasi ikon `+`, backdrop klik-luar untuk sheet mobile, serta pengembalian fokus ke tombol pembuka saat `Escape`.
- **Reduced Motion**: Semua animasi motion, spring, dan count-up menghormati `prefers-reduced-motion` (transisi instan tanpa overshoot).

## Aturan Tetap

- Tanpa karakter em dash di teks apa pun. Pakai titik, koma, titik dua, atau "·".
- Target sentuh minimal `44px` (`h-11`, `min-h-11`, `size-11`).
- Semua aset (font, screenshot, ikon) di-host sendiri di `binolus.loc.cc`.
- Copy bahasa Indonesia datar, jelas, dan faktual.
