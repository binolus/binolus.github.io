# DESIGN.md

Arah desain untuk binolus.loc.cc. File ini adalah sumber "rasa" halaman;
`antislop` dipakai sebagai filter di atasnya, bukan pengganti arah.

## Identitas

Situs pribadi satu orang untuk kumpulan aplikasi kecil yang offline-first.
Pembacanya orang Indonesia yang mencari aplikasi yang tidak minta akun dan
tidak pasang iklan. Nada halaman: tenang, terus terang, seperti catatan
pemilik, bukan iklan.

Dial: **ENERGY 1 / RHYTHM 2 / MOTION 2**.

- ENERGY 1: halaman diam, tidak berteriak. Satu fokus per layar, banyak ruang
  kosong yang memisahkan bagian.
- RHYTHM 2: urutan bagian berbeda-beda komposisinya: hero rata kiri, grid
  proyek, tab screenshot, daftar prinsip, angka ringkas, FAQ, ajakan.
- MOTION 2: gerak hanya untuk memberi urutan baca: hero muncul bertahap,
  bagian lain naik halus saat masuk layar, tab bergeser. Semua berhenti di
  `prefers-reduced-motion`.

## Warna

- Latar: hitam hangat `#0b0908` dengan permukaan bertingkat (`surface`,
  `surface-2`, `raised`). Bukan hitam murni, supaya terasa hangat seperti
  kertas tua, bukan tema "tech" biru-hitam.
- Aksen: ember `#ff7a45` dan amber `#ffb547`. Satu aksen utama; amber hanya
  untuk kata yang disorot di judul dan titik kecil.
- Teks: `#f3ede8` (utama), `#a89e97` (sekunder), `#8c827b` (catatan). Ketiganya
  lulus WCAG AA di semua permukaan yang dipakai.
- Warna per proyek (`hue` di `content.ts`) hanya muncul di ikon proyek, supaya
  sepuluh proyek gampang dibedakan. Bukan bagian palet halaman.

## Tipografi

Google Sans, satu keluarga huruf, variable font, di-host sendiri di
`app/public/fonts/google-sans-var.woff2`. Alasan: sebagian besar proyek adalah
aplikasi Android, jadi bentuk huruf Google Sans langsung terasa "sekampung"
dengan produknya, dan tetap bersih di ukuran judul 70px. Tidak ada font
pihak ketiga yang dimuat saat halaman dibuka, sesuai janji "privat".

Skala: 14/15px teks isi, 16-19px teks penting, 30-44px judul bagian,
42-70px judul hero. Huruf tebal hanya untuk judul dan angka.

## Bentuk dan kedalaman

- Semua sudut membulat memakai squircle (`corner-shape: squircle`), dari
  tombol sampai kartu. Alasan: satu bahasa bentuk yang khas di seluruh halaman.
- Radius adalah token di `src/styles.css`: `chip` 10, `control` 14,
  `control-lg` 16, `card-sm` 18, `window` 20, `card` 24. Jangan pakai nilai
  lepas di komponen.
- Kedalaman memakai kelas `depth`: garis tepi dalam 1px plus sorotan 2px di
  atas, bukan border biasa. Alasan: permukaan terasa terkena cahaya dari atas.
- Bayangan besar (`shadow-glow`) hanya dipakai di dua bingkai: mock di hero
  dan panel screenshot. Tempat lain datar.
- Cahaya ember samar hanya ada di atas hero dan teks bergradasi di satu kata
  judul. Tidak ada grid, noise, atau orb di bagian lain.

## Ikon

Ikon proyek dipilih sesuai isi (jantung untuk Catat Sehat, speedometer untuk
EV Speed, peta untuk EV Maps, salju untuk Midea, disk untuk Yahya Drive).
Tidak ada ikon sparkle/magic. Panah hanya di satu CTA utama ("Jelajahi proyek").

## Aturan tetap untuk perubahan berikutnya

- Tanpa karakter em dash di teks apa pun. Pakai titik, koma, titik dua, atau
  "·".
- Semua target sentuh minimal 44px (`h-11`, `min-h-11`, `size-11`).
- Tombol "Unduh" memakai gaya utama (latar terang) karena itu aksi paling
  penting di kartu proyek. Website dan Kode memakai gaya sekunder/ghost.
- Setiap angka yang tampil harus punya sumber; sumber ditulis di dekat angka.
- Copy ditulis dalam bahasa Indonesia yang datar dan spesifik. Tanpa kata
  seperti "canggih", "revolusioner", "mulus".
- Font, skrip, dan gambar hanya dari domain sendiri (`binolus.loc.cc`).
