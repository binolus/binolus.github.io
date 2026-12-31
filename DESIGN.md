# DESIGN.md

Arah desain `binolus.loc.cc`, mengadopsi sistem desain terang arsitektural **DJI** dari koleksi `awesome-design-md` dengan pola interaksi dari **Open UI**.

## Identitas

Direktori satu halaman untuk tujuh utilitas open source offline-first buatan binolus (Android, Windows, dan OpenWrt atau Linux). Nada halaman tenang, faktual, dan langsung menampilkan katalog proyek di atas lipatan.

- **Design Read (`antislop`)**: direktori utilitas open source untuk pengguna Android, Windows, dan OpenWrt, dalam bahasa visual terang arsitektural adaptasi DJI, dial `ENERGY 2 / RHYTHM 2 / MOTION 2`.

## Palet Warna (Adaptasi DJI Terang)

Seluruh pasangan teks dan latar memenuhi kontras minimum WCAG AA (4,5:1 untuk teks normal, 3:1 untuk teks besar).

- **Canvas**: `#ffffff` (latar utama halaman)
- **Surface**: `#f6f8f9` (kartu proyek, blok prinsip, bidang input, panel penutup)
- **Surface Alt**: `#eef2f6` (panggung tangkapan layar dan jalur tab bersegmen)
- **Surface Hover**: `#edf1f5` (keadaan hover kartu proyek)
- **Line / Line Strong**: `#e4e7ec` dan `#cfd5dd` (garis batas 1px)
- **Teks**: `#181a1c` (judul dan teks utama), `#525860` (isi deskripsi, kontras 7,1:1 di `#ffffff`), `#5f6670` (metadata sekunder, kontras 5,7:1 di `#ffffff`)
- **Aksi Utama**: biru rekayasa `#0060ef` (hover `#004ec4`, teks `#ffffff`, kontras 5,1:1)
- **Tautan Aktif**: `#0055d4` (kontras 6,3:1 di `#ffffff`)
- **Footer Gelap**: latar `#1c1e21`, garis `#32363c`, teks utama `#f4f5f7`, tautan `#c2c7cf`

## Tipografi

Menggunakan satu keluarga font variabel lokal (`app/public/fonts/google-sans-var.woff2`) tanpa permintaan ke server pihak ketiga. Angka versi dan tanggal rilis memakai `tabular-nums` tanpa font monospace tambahan.

- Tajuk utama (`h1`): `36px` sampai `52px`, weight `600`, line-height `1.06`, tracking `-0.03em`
- Wordmark navigasi: `18px`, weight `600`, tracking `-0.02em`
- Judul bagian (`h2`): `28px` sampai `38px`, weight `600`, line-height `1.15`, tracking `-0.025em`
- Isi dan judul kartu (`h3`, paragraf): `16px` (weight `600` untuk judul kartu, `400` untuk deskripsi)
- Kontrol dan metadata (navigasi, tombol, input, platform, tanggal rilis): `14px`

## Bentuk & Radius

- `rounded-full` (`9999px`): tombol aksi utama dan tombol outline (khas DJI)
- `rounded-lg` (`8px`): kartu proyek, input pencarian, jalur tab bersegmen, panggung tangkapan layar, blok prinsip
- `rounded-md` (`6px`): item aktif di dalam jalur tab bersegmen

## Alasan Keputusan Utama (`antislop` R-31)

- **Latar terang adaptasi DJI**: tiga dari empat tangkapan layar aplikasi (LibreCAN, Catat Sehat, Yahya Drive) memakai antarmuka terang beraksen biru sehingga menyatu di atas panggung terang; EV Speed yang gelap justru menjadi kontras yang jelas.
- **Footer arang gelap (`#1c1e21`)**: memberi kontras tegas yang menandai akhir halaman dan memisahkan tautan sekunder dari konten utama.
- **Satu keluarga font lokal**: menjaga pemuatan tetap cepat dan bebas pelacak pihak ketiga, sementara `tabular-nums` merapikan angka rilis.
- **Direktori langsung di atas lipatan**: menghapus duplikasi antara etalase hero dan grid proyek agar pengunjung bisa langsung mencari, menyaring, dan mengunduh.
- **Prinsip digabung dengan informasi FAQ**: seluruh fakta privasi, instalasi APK, status iPhone, dan kompatibilitas LibreCAN langsung terbaca tanpa klik akordeon.
- **Kartu tanpa chip kategori dan tanpa eyebrow kicker**: mengurangi kebisingan visual supaya nama proyek, platform, versi rilis, dan tombol Unduh langsung menonjol.
- **Gerakan terbatas (`MOTION 2`)**: animasi hanya dipakai untuk perpindahan indikator filter/tab, peralihan tangkapan layar, dan kemunculan ringan saat gulir; semuanya berhenti pada `prefers-reduced-motion`.

## Interaksi (Referensi Open UI)

- **Menu Ponsel** (`1487118317` Circle Menu Dropdown Morph): tombol menu membuka `<dialog>` native (`closedby="any"`) dengan kemunculan tautan berurutan singkat dan pengembalian fokus otomatis saat ditutup.
- **Pencarian dan Filter Platform** (`1130451690` Globetrotter Search, `1855533807` Airbnb Search Tab): kotak pencarian langsung (pintasan `/` dan tombol bersihkan) dipadukan dengan tab bersegmen berindikator spring.
- **Grid Proyek Terpadu** (`1471171147` Detail Tab Switch Morph): peralihan filter halus dan state kosong yang jelas dengan tombol reset.
- **Etalase dan Lightbox** (`1934107458` Zomato Image Preview Slider): panggung tangkapan layar bertinggi tetap (tanpa loncatan tata letak) yang membuka `<dialog>` native saat gambar diklik, lengkap dengan tombol Sebelumnya, Berikutnya, dan dukungan panah keyboard.

## Aturan Tetap

- Tanpa karakter em dash di teks apa pun. Gunakan titik, koma, titik dua, tanda kurung, atau titik tengah.
- Target sentuh minimal `44px` (`h-11`, `min-h-11`, `size-11`).
- Semua aset (font, tangkapan layar, favicon) di-host sendiri di `binolus.loc.cc`.
- Copy Bahasa Indonesia polos, kalimat aktif pendek, dan sentence case untuk judul, label, serta tombol.
