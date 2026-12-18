# binolus.loc.cc

Landing page proyek open source binolus (Catat Sehat, EV Speed, EV Maps, Midea AC Monitor, Yahya Drive, PocketTube, MediaServiceCore, SharedModules).

Dibangun dengan Vite + React + Tailwind. Source ada di repo ini; setiap push ke `main` otomatis di-build dan di-deploy ke GitHub Pages lewat `.github/workflows/deploy.yml`.

## Pengembangan lokal

```sh
bun install
bun run dev
bun run typecheck
bun run test
bun run build
```

## Deploy

- Domain: `binolus.loc.cc` (file `CNAME`).
- Workflow: `.github/workflows/deploy.yml` (build + upload artifact Pages + deploy).
- Syarat sekali saja: di Settings -> Pages -> Build and deployment, Source harus diset ke **GitHub Actions**.
- Salin manual file hasil build tidak diperlukan lagi; cukup push ke `main`.
