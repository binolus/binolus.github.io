# binolus.loc.cc

Landing page proyek open source binolus: **Bino Morphe Patch**, **LibreCAN**, **Catat Sehat**, **EV Speed**, **Yahya Drive**, ditambah **Midea AC Monitor** dan **PocketTube**.

Dibangun dengan Vite + React + Tailwind v4 + Motion, mengadopsi sistem desain Raycast (`DESIGN.md`) dan referensi interaksi Open UI. Source ada di folder `app/`.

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
- Arah desain dan referensi interaksi ada di `DESIGN.md`.

## Deploy

- Domain: `binolus.loc.cc` (file `CNAME`).
- Workflow: `.github/workflows/deploy.yml`. Setiap push ke `main` yang mengubah `app/` atau workflow akan typecheck, test, cek link, build, lalu deploy ke GitHub Pages.
- Di Settings -> Pages -> Build and deployment, Source sudah diset ke **GitHub Actions**.
- Hanya folder `app/` yang berisi source; tidak ada file hasil build yang disimpan di repo.
- `public/og-image.jpg`, `robots.txt`, dan `sitemap.xml` ada di `app/public/`.
