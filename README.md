# SiMiTsu — Sistem Mitigasi Tsunami Indonesia
 
Platform edukasi dan informasi mitigasi tsunami untuk Indonesia: penjelasan penyebab tsunami, simulasi parametrik, peta tektonik dan arsip historis, data gempa terkini dari BMKG, serta panduan evakuasi mandiri.
 
[![Live App](https://img.shields.io/badge/live-simitsu.vercel.app-0ea5e9)](https://simitsu.vercel.app/)
![Node.js](https://img.shields.io/badge/node-%3E%3D22.18.0-339933)
![React](https://img.shields.io/badge/React-19-61dafb)
![Vite](https://img.shields.io/badge/Vite-8-646cff)
![Prisma](https://img.shields.io/badge/Prisma-7-2d3748)
 
| | |
|---|---|
| **Aplikasi** | <https://simitsu.vercel.app/> |
| **Repositori** | <https://github.com/HandhikaPutra-099/SiMiTsu-Project_SIMB> |
 
> **Penting:** SiMiTsu adalah media edukasi dan penyajian informasi. SiMiTsu **bukan** sistem peringatan dini resmi. Ikuti selalu informasi dan instruksi dari BMKG, BNPB, BPBD, dan otoritas setempat. Lihat [Disclaimer dan Batasan](#13-disclaimer-dan-batasan).
 
---
 
## Daftar Isi
 
1. [Gambaran Umum](#1-gambaran-umum)
2. [Indeks Dokumentasi](#2-indeks-dokumentasi)
3. [Fitur Utama](#3-fitur-utama)
4. [Arsitektur Sistem](#4-arsitektur-sistem)
5. [Technology Stack](#5-technology-stack)
6. [Struktur Proyek](#6-struktur-proyek)
7. [Sumber Data dan Pengelolaan Data](#7-sumber-data-dan-pengelolaan-data)
8. [Memulai (Pengembangan Lokal)](#8-memulai-pengembangan-lokal)
9. [API Endpoints](#9-api-endpoints)
10. [Environment Variables](#10-environment-variables)
11. [Deployment](#11-deployment)
12. [Perintah npm](#12-perintah-npm)
13. [Disclaimer dan Batasan](#13-disclaimer-dan-batasan)
 
---
 
## 1. Gambaran Umum
 
**SiMiTsu** (Sistem Mitigasi Tsunami Indonesia) adalah aplikasi web berbahasa Indonesia yang membantu masyarakat memahami tsunami dan langkah kesiapsiagaannya.
 
**Masalah yang dijawab.** Indonesia berada di pertemuan beberapa lempeng tektonik dan memiliki sejarah tsunami yang panjang. Informasi kebencanaan sering tersebar di banyak sumber dan tidak selalu mudah dipahami publik. SiMiTsu menyatukan penjelasan, visualisasi, arsip historis, dan data gempa terbaru dalam satu antarmuka.
 
**Tujuan:**
 
- **Edukasi** — menjelaskan penyebab tsunami, fisika gelombang, dan dinamika pantai secara sederhana.
- **Kesiapsiagaan dan mitigasi** — menyajikan panduan sebelum, saat, dan sesudah ancaman tsunami, termasuk tujuh langkah evakuasi mandiri.
- **Informasi gempa** — menampilkan data gempa terkini dari Data Terbuka BMKG.
- **Konteks historis dan geospasial** — arsip kejadian tsunami dan peta batas lempeng tektonik.
 
**Pengguna yang dituju:** masyarakat umum, pelajar dan mahasiswa, serta siapa pun yang membutuhkan penjelasan kebencanaan yang ringkas.
 
**Peran SiMiTsu.** Platform ini bersifat edukatif dan informatif. Data BMKG ditampilkan sebagai kutipan dari sumber resminya; SiMiTsu tidak menerbitkan peringatan tsunami.
 
---
 
## 2. Indeks Dokumentasi
 
Dokumen berikut berada di folder [`docs/`](docs/) dan merupakan catatan kerja proses redesign antarmuka. Tidak ada dokumen terpisah untuk database, API, atau deployment; informasi tersebut dirangkum di README ini.
 
| Berkas | Judul | Isi |
|---|---|---|
| [`01_MASTER_REDESIGN_BRIEF.md`](docs/01_MASTER_REDESIGN_BRIEF.md) | SiMiTsu — Master Redesign Brief | Tujuan, prinsip, dan batasan redesign visual serta UX. |
| [`02_PROMPT_SEQUENCE.md`](docs/02_PROMPT_SEQUENCE.md) | Prompt Sequence — SiMiTsu Redesign di Antigravity | Urutan prompt kerja redesign per fase. |
| [`03_PROJECT_HANDOFF.md`](docs/03_PROJECT_HANDOFF.md) | SiMiTsu — Project Handoff / Continuity Notes | Memori proyek: identitas, keputusan, dan status pekerjaan untuk kelanjutan sesi. |
| [`04_FINAL_QA_REPORT.md`](docs/04_FINAL_QA_REPORT.md) | SiMiTsu — Final Quality Assurance (QA) Report | Laporan audit teknis dan fungsional hasil redesign. |
| [`05_SESSION_RESUME_PROMPT.md`](docs/05_SESSION_RESUME_PROMPT.md) | SiMiTsu — Session Resume Prompt & Continuation Guide | Panduan melanjutkan pekerjaan di sesi baru. |
| [`06_MOTION_SYSTEM.md`](docs/06_MOTION_SYSTEM.md) | SiMiTsu — Cinematic Scientific Motion System | Arsitektur dan spesifikasi sistem animasi dan interaksi. |
 
Berkas lain di root: [`AGENTS.md`](AGENTS.md) (aturan kerja agen pengembangan) dan [`reference/index-lama.html`](reference/index-lama.html) (sumber HTML lama sebagai referensi).
 
> Dokumen `docs/` ditulis selama proses redesign. Jika ada perbedaan dengan kode, anggap kode dan README ini sebagai acuan terkini.
 
---
 
## 3. Fitur Utama
 
Status fitur dibedakan agar tidak menimbulkan salah tafsir.
 
| Fitur | Rute / Lokasi | Jenis | Keterangan |
|---|---|---|---|
| Edukasi penyebab tsunami | Beranda (`/`, bagian *Penyebab*) | Konten statis | Empat penyebab: gempa subduksi (megathrust), erupsi vulkanik, longsor bawah laut, tumbukan objek luar angkasa. Data di `src/data/causesData.js`. |
| Simulasi dinamika tsunami | Beranda (bagian *Simulasi*) | Simulasi edukatif | Model parametrik (magnitudo, kedalaman, jarak, lokasi sumber, tipe pantai, waktu) dengan visualisasi canvas. Hasilnya **ilustrasi**, bukan prediksi untuk lokasi nyata. |
| Mitigasi dan evakuasi | Beranda (bagian *Mitigasi*) | Konten statis | Panduan sebelum/saat/sesudah, zona risiko edukatif, dan tujuh langkah evakuasi mandiri dalam carousel 3D. Data di `src/data/mitigationData.js`. |
| Gempa terkini | `/gempa` | **Data eksternal** (BMKG) | Gempa terbaru, daftar M5.0+, dan gempa dirasakan; tombol muat ulang; tautan shakemap dan verifikasi ke BMKG. Lewat backend, dengan cache database. |
| Riwayat tsunami | `/riwayat` | **Data historis** (PostgreSQL) | Arsip kejadian dengan pencarian, filter penyebab/periode, dan pengurutan tahun. Dibaca dari `/api/tsunami-events`. |
| Peta interaktif | `/peta` | Gabungan | Peta Leaflet dengan citra satelit Esri dan tiga lapisan di bawah. Dapat memfokuskan gempa BMKG yang dipilih dari halaman `/gempa`. |
| ↳ Lapisan tsunami historis | `/peta` | Data historis (PostgreSQL) | Penanda episentrum dari `/api/tsunami-events`. |
| ↳ Lapisan lempeng dan sesar | `/peta` | **Visualisasi ilustratif** | Garis dan label di `src/data/mapLayers.js` digambar dari koordinat sederhana, bukan data geospasial resmi. |
| ↳ Penanda sensor InaTEWS | `/peta` | **Ilustratif, bukan data langsung** | Titik DART, tide gauge, dan OBS memakai posisi ilustratif; popup mencantumkan hal ini. Tidak ada status atau data sensor yang diambil secara langsung. |
 
**Belum tersedia:** pemantauan sensor secara real-time, peringatan dini, notifikasi, dan akun pengguna.
 
---
 
## 4. Arsitektur Sistem
 
### Komponen
 
| Komponen | Production | Pengembangan lokal |
|---|---|---|
| Frontend | React + Vite, di-host di Vercel | Vite dev server (`localhost:5173`) |
| Backend API | Vercel Functions (`api/*.ts`) | Express.js (`server/index.ts`, `localhost:3001`) |
| ORM | Prisma ORM 7 (`@prisma/adapter-pg`) | Prisma ORM 7 |
| Database | Prisma Postgres | PostgreSQL lokal |
| Data gempa | Data Terbuka BMKG | Data Terbuka BMKG |
 
### Diagram
 
```mermaid
flowchart LR
    B[Browser] --> F[Vercel Frontend<br/>React + Vite SPA]
    F -->|/api/*| A[Vercel API Functions<br/>api/*.ts]
    A --> H[server/handlers.ts]
    H --> P[Prisma ORM 7]
    P --> D[(PostgreSQL<br/>Prisma Postgres)]
    H --> E[server/earthquakeService.ts]
    E -->|fetch JSON| K[BMKG Open Data]
    E --> P
```
 
### Express lokal vs Vercel Functions production
 
Logika bisnis berada di satu tempat, yaitu `server/handlers.ts` dan `server/earthquakeService.ts`. Dua lapisan tipis di atasnya menyediakan titik masuk berbeda:
 
| | Express (`server/index.ts`) | Vercel Functions (`api/*.ts`) |
|---|---|---|
| Dipakai untuk | Pengembangan lokal | Production di Vercel |
| Routing | `app.get('/api/...')` | Satu file per endpoint (`api/health.ts`, `api/earthquakes.ts`, `api/tsunami-events.ts`) |
| CORS | `cors` dengan allowlist dari `CLIENT_ORIGIN` | Tidak diatur; frontend dan API satu domain |
| Akses dari frontend | Proxy Vite `/api` → `localhost:3001` (`vite.config.js`) | Path relatif `/api/...` di domain yang sama |
| Respons | `res.status().json()` | `Response` dengan `Cache-Control: no-store` |
 
Arsitektur production saat ini tidak memakai host backend terpisah.
 
---
 
## 5. Technology Stack
 
Daftar disusun dari `package.json` dan impor yang benar-benar ada di kode.
 
| Layer | Teknologi |
|---|---|
| Frontend | React 19, React DOM, React Router 7, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`), `tw-animate-css`, `shadcn/tailwind.css`, Geist Variable (`@fontsource-variable/geist`) |
| Backend dan API | Node.js ≥ 22.18.0, Express 5 + `cors` (lokal), Vercel Functions (production), `tsx`, `dotenv` |
| Database dan ORM | Prisma ORM 7 (`prisma`, `@prisma/client`), `@prisma/adapter-pg`, `pg`; PostgreSQL (lokal) dan Prisma Postgres (production) |
| Peta dan geospasial | Leaflet 1.9.4 (dimuat via CDN di `index.html`), citra Esri World Imagery dan Reference tiles |
| Animasi dan interaksi | `motion` (`motion/react`), GSAP + `@gsap/react` + ScrollTrigger, Lenis (smooth scroll), Lucide React (ikon), Canvas 2D (simulator) |
| Deployment dan source control | Vercel, GitHub, ESLint 10 |
 
---
 
## 6. Struktur Proyek
 
```text
.
├── api/                    # Vercel Functions (production)
│   ├── health.ts
│   ├── earthquakes.ts
│   └── tsunami-events.ts
├── server/                 # Logika backend bersama + server Express (lokal)
│   ├── index.ts            # Express: hanya untuk pengembangan lokal
│   ├── handlers.ts         # Handler bersama untuk Express dan Vercel
│   ├── earthquakeService.ts# Fetch, cache, dan sinkronisasi data BMKG
│   └── db.ts               # Inisialisasi Prisma Client + adapter pg
├── prisma/
│   ├── schema.prisma       # Model TsunamiEvent, Earthquake, DataSync
│   ├── migrations/         # Riwayat migrasi
│   └── seed.ts             # Seed arsip tsunami historis
├── src/                    # Frontend React
│   ├── pages/              # Home, Earthquake, History, Map, NotFound
│   ├── sections/           # Hero, Causes, Simulator, Mitigation
│   ├── components/         # layout/, motion/, ui/, modal
│   ├── data/               # Dataset statis + apiClient.js
│   ├── motion/             # Setup GSAP, Lenis, varian animasi
│   └── lib/utils.js
├── public/                 # Aset statis (favicon.svg, icons.svg)
├── docs/                   # Dokumentasi proses redesign (lihat Indeks)
├── scripts/
│   └── vercel-build.mjs    # Skrip build Vercel (generate, migrate, build)
├── reference/
│   └── index-lama.html     # Referensi HTML lama
├── vercel.json             # Konfigurasi build, functions, dan rewrite SPA
├── prisma.config.ts        # Konfigurasi Prisma CLI (schema, migrasi, DATABASE_URL)
├── vite.config.js          # Vite, Tailwind, alias @, proxy /api
├── package.json
├── .env.example            # Contoh variabel lingkungan (tanpa nilai rahasia)
└── AGENTS.md
```
 
Folder `generated/prisma/` (Prisma Client hasil `prisma generate`) dan `.env` tidak dilacak Git.
 
| Berkas / Folder | Fungsi |
|---|---|
| `api/` | Titik masuk endpoint production di Vercel. Setiap berkas hanya memanggil handler di `server/`. |
| `server/` | Handler bersama, layanan data gempa, koneksi database, dan server Express lokal. |
| `src/` | Seluruh kode frontend. |
| `prisma/` | Skema, migrasi, dan seed. |
| `public/` | Aset statis yang disajikan apa adanya. |
| `docs/` | Catatan dan laporan proses redesign. |
| `scripts/` | Skrip build khusus Vercel. |
| `vercel.json` | Build command, `includeFiles` untuk Prisma Client, dan rewrite SPA. |
| `prisma.config.ts` | Membaca `DATABASE_URL` untuk Prisma CLI. |
 
---
 
## 7. Sumber Data dan Pengelolaan Data
 
### Data gempa (BMKG)
 
`server/earthquakeService.ts` mengambil tiga feed JSON Data Terbuka BMKG:
 
| Feed | URL | Dipakai untuk |
|---|---|---|
| Gempa terbaru | `https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json` | Gempa terbaru |
| Gempa M5.0+ | `https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json` | Daftar magnitudo ≥ 5.0 |
| Gempa dirasakan | `https://data.bmkg.go.id/DataMKG/TEWS/gempadirasakan.json` | Daftar gempa dirasakan |
 
Alur data:
 
1. **Fetch** — ketiga feed diambil bersamaan dengan timeout 12 detik.
2. **Normalisasi dan penggabungan** — satu kejadian yang muncul di lebih dari satu feed digabung menjadi satu baris; ID dibuat dari hash `DateTime|Coordinates|Magnitude|Wilayah`.
3. **Sinkronisasi ke database** — hasil di-*upsert* ke tabel `Earthquake` dalam satu transaksi, dan waktu sinkronisasi disimpan di `DataSync`. Data lama tetap tersimpan sebagai arsip; hanya penanda feed aktif (`isLatest`, `isM5Plus`, `isFelt`) yang diperbarui.
4. **Cache memori** — hasil di-cache selama 60 detik. Parameter `?refresh=1` hanya memaksa pengambilan ulang jika data sudah lebih tua dari 15 detik, agar tidak melewati batas permintaan BMKG. Cache berada di memori proses/instance sehingga tidak dibagi antar instance.
5. **Fallback database** — jika BMKG tidak dapat diakses, server mengembalikan data terakhir dari database dengan `stale: true`, dan halaman `/gempa` menampilkan peringatan. Jika database juga kosong, API mengembalikan HTTP 503.
 
Frontend memuat ulang data otomatis setiap 65 detik dan lewat tombol *Muat Ulang*.
 
### Arsip tsunami historis
 
- Sumber dataset: [`src/data/tsunamiEvents.js`](src/data/tsunamiEvents.js).
- `prisma/seed.ts` meng-*upsert* setiap entri dataset ke tabel `TsunamiEvent` (berdasarkan `id`).
- Dataset saat ini berisi **20 kejadian** (id 0–19), dari tahun 1883 hingga 2022. Jumlah ini dapat dipastikan dari berkas dataset; angka pada Hero (`20+`) mengacu pada data ini.
- Beberapa entri memiliki nilai `null` atau `"N/A"` (misalnya magnitudo letusan vulkanik atau jumlah korban); nilai tersebut ditampilkan apa adanya.
- **Kejadian tsunami baru tidak otomatis ditambahkan** hanya karena ada gempa baru. Tabel `Earthquake` (data BMKG) dan `TsunamiEvent` (arsip historis) terpisah. Menambah arsip memerlukan perubahan dataset dan seed.
 
### Data pada peta
 
| Jenis | Sumber | Sifat |
|---|---|---|
| Citra dasar dan label wilayah | Esri (ArcGIS tile services) | Layanan pihak ketiga |
| Penanda tsunami historis | PostgreSQL via `/api/tsunami-events` | Arsip historis |
| Gempa terpilih dari `/gempa` | Data BMKG (parameter URL) | Data eksternal |
| Lempeng dan sesar | `src/data/mapLayers.js` | **Statis dan ilustratif** — koordinat sederhana, bukan data geospasial resmi |
| Sensor DART / tide gauge / OBS | `src/data/mapLayers.js` | **Statis dan ilustratif** — bukan lokasi presisi dan bukan data langsung |
 
### Atribusi
 
- **BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)** — Data Terbuka BMKG, <https://data.bmkg.go.id/gempabumi/>.
- **Esri** — citra satelit dan peta referensi (Esri, USGS, GeoEye, NOAA).
- **Leaflet** — pustaka peta, <https://leafletjs.com/>.
 
---
 
## 8. Memulai (Pengembangan Lokal)
 
### Prasyarat
 
- **Node.js ≥ 22.18.0** (sesuai `engines` di `package.json`)
- **npm**
- **PostgreSQL** (lokal) dan Git
 
### Langkah
 
**1. Siapkan database PostgreSQL**
 
Buat database kosong, misalnya `simitsu_db`:
 
```bash
createdb simitsu_db
```
 
Atau lewat `psql`: `CREATE DATABASE simitsu_db;`
 
**2. Clone repositori**
 
```bash
git clone https://github.com/HandhikaPutra-099/SiMiTsu-Project_SIMB.git
cd SiMiTsu-Project_SIMB
```
 
**3. Instal dependensi**
 
```bash
npm install
```
 
Skrip `postinstall` otomatis menjalankan `prisma generate`.
 
**4. Konfigurasi `.env`**
 
```bash
cp .env.example .env
```
 
Isi `DATABASE_URL` dengan kredensial lokal Anda. Contoh (hanya placeholder):
 
```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/simitsu_db?schema=public"
DATABASE_URL_POOLED=
PORT=3001
CLIENT_ORIGIN="http://localhost:5173"
VITE_API_BASE_URL=
```
 
**5. Generate Prisma Client** (opsional jika sudah otomatis lewat `postinstall`)
 
```bash
npm run db:generate
```
 
**6. Terapkan migrasi database lokal**
 
```bash
npm run db:migrate
```
 
**7. Seed arsip tsunami historis**
 
```bash
npm run db:seed
```
 
**8. Jalankan frontend dan backend bersamaan**
 
```bash
npm run dev:full
```
 
- Frontend: <http://localhost:5173>
- API Express: <http://localhost:3001> (contoh: <http://localhost:3001/api/health>)
 
Frontend dan backend juga dapat dijalankan terpisah dengan `npm run dev` dan `npm run dev:server`.
 
> Halaman `/gempa` membutuhkan akses internet dari server ke `data.bmkg.go.id`.
 
---
 
## 9. API Endpoints
 
Semua endpoint bersifat `GET` dan mengembalikan JSON. Tersedia di Express (lokal) dan Vercel Functions (production) dengan path yang sama.
 
| Method | Endpoint | Deskripsi | Query |
|---|---|---|---|
| `GET` | `/api/health` | Pemeriksaan kesehatan; menjalankan `SELECT 1` ke database. `200` `{ status: "ok", database: "connected" }`, atau `503` jika database tidak terhubung. | — |
| `GET` | `/api/earthquakes` | Ringkasan gempa BMKG: `latest`, `significant` (M5.0+, maks. 15), `felt` (maks. 15), `fetchedAt`, `source`, `sourceUrl`, `stale`, `servedFromCache`. `503` jika data tidak tersedia. | `refresh=1` — paksa sinkronisasi ulang (dibatasi interval 15 detik) |
| `GET` | `/api/tsunami-events` | Seluruh arsip tsunami historis dari tabel `TsunamiEvent`, urut tahun menurun. `503` jika database tidak dapat diakses. | — |
 
---
 
## 10. Environment Variables
 
Referensi: [`.env.example`](.env.example), `server/db.ts`, `prisma.config.ts`, dan `scripts/vercel-build.mjs`. **Jangan pernah meng-commit `.env` atau mengisi nilai asli di dokumentasi.**
 
| Variabel | Dipakai oleh | Keterangan |
|---|---|---|
| `DATABASE_URL` | Prisma CLI (`migrate`), runtime | Koneksi **langsung** ke PostgreSQL. Dibaca `prisma.config.ts` untuk migrasi. Wajib. Pada runtime (termasuk seed) menjadi cadangan jika `DATABASE_URL_POOLED` kosong. |
| `DATABASE_URL_POOLED` | Runtime server/function (`server/db.ts`) | Koneksi **pooled** (opsional). Jika diisi, dipakai lebih dulu daripada `DATABASE_URL` saat runtime. Cocok untuk fungsi serverless. |
| `PORT` | Express lokal | Port server Express (default `3001`). |
| `CLIENT_ORIGIN` | Express lokal | Origin yang diizinkan CORS; dapat berisi beberapa nilai dipisah koma (default `http://localhost:5173`). |
| `VITE_API_BASE_URL` | Frontend (build time) | Prefix URL API. Kosongkan jika frontend dan API berada di domain yang sama (lokal dengan proxy Vite, atau production di Vercel). |
| `VERCEL_ENV` | `scripts/vercel-build.mjs` | Diisi otomatis oleh Vercel (`production`, `preview`, `development`). |
| `RUN_PRODUCTION_SEED` | `scripts/vercel-build.mjs` | Opsional dan **sementara**: hanya `true` untuk satu kali seed pada deployment Production, lalu dihapus. Bukan variabel wajib. |
 
Catatan:
 
- Jangan beri prefix `VITE_` pada kredensial database; variabel `VITE_*` terbawa ke bundle browser.
- **Lokal:** `DATABASE_URL`, `PORT`, `CLIENT_ORIGIN`, `VITE_API_BASE_URL` di `.env`.
- **Vercel Production:** `DATABASE_URL` (koneksi langsung, wajib untuk migrasi saat build) dan `DATABASE_URL_POOLED` (opsional untuk runtime), diatur di dashboard Vercel. `PORT` dan `CLIENT_ORIGIN` tidak diperlukan.
- Saat `VERCEL_ENV=production`, build berhenti jika `DATABASE_URL` kosong atau mengarah ke `localhost`.
 
---
 
## 11. Deployment
 
Production saat ini:
 
| Komponen | Layanan |
|---|---|
| Source control | GitHub |
| Frontend | Vercel (SPA hasil `vite build` ke `dist/`) |
| API | Vercel Functions dari folder `api/` |
| Database | Prisma Postgres |
 
**Build.** `vercel.json` menjalankan `node scripts/vercel-build.mjs`, dengan urutan:
 
1. `npx prisma generate`
2. Hanya saat `VERCEL_ENV=production`: validasi URL database (bukan localhost), lalu `npx prisma migrate deploy`.
3. Seed `npm run db:seed` hanya jika `RUN_PRODUCTION_SEED=true` (satu kali, lihat [Environment Variables](#10-environment-variables)).
4. `npm run build` (Vite).
 
**Preview dan build lokal.** Pada deployment Preview atau saat `VERCEL_ENV` tidak diatur (misalnya menjalankan skrip secara lokal), langkah migrasi dan seed dilewati dan hanya Prisma Client serta bundle Vite yang dibuat.
 
**Functions.** `functions."api/**/*.ts".includeFiles` menyertakan `generated/prisma/**` agar Prisma Client tersedia pada fungsi.
 
**Routing SPA.** Rewrite `/((?!api/).*)` → `/index.html` membuat seluruh rute React Router (`/peta`, `/riwayat`, `/gempa`) dapat dibuka langsung, sementara path `/api/...` tetap ke Vercel Functions.
 
---
 
## 12. Perintah npm
 
| Perintah | Fungsi |
|---|---|
| `npm run dev` | Vite dev server (frontend). |
| `npm run dev:server` | Server Express dengan `tsx watch` (lokal). |
| `npm run dev:full` | Frontend dan backend sekaligus (`concurrently`). |
| `npm run build` | Build produksi frontend (Vite). |
| `npm run preview` | Pratinjau hasil build. |
| `npm run lint` | ESLint. |
| `npm run start:server` | Menjalankan server Express tanpa watch. |
| `npm run db:generate` | `prisma generate`. |
| `npm run db:migrate` | `prisma migrate dev`. |
| `npm run db:seed` | Seed arsip tsunami (`prisma/seed.ts`). |
| `npm run db:studio` | Prisma Studio. |
 
---
 
## 13. Disclaimer dan Batasan
 
- SiMiTsu adalah **alat edukasi dan informasi**, bukan sistem peringatan dini.
- SiMiTsu **tidak menggantikan** peringatan resmi BMKG, BNPB, BPBD, maupun otoritas setempat. Ikuti instruksi darurat resmi.
- Hasil simulasi bersifat ilustrasi edukatif dan tidak boleh dipakai untuk memperkirakan dampak di lokasi tertentu.
- Lapisan lempeng/sesar dan penanda sensor InaTEWS pada peta bersifat **statis dan ilustratif**. Penanda tersebut tidak boleh ditafsirkan sebagai lokasi presisi atau status sensor operasional secara langsung.
- Klasifikasi zona risiko pada bagian Mitigasi adalah panduan edukasi umum. Zona bahaya, jalur evakuasi, dan area aman yang mengikat mengacu pada peta resmi BPBD setempat.
- Data gempa berasal dari BMKG dan dapat tertunda atau tidak tersedia sementara; gunakan <https://data.bmkg.go.id/gempabumi/> untuk verifikasi.
- Arsip historis memuat sejumlah nilai tidak lengkap (`N/A`) dan berisi 20 kejadian terpilih, bukan katalog tsunami lengkap Indonesia.
 
