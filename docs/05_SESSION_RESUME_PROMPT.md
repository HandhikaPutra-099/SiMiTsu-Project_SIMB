# SiMiTsu — Session Resume Prompt & Continuation Guide

> Gunakan instruksi pada dokumen ini ketika Anda membuka percakapan baru atau berganti sesi/akun Antigravity untuk melanjutkan pekerjaan pada repositori **SiMiTsu**.

---

## 1. Prompt untuk Diberikan ke Antigravity di Sesi Baru

Salin teks dalam blok kode berikut dan kirimkan sebagai pesan pertama pada sesi baru:

```text
Kita melanjutkan workspace SiMiTsu yang sudah ada (C:\Users\LENOVO\Downloads\SiMiTsu-Project-SIMB-main-1), bukan membuat project baru.

BACA TERLEBIH DAHULU:
1. AGENTS.md
2. docs/01_MASTER_REDESIGN_BRIEF.md
3. docs/02_PROMPT_SEQUENCE.md
4. docs/03_PROJECT_HANDOFF.md
5. docs/04_FINAL_QA_REPORT.md

STATUS WORKSPACE SAAT INI:
- Seluruh rangkaian Redesign Editorial (Fase 1 hingga Fase 5) telah SELESAI dan LOLOS QA akhir.
- Build produksi Vite (npm run build) berhasil bersih dalam ~625ms tanpa error.
- Frontend: React 19, Vite 8, Tailwind CSS v4, React Router, Geist Variable.
- Backend: Node.js, Express, Prisma ORM 7, PostgreSQL (psql 18.3).
- Data gempa BMKG terintegrasi penuh di /gempa dan sinkron dengan Peta di /peta.
- Riwayat bencana terhubung ke basis data PostgreSQL melalui Express API.
- Seluruh 4 animasi penyebab, simulator pseudo-3D, dan protokol keselamatan berfungsi utuh.

BATASAN & ATURAN MUTLAK:
- Jangan re-inisialisasi project, jangan migrasi ke Next.js/TypeScript/framework lain.
- Jangan menyentuh, menampilkan, atau meng-commit file .env atau kredensial database.
- Jangan menjalankan 'prisma migrate reset' atau menghapus database PostgreSQL lokal.
- Jangan mengarang angka bencana, selalu pertahankan metrik resmi: "20+", "280K+", "5 Zona Risiko*".
- SiMiTsu adalah media edukasi publik, BUKAN sistem peringatan dini resmi BMKG. Selalu pertahankan disclaimer resmi dan nomor darurat (BNPB 117, BMKG, 112).

TUGAS SAYA HARI INI:
[Tentukan tugas Anda di sini, misalnya:
- "Bersihkan 2 error linting legacy di Waves.jsx dan vite.config.js"
- "Siapkan konfigurasi deployment produksi / Docker / PM2"
- "Jalankan dan uji dev server lokal dengan npm run dev:full"
- "Review tampilan bersama pemilik project"]
```

---

## 2. Ringkasan Perintah Penting (Cheat Sheet)

| Perintah | Deskripsi |
|---|---|
| `npm run dev:full` | Menjalankan Frontend (port 5173) dan Backend API (port 3001) secara bersamaan |
| `npm run dev` | Menjalankan Frontend Vite saja |
| `npm run dev:server` | Menjalankan Backend Express via tsx watch |
| `npm run build` | Melakukan build produksi Vite ke folder `dist/` |
| `npm run lint` | Menjalankan ESLint pada seluruh berkas project |
| `npm run db:studio` | Membuka Prisma Studio web viewer untuk melihat tabel PostgreSQL |
| `npm run db:generate` | Memperbarui Prisma Client lokal jika skema diubah |

---

## 3. Peta Navigasi Halaman & Komponen Inti

- **Beranda (`/`)** — `src/pages/HomePage.jsx`
  - Hero Section (`src/sections/HeroSection.jsx`): Headline editorial, metrik resmi `20+`, `280K+`, `5 Zona Risiko*`.
  - Penyebab Tsunami (`src/sections/CausesSection.jsx`): 4 kanvas interaktif, modal detail ilmiah, 3 tahap dinamika gelombang (*Laut Dalam*, *Mendekati Pantai*, *Amplifikasi Teluk*).
  - Simulator Interaktif (`src/sections/SimulatorSection.jsx`): Kanvas pseudo-3D, 6 fase berulang, slider parameter, Auto Play & Reset.
  - Mitigasi Bencana (`src/sections/MitigationSection.jsx`): 3 tahapan waktu, 4 pita zonasi risiko, 7 langkah evakuasi mandiri, checklist Go Bag.
- **Gempa Terkini (`/gempa`)** — `src/pages/EarthquakePage.jsx`
  - Hero gempa terbaru BMKG, tab gempa dirasakan vs M5.0+, banner edukasi MMI, tombol auto-focus ke Peta.
- **Peta Spasial (`/peta`)** — `src/pages/MapPage.jsx`
  - Leaflet map interaktif, filter lapisan (Lempeng Tektonik, Tsunami Historis, Sensor InaTEWS), dynamic legend, 3 callout regional geotektonik.
- **Riwayat Tsunami (`/riwayat`)** — `src/pages/HistoryPage.jsx`
  - Pencarian teks instan, filter dekade waktu & pemicu, tabel desktop berbobot tipografi tinggi, kartu mobile adaptif, modal dialog rincian kejadian.
- **Backend API Server** — `server/index.ts`
  - Endpoints: `/api/health`, `/api/tsunami-events`, `/api/earthquakes`.
  - Service BMKG: `server/earthquakeService.ts` (caching 60 detik, throttle 15 detik, fallback lokal PostgreSQL).
