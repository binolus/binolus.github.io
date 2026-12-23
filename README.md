# binolus.loc.cc

Landing page proyek open source binolus (Catat Sehat, EV Speed, EV Maps, Real-link, Midea AC Monitor, Yahya Drive, PocketTube, Bino Morphe Patch, MediaServiceCore, SharedModules).

Dibangun dengan Vite + React + Tailwind. Source ada di folder `app/`.

## Pengembangan lokal

```sh
cd app
bun install
bun run dev            # sekaligus mengambil info rilis terbaru ke public/releases.json
bun run typecheck
bun run test
bun run check:links    # cek semua link di src/content.ts masih hidup
bun run build
```

- `bun run fetch:releases` mengambil tag dan tanggal rilis terbaru dari GitHub Releases untuk proyek yang punya tombol Unduh.
- Arah desain dan alasan tiap pilihan ada di `DESIGN.md`.

## Deploy

- Domain: `binolus.loc.cc` (file `CNAME`).
- Workflow: `.github/workflows/deploy.yml`. Setiap push ke `main` yang mengubah `app/` atau workflow akan typecheck, test, cek link, build, lalu deploy ke GitHub Pages.
- Di Settings -> Pages -> Build and deployment, Source sudah diset ke **GitHub Actions**.
- Salin manual file hasil build tidak diperlukan lagi; cukup commit dan push ke `main` dari folder ini.
- Hanya folder `app/` yang berisi source; tidak ada file hasil build yang disimpan di repo.
- `public/og-image.jpg`, `robots.txt`, dan `sitemap.xml` ada di `app/public/`.
