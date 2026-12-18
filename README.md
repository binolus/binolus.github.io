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
- Syarat sekali saja: di Settings -> Pages -> Build and deployment, Source harus diset ke **GitHub Actions**.
- Salin manual file hasil build tidak diperlukan lagi; cukup push ke `main`.
- File hasil build di root (`index.html`, `assets/`, `shots/`, `favicon.svg`, `.nojekyll`) hanya fallback selama Pages masih memakai source branch. Setelah Source diganti ke GitHub Actions, file itu boleh dihapus.
