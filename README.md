# SiMiTsu — Sistem Mitigasi Tsunami Indonesia

Aplikasi edukasi mitigasi tsunami berbasis React + Vite. Project ini juga menyediakan halaman **Gempa Terkini** yang membaca Data Terbuka BMKG, serta backend Node.js + Prisma ORM untuk PostgreSQL.

## Arsitektur singkat

- **Frontend:** React + Vite (`src/`).
- **Backend API:** Express (`server/`). React tidak mengakses PostgreSQL secara langsung.
- **Database:** PostgreSQL, diakses dari backend menggunakan Prisma ORM 7.
- **Data BMKG:** server mengambil `autogempa.json` dan `gempaterkini.json`, menyimpan hasil sinkronisasi ke PostgreSQL, dan menyediakan cache database jika BMKG sementara tidak dapat diakses.
- **Arsip tsunami:** dataset historis yang sebelumnya berada di `src/data/tsunamiEvents.js` dimasukkan ke tabel `TsunamiEvent` melalui perintah seed.

## Persiapan

1. Pasang Node.js **22.18+** (atau Node.js 24.11+) dan PostgreSQL.
2. Buat database kosong, misalnya `simitsu_db`.
3. Salin `.env.example` menjadi `.env`, lalu isi `DATABASE_URL` dengan kredensial PostgreSQL milikmu.

Contoh koneksi lokal:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/simitsu_db?schema=public"
PORT=3001
CLIENT_ORIGIN="http://localhost:5173"
VITE_API_BASE_URL=
```

Jangan menggunakan prefix `VITE_` pada `DATABASE_URL`. Kredensial database hanya boleh dibaca backend, bukan dikirim ke browser.

## Instalasi dan setup database

Jalankan dari folder utama project:

```bash
npm install
npm run db:generate
npx prisma migrate dev --name init
npm run db:seed
```

Perintah tersebut akan membuat tabel `TsunamiEvent`, `Earthquake`, dan `DataSync`, lalu memasukkan arsip tsunami historis yang sudah ada ke PostgreSQL.

Untuk melihat isi database secara visual:

```bash
npm run db:studio
```

## Menjalankan aplikasi

Jalankan frontend dan backend sekaligus:

```bash
npm run dev:full
```

Frontend tersedia di `http://localhost:5173` dan backend API di `http://localhost:3001`. Saat development, Vite meneruskan request `/api` ke backend.

Perintah terpisah juga tersedia:

```bash
npm run dev          # hanya frontend
npm run dev:server   # hanya backend API
npm run build        # build frontend untuk production
```

## Endpoint API

- `GET /api/health` — mengecek backend dan koneksi database.
- `GET /api/tsunami-events` — membaca arsip tsunami dari PostgreSQL.
- `GET /api/earthquakes` — membaca data gempa terbaru dan daftar M 5.0+.
- `GET /api/earthquakes?refresh=1` — meminta sinkronisasi ulang ke BMKG. Server menerapkan cache dan jeda refresh untuk menghormati batas akses BMKG.

## Sumber dan batasan data gempa

Data diambil dari portal resmi [Data Terbuka BMKG](https://data.bmkg.go.id/gempabumi/):

- `https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json`
- `https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json`

Portal BMKG mencantumkan batas akses 60 permintaan per menit per IP dan mewajibkan atribusi sumber BMKG. Backend menerapkan cache 60 detik dan pembatasan refresh manual agar tidak meminta data terlalu sering. Halaman gempa ini bersifat edukatif, bukan sistem peringatan dini atau pengganti instruksi resmi BMKG/BPBD.

## Deployment

Frontend dan backend merupakan dua proses berbeda. Jika frontend di-deploy ke Vercel, backend Express dan PostgreSQL harus tetap tersedia melalui hosting backend/database tersendiri (misalnya layanan Node.js dan managed PostgreSQL). Atur:

- `DATABASE_URL` dan `CLIENT_ORIGIN` pada environment backend.
- `VITE_API_BASE_URL` pada environment build frontend ke URL backend.

Jangan pernah memasukkan `DATABASE_URL` ke variabel `VITE_*`.
