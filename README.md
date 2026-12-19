# binolus.loc.cc

Landing page proyek open source binolus (Catat Sehat, EV Speed, EV Maps, Midea AC Monitor, Yahya Drive, PocketTube, MediaServiceCore, SharedModules).

Dibangun dengan Vite + React + Tailwind. Source ada di folder `app/`.

## Pengembangan lokal

```sh
cd app
bun install
bun run dev
bun run typecheck
bun run test
bun run build
```

## Deploy

- Domain: `binolus.loc.cc` (file `CNAME`).
- Workflow: `.github/workflows/deploy.yml`. Setiap push ke `main` yang mengubah `app/` atau workflow akan build lalu deploy ke GitHub Pages.
- Di Settings -> Pages -> Build and deployment, Source sudah diset ke **GitHub Actions**.
- Salin manual file hasil build tidak diperlukan lagi; cukup commit dan push ke `main` dari folder ini.
- Hanya folder `app/` yang berisi source; tidak ada file hasil build yang disimpan di repo.
