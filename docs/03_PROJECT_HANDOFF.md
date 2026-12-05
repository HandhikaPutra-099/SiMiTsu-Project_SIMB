# SiMiTsu — Project Handoff / Continuity Notes

> Dokumen ini adalah memori project yang sengaja disimpan di workspace. Perbarui setelah setiap fase Antigravity dan sebelum berhenti/ganti sesi. Jangan pernah masukkan password, token, atau isi `.env`.

## 1. Identitas project

- Nama: **SiMiTsu** — Sistem Mitigasi Tsunami Indonesia.
- Tujuan: platform edukasi tsunami, simulasi, peta, arsip historis, mitigasi, dan informasi gempa BMKG.
- Target pengguna: masyarakat umum, pelajar/mahasiswa, dan pengguna yang membutuhkan penjelasan sederhana.
- Batasan penting: SiMiTsu adalah media edukasi dan penyajian informasi, bukan pengganti peringatan dini BMKG atau instruksi evakuasi resmi.
- Referensi desain: https://levisweb.net/ — ambil prinsip editorial, tipografi, komposisi, penomoran section, whitespace, dan konten ringkas. Jangan menyalin brand, teks, aset, atau layout persis.

## 2. Baseline teknis yang diketahui

Berdasarkan project ZIP yang diperiksa dan status yang disampaikan pemilik project:

- Node.js: `v24.14.1`.
- Frontend: React 19 + Vite 8 + JavaScript/JSX.
- Styling: Tailwind CSS v4.
- Routing: React Router.
- Icon: Lucide React.
- Backend: Node.js + Express.
- Database: PostgreSQL 18 (psql 18.3) + Prisma ORM 7.
- Folder utama lokal yang digunakan: `C:\Users\LENOVO\Downloads\SiMiTsu-Project-SIMB-main-1`.
- Development frontend: `http://localhost:5173`.
- Development API: `http://localhost:3001`.
- Startup development: `npm run dev:full`.

### Struktur penting

- `src/App.jsx` — route utama.
- `src/components/layout/Navbar.jsx` — navigasi utama.
- `src/sections/HeroSection.jsx` — hero.
- `src/sections/CausesSection.jsx` — penyebab tsunami.
- `src/sections/SimulatorSection.jsx` — simulator edukasi.
- `src/sections/MitigationSection.jsx` — mitigasi.
- `src/pages/EarthquakePage.jsx` — informasi gempa BMKG.
- `src/pages/MapPage.jsx` — peta.
- `src/pages/HistoryPage.jsx` — arsip historis.
- `server/index.ts` — Express API.
- `server/earthquakeService.ts` — pengambilan/sinkronisasi data BMKG.
- `server/db.ts` — koneksi Prisma.
- `prisma/schema.prisma` — model PostgreSQL.
- `prisma/seed.ts` — seed arsip tsunami.
- `AGENTS.md` — aturan project Antigravity, wajib dibaca sebelum mengedit.

## 3. Status database dan environment

Status terakhir yang dilaporkan pemilik project:

- PostgreSQL 18 berhasil terhubung melalui pgAdmin.
- Database `simitsu_db` sudah dibuat.
- Password akun `postgres` sudah di-reset dan pgAdmin berhasil login.
- `.env` sudah diisi dengan koneksi lokal `DATABASE_URL`.
- `.env` harus tetap lokal dan tidak boleh masuk GitHub.
- `.env.example` adalah template dan tidak boleh berisi password asli.
- `npm install` berhasil.
- `npm run db:generate` berhasil.
- Migrasi Prisma berhasil.
- `npm run db:seed` berhasil.
- Query `SELECT COUNT(*) FROM "TsunamiEvent";` mengembalikan 20.
- Aplikasi berhasil dijalankan dengan `npm run dev:full`.
- Pengembangan data BMKG sudah memiliki halaman `/gempa`, dan pengguna melaporkan halaman berhasil tampil/berfungsi.

**Penting:** jika akan mengubah skema, periksa dulu `prisma/schema.prisma` dan folder migration yang benar-benar ada di workspace. Jangan berasumsi nama model/kolom dari dokumen ini masih sama persis. Jangan jalankan `prisma migrate reset`, jangan menghapus database, dan jangan seed ulang tanpa memeriksa perilaku idempotensi seed.

## 4. Route dan fitur yang wajib dijaga

- `/` — Beranda dan section edukasi.
- `/gempa` — informasi gempa BMKG.
- `/peta` — peta Leaflet.
- `/riwayat` — arsip tsunami historis.
- Anchor homepage: Penyebab, Simulasi, Mitigasi.

Pertahankan:

- Navigasi desktop/mobile dan anchor antar-route.
- Simulator: input, controls, state, calculation, timeline/phase, output, visualisasi.
- Peta: Leaflet, layers, filters, markers, popups, dan cleanup lifecycle.
- Riwayat: data dari backend/Prisma, search, filters, sorting, dan event detail.
- Gempa: BMKG latest, M5+, felt data sesuai endpoint dan schema aktual, refresh/cache, timestamp, attribution, error/loading states.
- Express endpoints: `/api/health`, `/api/tsunami-events`, `/api/earthquakes`.
- Prisma schema, migration, seed, data existing, dan database connection.

Jangan mengganti real data dengan mock data. Jangan tampilkan data cached/lama seolah live. Jangan memberi klaim bahwa SiMiTsu adalah peringatan resmi.

## 5. Tujuan redesign

Masalah UX yang dilaporkan pemilik project:

- Halaman saat ini terasa monoton.
- Banyak bagian terlihat seperti komponen/card yang berulang.
- Banyak kalimat/paragraf membuat konten terasa padat dan seperti artikel panjang.
- Pemilik project menyukai website referensi LevisWeb dan ingin mengambil arahan desainnya, tetapi semua fungsi SiMiTsu wajib tetap utuh.

Arah desain:

- Editorial Disaster Intelligence Platform.
- Headline besar dan jelas; intro pendek.
- Section bernomor dan mempunyai hierarchy kuat.
- Variasi layout, visual data, peta, diagram, split panels, dan lists.
- Ringkas di permukaan; detail teknis tersedia saat pengguna memilih untuk membukanya.
- Hindari AI-slop: gradient/glow seragam, semua konten dalam card sama, ikon berlebihan, copy generik, animasi berlebihan.
- Pertahankan karakter dark-ocean SiMiTsu dan tingkatkan ritme visual.
- Bahasa Indonesia untuk antarmuka.

Dokumen detail: `docs/01_MASTER_REDESIGN_BRIEF.md`.

## 6. Command yang sering dipakai

```bash
# Jalankan frontend + backend
npm run dev:full

# Frontend saja
npm run dev

# Backend saja
npm run dev:server

# Build frontend
npm run build

# Lint
npm run lint

# Generate Prisma Client
npm run db:generate

# Buat migration (cek schema dan status dulu)
npm run db:migrate -- --name descriptive_change

# Jalankan Prisma Studio
npm run db:studio
```

Jangan menampilkan `.env` saat meminta output/log. Jangan commit `.env`.

## 7. Status pekerjaan redesign

Isi dan perbarui tabel ini setiap kali ada fase baru.

| Fase | Status | Catatan |
|---|---|---|
| Audit awal UX/UI dan fungsi | Selesai | Prompt 0 selesai, rencana audit disetujui pengguna |
| Design system + Navbar + Hero | Selesai | Fase 1 selesai: index.css, Navbar.jsx, HeroSection.jsx |
| Section edukasi homepage | Selesai | Fase 2 selesai: CausesSection (Wave Physics), SimulatorSection, MitigationSection |
| Halaman Gempa, Peta, Riwayat | Selesai | Fase 3 selesai: EarthquakePage.jsx, MapPage.jsx, HistoryPage.jsx |
| Audit UX writing | Selesai | Prompt 4 selesai: pemangkasan repetisi teks, terminologi energi gelombang, build/lint bersih |
| QA regresi | Selesai | Prompt 5 selesai: audit menyeluruh, laporan di docs/04_FINAL_QA_REPORT.md |
| Motion System (Fase 6A) | Selesai | Fondasi GSAP, Lenis, Motion for React, Hero koreografi, & SectionHeading selesai |
| Motion System (Fase 6B.1) | Selesai | Hero & Editorial Composition (The Oceanic Awakening) selesai & terverifikasi |
| Motion System (Fase 6B.2) | Selesai | Karusel 3D Mitigasi, Global Card Hover & Favicon SiMiTsu selesai & terverifikasi |
| Adaptasi Vercel Serverless | Selesai | API Functions `/api/*`, `DATABASE_URL_POOLED`, `vercel.json` SPA/API routing |
| Pipeline Migrasi Produksi | Selesai | `scripts/vercel-build.mjs` menjalankan `prisma migrate deploy` hanya saat `VERCEL_ENV=production` |
| One-Time Production Seed | Selesai | `RUN_PRODUCTION_SEED=true` + `VERCEL_ENV=production` memicu `npm run db:seed` setelah migrasi |
| Motion System (Fase 6B.3–5)| Belum dimulai | Showcase Geologis Horizontal, Sticky Wave Physics, Simulator Console |

## 8. Session Log

### Sesi Persiapan One-Time Production Seed Vercel (`simitsu`)
- Tanggal: 2026-12-05
- Akun/sesi: Antigravity
- Tujuan: Menyiapkan mekanisme seed satu kali (*one-time production seed*) untuk mengisi 20 data tsunami historis ke Prisma Postgres produksi melalui pipeline build Vercel tanpa menyentuh konfigurasi PostgreSQL lokal maupun Preview deployments.
- File dibuat/diubah/dihapus:
  - Diubah: `scripts/vercel-build.mjs` — menambahkan eksekusi `npm run db:seed` (`tsx prisma/seed.ts`) **hanya** setelah `prisma migrate deploy` berhasil dan **hanya** jika kedua kondisi terpenuhi: `VERCEL_ENV === "production"` DAN `RUN_PRODUCTION_SEED === "true"`, serta memperluas guard non-localhost ke `DATABASE_URL_POOLED` (yang dipakai runtime `server/db.ts`).
  - Diperbarui: `docs/03_PROJECT_HANDOFF.md`.
- Verifikasi & Guard:
  - Build lokal (`npm run build` dan `node scripts/vercel-build.mjs` dengan `VERCEL_ENV` kosong + `RUN_PRODUCTION_SEED=true`): keduanya **melewati** migrasi dan seeding produksi.
  - Preview build (`VERCEL_ENV=preview` + `RUN_PRODUCTION_SEED=true`): **melewati** migrasi dan seeding produksi.
  - Guard produksi (`VERCEL_ENV=production` dengan `DATABASE_URL` atau `DATABASE_URL_POOLED` localhost/`127.0.0.1`): ditolak aman dengan exit code `1` sebelum menyentuh database.
  - Idempotensi seed: `prisma/seed.ts` terverifikasi memakai `prisma.tsunamiEvent.upsert` pada 20 ID unik (`0..19`) dari `src/data/tsunamiEvents.js`.
  - `npx eslint scripts/vercel-build.mjs`: 0 error, 0 warning (`npm run lint` global masih mencatat 3 error pra-ekses di `Waves.jsx`, `MapPage.jsx`, dan `vite.config.js`).
- Next Safe Task: Commit & push perubahan (`scripts/vercel-build.mjs`, `docs/03_PROJECT_HANDOFF.md`), set sementara `RUN_PRODUCTION_SEED=true` hanya pada **Production** Environment di Vercel, lakukan 1 kali Production deploy, verifikasi `GET https://simitsu.vercel.app/api/tsunami-events` mengembalikan 20 peristiwa, lalu hapus/matikan kembali `RUN_PRODUCTION_SEED`.

### Sesi Setup Pipeline Migrasi Database Produksi Vercel (`simitsu`)
- Tanggal: 2026-12-05
- Akun/sesi: Antigravity
- Tujuan: Menyiapkan eksekusi otomatis `prisma migrate deploy` saat build produksi di Vercel (`VERCEL_ENV === "production"`) menggunakan koneksi langsung `DATABASE_URL` di Vercel Production environment, tanpa mengubah perilaku build lokal ataupun preview deployment.
- File dibuat/diubah/dihapus:
  - Dibuat: `scripts/vercel-build.mjs` — skrip Node.js lintas-platform yang menjalankan secara berurutan:
    1. `npx prisma generate` (selalu dijalankan).
    2. `npx prisma migrate deploy` (dijalankan HANYA jika `process.env.VERCEL_ENV === "production"`, disertai guard keamanan yang memastikan `DATABASE_URL` terisi dan tidak mengarah ke `localhost` / `127.0.0.1` / `::1`, tanpa pernah mencetak nilai URL/kredensial).
    3. `npm run build` (`vite build`).
  - Diubah: `vercel.json` — mengarahkan `buildCommand` ke `node scripts/vercel-build.mjs` sambil mempertahankan penuh `outputDirectory: "dist"`, `functions["api/**/*.ts"].includeFiles: "generated/prisma/**"`, serta SPA rewrites `"/((?!api/).*)" -> "/index.html"`.
  - Diperbarui: `docs/03_PROJECT_HANDOFF.md`.
- Catatan konfigurasi yang diverifikasi:
  - `prisma.config.ts` tetap membaca `process.env.DATABASE_URL` (direct connection) untuk CLI migrasi, bukan `DATABASE_URL_POOLED`.
  - `server/db.ts` tetap memakai `DATABASE_URL_POOLED ?? DATABASE_URL` untuk runtime aplikasi.
  - `package.json` tetap menjaga `"build": "vite build"`, `"dev"`, `"dev:server"`, `"dev:full"`, dan `"postinstall": "prisma generate"`.
  - Berkas `prisma/migrations/` dan `prisma/seed.ts` tidak diubah, dan seeding belum dijalankan.
- Fungsi yang sudah diuji:
  - Validasi JSON `vercel.json`: valid.
  - `npm run build` lokal: SUKSES (`vite build` dalam `727ms`, tidak memicu migrasi).
  - `node scripts/vercel-build.mjs` (`VERCEL_ENV` tidak diset): SUKSES (generate Prisma Client $\to$ skip `migrate deploy` $\to$ Vite build dalam `726ms`).
  - `VERCEL_ENV=preview node scripts/vercel-build.mjs`: SUKSES (generate Prisma Client $\to$ skip `migrate deploy` $\to$ Vite build dalam `699ms`).
  - Uji guard keamanan `VERCEL_ENV=production` dengan `DATABASE_URL` dummy `localhost`: ditolak dengan exit code `1` (`Refusing to run production migration against a localhost DATABASE_URL`).
  - `npx eslint scripts/vercel-build.mjs`: 0 error, 0 warning.
  - `npx prisma validate`: SUKSES.
- Next Safe Task: Tinjau perubahan pipeline build Vercel (`scripts/vercel-build.mjs` dan `vercel.json`), pastikan opsi "Automatically expose System Environment Variables" aktif di Project Settings Vercel, lalu deploy ke Vercel Production agar migrasi berjalan otomatis sebelum tahap seeding database produksi.

### Sesi Perbaikan Packaging Prisma 7 Generated Client di Vercel Functions (`ERR_MODULE_NOT_FOUND`)
- Tanggal: 2026-12-05
- Akun/sesi: Antigravity
- Akar masalah yang ditemukan:
  - Generator Prisma 7 (`provider = "prisma-client"`) menghasilkan berkas TypeScript murni di `generated/prisma/` (termasuk `client.ts` yang mengimpor `./enums.ts`, `./internal/class.ts`, dan `./internal/prismaNamespace.ts`).
  - Saat Vercel mengompilasi Functions (`@vercel/node`), `generated/prisma/client.ts` dikompilasi menjadi `/var/task/generated/prisma/client.js` dengan specifier `./internal/class.ts` tetap berbentuk `.ts`, namun output tracing tidak menyertakan berkas `.ts` internal di `generated/prisma/internal/class.ts` ke dalam paket `/var/task/`.
- File dibuat/diubah/dihapus:
  - Diubah: `vercel.json` (menambahkan konfigurasi `functions["api/**/*.ts"].includeFiles: "generated/prisma/**"` sambil mempertahankan konfigurasi Vite `buildCommand`, `outputDirectory`, dan SPA rewrites `"/((?!api/).*)"`).
  - Diperbarui: `docs/03_PROJECT_HANDOFF.md`.
- Fungsi yang sudah diuji:
  - `npx prisma generate`: SUKSES (seluruh 11 berkas `generated/prisma/` terverifikasi ada termasuk `client.ts`, `enums.ts`, `internal/class.ts`, `internal/prismaNamespace.ts`, `models/*.ts`).
  - Uji Node.js native TypeScript (`node -e "import('./generated/prisma/client.ts')..."`): `Native Node TS load OK: [ '$Enums', 'Prisma', 'PrismaClient' ]` (zero `enum`/`namespace` syntax incompatible dengan Node 24/26 strip-types).
  - Validasi JSON `vercel.json`: valid.
  - `npm run build`: SUKSES (`vite build` selesai dalam 912ms).
  - Uji Express lokal (port 3099) & eksekusi langsung handler `api/health.ts` + `api/tsunami-events.ts`: `HTTP 200` (`database: 'connected'`, `20 rows`).
- Keterbatasan verifikasi lokal:
  - Vercel CLI (`vercel`) tidak terpasang di lingkungan lokal sehingga `.vercel/output/functions/` tidak dapat diinspeksi langsung secara lokal sebelum deploy ke Vercel.
- Next Safe Task: Deploy ulang ke Vercel dan verifikasi `GET https://simitsu.vercel.app/api/health` mengembalikan `HTTP 200` dengan `database: connected` sebelum menjalankan migrasi/seed produksi.

### Sesi Perbaikan Resolusi Modul ESM TypeScript (TS2835) Vercel Functions
- Tanggal: 2026-12-05
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Perbaikan error TypeScript `TS2835` (`moduleResolution: node16/nodenext`) pada import relatif ESM di `api/` dan `server/`.
- File dibuat/diubah/dihapus:
  - Diubah: `api/health.ts`, `api/earthquakes.ts`, `api/tsunami-events.ts` (`../server/handlers` -> `../server/handlers.js`).
  - Diubah: `server/handlers.ts` (`./db` -> `./db.js`, `./earthquakeService` -> `./earthquakeService.js`).
  - Diubah: `server/db.ts` (`../generated/prisma/client` -> `../generated/prisma/client.js`).
  - Diubah: `server/earthquakeService.ts` (`./db` -> `./db.js`).
  - Diubah: `server/index.ts` (`./db` -> `./db.js`, `./handlers` -> `./handlers.js`).
  - Diperbarui: `docs/03_PROJECT_HANDOFF.md`.
- Fungsi yang sudah diuji:
  - Seluruh import relatif di `api/*.ts` dan `server/*.ts` terverifikasi menggunakan ekstensi `.js`.
  - `npm run db:generate`: SUKSES (`Generated Prisma Client (7.10.1)` dalam 52ms).
  - `npm run build`: SUKSES (`vite build` selesai dalam 844ms).
  - Dry-bundle `esbuild` untuk `api/health.ts`, `api/tsunami-events.ts`, `api/earthquakes.ts`, dan `server/index.ts`: seluruhnya terbundel bersih.
  - Uji Express lokal (port 3099) & eksekusi langsung handler `api/health.ts` + `api/tsunami-events.ts`: `HTTP 200` (`database: 'connected'`, `20 rows`).
- Catatan sisa keterbatasan lokal: Binary `tsc` tidak terpasang secara lokal (`typescript` tidak ada di `package.json`), sehingga validasi penuh compiler `tsc --moduleResolution nodenext` akan terkonfirmasi langsung pada pipeline build Vercel berikutnya.
- Next Safe Task: Deploy ulang ke Vercel untuk mengonfirmasi kompilasi Vercel Functions tanpa TS2835, lalu lanjutkan dengan migrasi & seed database produksi sesuai arahan pemilik project.

### Sesi Adaptasi Backend Serverless Vercel (`simitsu`)
- Tanggal: 2026-12-05
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Vercel Serverless Backend Adaptation (Express + Prisma 7 -> Vercel Functions + Express lokal tetap utuh).
- File dibuat/diubah/dihapus:
  - Dibuat: `server/handlers.ts` (handler bisnis bersama `handleHealth`, `handleTsunamiEvents`, `handleEarthquakes`, dan helper `toJsonResponse` agar tidak ada duplikasi logika antara Express lokal dan Vercel Functions).
  - Dibuat: `api/health.ts`, `api/tsunami-events.ts`, `api/earthquakes.ts` (Vercel Web Standard `GET` serverless functions yang memakai `server/handlers.ts` dan `earthquakeService.ts`).
  - Dibuat: `vercel.json` (konfigurasi Vite framework, `buildCommand: "npx prisma generate && npm run build"`, `outputDirectory: "dist"`, serta rewrite SPA `"/((?!api/).*)" -> "/index.html"` agar `/gempa`, `/peta`, `/riwayat` tidak 404 saat diakses langsung dan `/api/*` tetap menuju Vercel Functions).
  - Diubah: `server/db.ts` (prioritas runtime `DATABASE_URL_POOLED ?? DATABASE_URL` dengan caching `globalThis.prisma` untuk serverless warm reuse).
  - Diubah: `server/index.ts` (menggunakan `server/handlers.ts` sambil menjaga seluruh middleware Express, CORS, JSON parser, error handler, dan port lokal 3001).
  - Diubah: `package.json` (menambahkan `"postinstall": "prisma generate"` agar `generated/prisma` tersedia otomatis di build Vercel mengingat `generated/` berada di `.gitignore`).
  - Diubah: `.env.example` (menambahkan dokumentasi template `DATABASE_URL_POOLED` tanpa kredensial).
- Fungsi yang sudah diuji:
  - `npm run build`: SUKSES (`vite build` selesai dalam 1.20s).
  - `npx prisma validate`: SUKSES (`prisma/schema.prisma` dan `prisma.config.ts` valid).
  - Dry-bundle `esbuild` untuk `api/health.ts`, `api/tsunami-events.ts`, `api/earthquakes.ts`, dan `server/index.ts`: seluruhnya terbundel tanpa error resolusi modul.
  - Uji endpoint Express lokal (`server/index.ts` pada port uji 3099) & eksekusi langsung handler `api/health.ts` + `api/tsunami-events.ts`: `GET /api/health -> 200 {"status":"ok","database":"connected"}` dan `GET /api/tsunami-events -> 200 20 rows`.
  - Audit frontend `src/`: tidak ada referensi `DATABASE_URL` atau `DATABASE_URL_POOLED`.
- Catatan deployment yang belum dijalankan (sesuai instruksi):
  - Migrasi database produksi (`npx prisma migrate deploy`) dan seed data produksi (`npm run db:seed`) ke Vercel Prisma Postgres belum dijalankan dan menunggu persetujuan peninjauan.
- Next Safe Task: Tinjau perubahan Vercel Serverless Backend Adaptation, lalu jalankan migrasi & seed database produksi ke Vercel Prisma Postgres serta verifikasi live deployment di Vercel.

### Sesi Fase 6B.2: Mitigation 3D Carousel, Global Card Hover & Brand Favicon
- Tanggal: 2026-12-01
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Fase 6B.2 — Karusel Perspektif 3D 7 Langkah Evakuasi, Interaksi Hover Kartu Global, dan Penggantian Favicon Vite.
- File dibuat/diubah/dihapus:
  - Dibuat: `src/components/motion/EvacuationStepArtwork.jsx` (7 ilustrasi SVG teknis bertema dark-ocean untuk tiap langkah evakuasi).
  - Dibuat: `src/components/motion/EvacuationCarousel3D.jsx` (karusel perspektif 3D dengan Motion for React, kontrol prev/next, paginasi 01–07, progres `01 / 07`, drag/swipe, keyboard arrow navigation, reduced-motion mode, dan toggle darurat "Lihat semua langkah").
  - Diubah: `public/favicon.svg` (diganti dari logo Vite ke logo gelombang & titik sinyal SiMiTsu dari `Navbar.jsx`).
  - Diubah: `index.html` (menambahkan meta description, theme-color `#0a0e1a`, dan ukuran ikon SVG eksplisit).
  - Diubah: `src/index.css` (menambahkan utilitas `@layer components .simitsu-card-hover` dengan `@media (hover: hover) and (pointer: fine)` dan override `prefers-reduced-motion`).
  - Diubah: `src/sections/MitigationSection.jsx` (mengintegrasikan `EvacuationCarousel3D` untuk 7 langkah evakuasi + `.simitsu-card-hover` pada kartu fase dan zona risiko).
  - Diubah: `src/sections/CausesSection.jsx`, `src/sections/SimulatorSection.jsx`, `src/pages/EarthquakePage.jsx`, `src/pages/HistoryPage.jsx` (penerapan `.simitsu-card-hover` & `.simitsu-card-icon` secara konsisten + pembersihan import lucide yang tak terpakai di `EarthquakePage.jsx` dan `HistoryPage.jsx`).
  - Diperbarui: `docs/06_MOTION_SYSTEM.md` & `docs/03_PROJECT_HANDOFF.md`.
- Fungsi yang sudah diuji:
  - `npm run build`: SUKSES (737ms, bundle dist bersih).
  - `npx eslint` pada seluruh 7 berkas JS/JSX yang dibuat/diubah: **0 error, 0 warning** (npm run lint global masih mencatat 2 error legacy lama di `Waves.jsx` & `vite.config.js` serta 1 unused import `Shield` pra-ekses di `MapPage.jsx` yang tidak disentuh pada sesi ini).
  - Seluruh 7 langkah evakuasi di `mitigationData.js`, nomor darurat 117/112, dan disclaimer BPBD terjaga utuh tanpa perubahan makna/urutan.
- Next Safe Task: Menunggu tinjauan pemilik project terhadap hasil Fase 6B.2 sebelum melanjutkan ke fase implementasi kreatif berikutnya.

### Sesi Fase 6B.1: Hero & Editorial Composition (The Oceanic Awakening)
- Tanggal: 2026-12-01
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Fase 6B.1 — Redesain Komposisi Hero & Tipografi Monumental terinspirasi LevisWeb.
- File dibuat/diubah/dihapus:
  - Diubah: `src/sections/HeroSection.jsx` (tipografi display clamp monumental `text-[clamp(2.75rem,7.5vw,6.5rem)]`, leading ketat 0.98, komposisi asimetris copy vs action cluster, penanda telemetri live geodetik, kontur batimetri -4200m/-800m/0m, kartu data callout band 3 kolom terkoordinasi berlatar kaca dan indeks monospaced).
  - Diperbarui: `docs/06_MOTION_SYSTEM.md` (spesifikasi Bab 01 The Oceanic Awakening).
  - Diperbarui: `docs/03_PROJECT_HANDOFF.md` (pencatatan status 6B.1 selesai).
- Fungsi yang sudah diuji:
  - Build produksi: `npm run build` sukses (1.14s).
  - Linting: 0 error baru pada `HeroSection.jsx` (2 error legacy lama tetap terisolasi di `Waves.jsx` dan `vite.config.js`).
  - Responsivitas tipografi clamp: bebas clipping descender pada mobile, tablet, dan desktop lebar.
  - Tautan CTA `#simulasi`, `/peta`, `/gempa` terjaga 100%.
  - Seluruh copy resmi, metrik 20+, 280K+, 5 Zona Risiko*, dan catatan kaki dipertahankan utuh.
- Hasil `npm run build`: SUKSES.
- Hasil `npm run lint`: Bersih pada file yang diubah.
- Next Safe Task: Menunggu peninjauan pemilik project sebelum melanjutkan ke Subfase 6B.2 (Horizontal Geological Showcase).

### Sesi Fase 6A: Cinematic Motion Architecture & Hero Implementation
- Tanggal: 2026-12-01
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Fase 6A — Creative Direction, Motion Architecture, & Hero Implementation.
- File dibuat/diubah/dihapus:
  - Dibuat: `docs/06_MOTION_SYSTEM.md` (arsitektur motion editorial sinematik, filosofi, pembagian peran pustaka, spesifikasi koreografi, penanganan prefers-reduced-motion).
  - Dibuat: `src/motion/gsapSetup.js` (konfigurasi GSAP, plugin ScrollTrigger, kurva easing standar `power3.out`, helper reduced motion).
  - Dibuat: `src/motion/motionVariants.js` (variabel mikrointeraksi taktil Motion for React untuk tombol, pill, dan spring indicator).
  - Dibuat: `src/motion/lenisContext.js` (store Lenis eksternal berbasis `useSyncExternalStore` yang aman untuk React 19).
  - Dibuat: `src/motion/SmoothScrollProvider.jsx` (provider smooth scroll Lenis terikat RAF ticker GSAP, deteksi reduced motion, sinkronisasi rute).
  - Dibuat: `src/components/motion/SectionHeading.jsx` (komponen heading editorial reusable dengan masked kinetic typography dan SVG rule drawing).
  - Diubah: `src/App.jsx` (pembungkusan root aplikasi dengan `SmoothScrollProvider`).
  - Diubah: `src/components/layout/Navbar.jsx` (mikrointeraksi gliding pill aktif via Motion `layoutId="navActiveIndicator"` dan animasi drawer mobile).
  - Diubah: `src/sections/HeroSection.jsx` (koreografi pembuka sinematik: masked typography line 1 & line 2, penarikan garis stroke seismogram SVG, kemunculan data callout band terkoordinasi, interaksi tombol taktil, latar belakang batimetri statis halus).
  - Diubah: `src/pages/MapPage.jsx` (penambahan `data-lenis-prevent` pada kontainer peta Leaflet agar interaksi zoom mouse-wheel tidak dibajak Lenis).
- Fungsi yang sudah diuji:
  - Build produksi: `npm run build` sukses (762ms).
  - Linting: 0 error/warning baru pada seluruh file Fase 6A (2 error legacy lama tetap terisolasi di `Waves.jsx` dan `vite.config.js`).
  - Navigasi anchor dan tautan rute `/`, `/gempa`, `/peta`, `/riwayat` berjalan mulus.
  - Interaksi peta Leaflet tidak terganggu berkat `data-lenis-prevent`.
  - Aksesibilitas screen reader dan `prefers-reduced-motion` berfungsi otomatis.
- Hasil `npm run build`: SUKSES.
- Hasil `npm run lint`: Bersih pada seluruh kode aktif baru.
- Next Safe Task: Jalankan Fase 6B (Pengembangan Motion Bab 02–05: Causes SVG line drawing, Wave path scroll sequence, Simulator UI panel transitions, & Mitigation storytelling).

### Sesi Fase 5: Final Quality Assurance & Release Readiness
- Tanggal: 2026-11-30
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Fase 5 (Prompt 5) — Quality Assurance menyeluruh (build, lint, navigasi, simulator, BMKG, Leaflet map, Prisma/PostgreSQL, security, accessibility, responsiveness).
- File dibuat/diubah/dihapus:
  - Dibuat: `docs/04_FINAL_QA_REPORT.md` (laporan audit QA lengkap kategori PASS, FAIL, NOT VERIFIED dengan matriks keparahan).
  - Dibuat: `docs/05_SESSION_RESUME_PROMPT.md` (instruksi resume prompt dan ringkasan arsitektur untuk sesi selanjutnya).
  - Diperbarui: `docs/03_PROJECT_HANDOFF.md` (status Fase 5 selesai).
- Fungsi yang sudah diuji:
  - Build produksi: `npm run build` sukses (625ms).
  - Linting: 0 error baru pada seluruh file aktif/redesign (2 error legacy terisolasi di file lama: `Waves.jsx` dan `vite.config.js`).
  - Navigasi & Routing: Beranda, Gempa, Peta, Riwayat, NotFound 404, navigasi anchor halus dan lintas-halaman (`/#penyebab`, `/#simulasi`, `/#mitigasi`).
  - Simulator & Fisika: 6 fase, rumus runup/kecepatan/ETA, kontrol slider/select, kamera orbit/zoom, autoplay, reset, canvas cleanup.
  - Mitigasi & Edukasi: 3 tahapan waktu, 4 pita zonasi risiko berdisclaimer BPBD, 7 langkah evakuasi bernomor, modal detail aksesibel.
  - BMKG & Peta: Feed 3 API BMKG, auto-refresh 65 detik, fallback cache lokal saat hulu mati, auto-focus episentrum ke peta Leaflet, layers filtering, dynamic legend.
  - Keamanan: Zero credential leak, `DATABASE_URL` terlindungi di sisi server Node.js.
  - Aksesibilitas: ARIA labels lengkap, focus rings keyboard, reduced motion handling.
- Hasil `npm run build`: SUKSES (built in 625ms).
- Hasil `npm run lint`: 2 error legacy (tidak ada error baru pada kode produksi aktif).
- Status Kelayakan Rilis: **READY FOR RELEASE** (Layak rilis dengan 2 catatan perbaikan prioritas rendah/opsional).

### Sesi Fase 4: Audit UX Writing dan Pemangkasan Teks Berlebih
- Tanggal: 2026-11-30
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Fase 4 (Prompt 4) — Audit UX Writing dan penerapan revisi teks ringkas.
- File dibuat/diubah/dihapus:
  - Diubah: `src/sections/CausesSection.jsx` (intro penyebab lebih ringkas, subjudul dinamika gelombang, perbaikan akurasi istilah ilmiah "energi gelombang" menggantikan frasa ambigu).
  - Diubah: `src/sections/SimulatorSection.jsx` (subjudul simulator dipadatkan fokus pada parameter, instruksi interaksi kanvas pseudo-3D disederhanakan).
  - Diubah: `src/sections/MitigationSection.jsx` (subjudul protokol dipadatkan langsung ke tindakan kesiapsiagaan).
  - Diubah: `src/data/mitigationData.js` (perbaikan coverage zona risiko yang padat, pemangkasan repetisi awalan kalimat pada langkah evakuasi mandiri 01-07 tanpa memotong nomor darurat 117 dan rujukan peta BPBD).
  - Diubah: `src/pages/EarthquakePage.jsx` (subjudul data BMKG lebih tegas, catatan card gempa mutakhir membedakan magnitudo sumber vs dampak daratan, instruksi klik daftar gempa dipadatkan).
  - Diubah: `src/pages/MapPage.jsx` (subjudul peta spasial diringkas, 3 regional callout disunting ringkas dan lugas).
  - Diubah: `src/pages/HistoryPage.jsx` (subjudul arsip tsunami diringkas, catatan modal kejadian historis dipadatkan).
- Fungsi yang sudah diuji:
  - Seluruh simulator logic, canvas rendering, dynamic calculation, timeline phase buttons tetap bekerja normal tanpa degradasi.
  - Interaksi Leaflet map, layer toggling, earthquake fetching, filter history, modal, dan drawer tetap 100% fungsional.
  - Nomor darurat (BNPB 117, BMKG, 112) dan peringatan kesesuaian jalur BPBD terjaga utuh.
- Hasil `npm run build`: SUKSES (built in 675ms, bundle bersih).
- Hasil `npm run lint`: Berhasil, 0 error/warning baru pada seluruh file yang diedit (2 error baseline lama tetap terisolasi di `Waves.jsx` dan `vite.config.js`).
- Bug/error yang tersisa: Tidak ada.
- Keputusan yang disepakati: Menggunakan terminologi ilmiah presisi "energi gelombang", mempertahankan seluruh disclaimer legal dan integritas data, tidak merombak layout visual yang sudah disetujui.
- Next Safe Task: Jalankan Prompt 5 pada `docs/02_PROMPT_SEQUENCE.md` (QA regresi menyeluruh: uji fungsionalitas end-to-end, navigasi, simulator, map, history filter, integrasi Express/Prisma, dan aksesibilitas).

### Sesi Fase 3: Halaman Gempa Terkini, Peta, dan Riwayat
- Tanggal: 2026-11-30
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Fase 3 (Prompt 3) — Redesign halaman `/gempa`, `/peta`, dan `/riwayat`.
- File dibuat/diubah/dihapus:
  - Diubah: `src/pages/EarthquakePage.jsx` (redesign editorial layout: hero display gempa terbaru BMKG, tab switcher Gempa Dirasakan vs M5.0+, perbaikan lint effect sync setState, banner edukasi MMI vs Magnitudo, penanda cache/stale, navigasi koordinat ke peta).
  - Diubah: `src/pages/MapPage.jsx` (peta Leaflet 580px sebagai visual utama, toolbar lapisan data editorial, categorized dynamic legend, 3 regional tectonic callouts editorial, auto-focus episentrum BMKG).
  - Diubah: `src/pages/HistoryPage.jsx` (toolbar pencarian dan filter dekade/pemicu/sorting yang padu, tabel desktop berbobot tipografi tinggi, layout kartu responsif adaptif mobile `< md`, modal rincian kejadian).
- Fungsi yang sudah diuji:
  - API BMKG fetch, manual refresh throttle, fallback database PostgreSQL.
  - Leaflet map rendering, layer switching (All, Plates, Tsunami, Sensors), focus marker from `/gempa`.
  - Database Prisma query di `/riwayat`, pencarian teks, filter periode, filter penyebab, sort asc/desc, modal dialog.
  - Responsiveness desktop dan mobile.
- Hasil `npm run build`: SUKSES (built in 651ms, bundle bersih).
- Hasil `npm run lint`: Berhasil, error `react-hooks/set-state-in-effect` pada `EarthquakePage.jsx` berhasil diselesaikan (tersisa 2 error legacy: `Waves.jsx` dan `vite.config.js`).
- Bug/error yang tersisa: Tidak ada bug dari Fase 3.
- Keputusan yang disepakati: Seluruh kontrak backend API Express, Prisma ORM, dan schema PostgreSQL dijaga 100% tanpa perubahan.
- Next Safe Task: Jalankan Prompt 4 pada `docs/02_PROMPT_SEQUENCE.md` (Audit UX writing dan pemangkasan teks berlebih di seluruh halaman).
- Prompt lanjutan:
  ```text
  Lakukan audit UX writing seluruh halaman SiMiTsu setelah redesign.
  ```

### Sesi Fase 2: Section Edukasi Beranda (Penyebab, Wave Physics, Simulator, Mitigasi)
- Tanggal: 2026-11-30
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Fase 2 (Prompt 2) — Section edukasi Beranda.
- File dibuat/diubah/dihapus:
  - Diubah: `src/sections/CausesSection.jsx` (layout bernomor 02 / MEKANISME GEOLOGIS, 4 live canvas animations & replay terjaga 100%, penambahan subsection 03 / DINAMIKA GELOMBANG yang menampilkan 3 tahapan perjalanan gelombang: Laut Dalam ~800 km/jam, Mendekati Pantai 50-80 km/jam shoaling, Amplifikasi Teluk 1.5-3x dengan disclaimer fisis).
  - Diubah: `src/sections/SimulatorSection.jsx` (layout 04 / SIMULASI PARAMETRIK, mempertahankan 100% logic fisika, useMemo, 6 fase simulasi, loop pseudo-3D canvas, rotasi kamera, kontrol input ergonomis dengan label awam, hasil output metrics).
  - Diubah: `src/sections/MitigationSection.jsx` (layout 05 / PROTOKOL KESELAMATAN, memecah pola monoton 14 kartu menjadi alur kronologis waktu 3 kolom Sebelum/Saat/Setelah beraksen warna, matriks 4 zona risiko dengan disclaimer BPBD, dan checklist bernomor 01-07 untuk evakuasi mandiri).
- Fungsi yang sudah diuji:
  - Semua kontrol simulator (slider magnitude, depth, distance, select batimetri, pantai, waktu).
  - Phase buttons 1-6, Auto Play loop, Reset.
  - 4 Canvas animasi penyebab tsunami & tombol Putar Ulang.
  - Tombol modal detail pada Penyebab dan Mitigasi.
  - Anchor navigation (`#penyebab`, `#simulasi`, `#mitigasi`).
- Hasil `npm run build`: SUKSES (built in 632ms / 839ms, bundle bersih).
- Hasil `npm run lint`: Seluruh file Fase 2 bebas dari error linting (3 error baseline lama tetap terisolasi di `Waves.jsx`, `EarthquakePage.jsx`, dan `vite.config.js`).
- Bug/error yang tersisa: Tidak ada bug dari Fase 2.
- Keputusan yang disepakati: Waktu deteksi 15-30 menit telah dihapus dari wave physics sesuai AGENTS.md; besaran fisika diberi catatan kontekstual; simulator terjaga utuh.
- Next Safe Task: Jalankan Prompt 3 pada `docs/02_PROMPT_SEQUENCE.md` (Halaman internal: `/gempa`, `/peta`, dan `/riwayat`).
- Prompt lanjutan:
  ```text
  Implementasikan FASE 3: redesign halaman /gempa, /peta, dan /riwayat dengan visual yang konsisten dengan design system baru.
  ```

### Sesi Fase 1: Design System, Navbar, dan Hero
- Tanggal: 2026-11-30
- Akun/sesi: Antigravity
- Fase yang dikerjakan: Fase 1 (Prompt 1) — Design system global, Navbar, dan Hero Beranda.
- File dibuat/diubah/dihapus:
  - Diubah: `src/index.css` (konfigurasi Geist Variable default pada body, editorial kicker, monospace tabular numbers, perbaikan antialiasing).
  - Diubah: `src/components/layout/Navbar.jsx` (redesign navbar editorial, active indicator bar, nomor urut editorial di mobile drawer, focus rings aksesibel).
  - Diubah: `src/sections/HeroSection.jsx` (pembersihan AI-slop blur glow/grid/wave, penomoran section 01, headline editorial tegas, copy resmi mandatori, 3 metrik dalam editorial data band dengan garis pemisah tipis, footnote penjelasan 5 zona risiko vs 4 zona mitigasi).
- Fungsi yang sudah diuji:
  - Navigasi lintas route (`/`, `/gempa`, `/peta`, `/riwayat`) dan anchor `#simulasi`.
  - Responsive layout desktop dan mobile.
  - Keyboard navigation focus states.
- Hasil `npm run build`: SUKSES (built in 628ms, dist terbuat bersih).
- Hasil `npm run lint`: Berhasil untuk file Fase 1.
- Bug/error yang tersisa: Tidak ada bug dari Fase 1.

## 9. Next Safe Task

**Status Project:** Mekanisme one-time production seed (`VERCEL_ENV === "production"` && `RUN_PRODUCTION_SEED === "true"`) di `scripts/vercel-build.mjs` telah **SELESAI** dan terverifikasi secara lokal (tidak menyentuh database produksi). Langkah operasional berikutnya di sisi pemilik project: set `RUN_PRODUCTION_SEED=true` untuk **Production** saja di dashboard Vercel, deploy sekali untuk mengisi 20 peristiwa tsunami via `upsert`, verifikasi `/api/tsunami-events`, lalu hapus/matikan kembali `RUN_PRODUCTION_SEED`.

## 10. Resume prompt

Salin prompt ini ketika melanjutkan sesi atau akun Antigravity:

```text
Kita melanjutkan workspace SiMiTsu yang sudah ada, bukan membuat project baru.

Baca AGENTS.md, docs/01_MASTER_REDESIGN_BRIEF.md, docs/02_PROMPT_SEQUENCE.md, dan docs/03_PROJECT_HANDOFF.md. Verifikasi status aktual branch, file, dan package.json sebelum mengedit. Jangan mengulang pekerjaan yang sudah selesai.

Tujuan saat ini adalah redesign editorial SiMiTsu terinspirasi prinsip visual LevisWeb, dengan fungsi existing tetap utuh. Mulai dari bagian "Next Safe Task" dan ikuti prompt bertahap. Untuk tugas pertama, lakukan audit read-only dan laporkan rencana; jangan edit file sebelum saya menyetujuinya.

Jangan menyentuh .env, password, database data, migration yang sudah ada, atau menghapus/mereset fitur. Jangan menambah dependency tanpa persetujuan. Setelah setiap fase, uji hasil dan perbarui dokumen handoff ini.
```
