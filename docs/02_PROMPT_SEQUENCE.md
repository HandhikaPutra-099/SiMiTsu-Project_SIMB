# Prompt Sequence — SiMiTsu Redesign di Antigravity

Gunakan prompt ini **satu per satu**, bukan sekaligus. Tiap prompt dibuat sebagai satu pekerjaan kecil agar perubahan mudah ditinjau dan pemakaian kuota lebih terkendali.

---

## Prompt 0 — Audit dan rencana (WAJIB PERTAMA, read-only)

```text
Baca AGENTS.md, README.md, docs/01_MASTER_REDESIGN_BRIEF.md, docs/03_PROJECT_HANDOFF.md, package.json, prisma/schema.prisma, prisma.config.ts, seluruh struktur src/, server/, serta file konfigurasi styling.

Saya ingin redesign visual dan UX SiMiTsu dengan https://levisweb.net/ sebagai referensi editorial. Gunakan referensi hanya untuk prinsip: headline kuat, section bernomor, variasi layout, penggunaan visual, whitespace, dan informasi ringkas berbentuk daftar. Jangan meniru brand, copywriting, aset, atau layout persis.

TUGAS SAAT INI HANYA AUDIT. JANGAN UBAH, BUAT, HAPUS, ATAU FORMAT FILE APA PUN. JANGAN INSTALL PACKAGE.

Periksa kondisi aktual project dan laporkan:
1. Peta route dan komponen untuk Beranda, Gempa Terkini, Peta, Riwayat, Penyebab, Simulasi, dan Mitigasi.
2. Fungsi yang harus dipertahankan beserta file sumbernya.
3. Data flow frontend -> Express API -> Prisma -> PostgreSQL, termasuk integrasi BMKG.
4. Bagian UI yang repetitif, monoton, terlalu padat teks, atau kurang memiliki hierarki.
5. Usulan design system dan komposisi layout baru berdasarkan master brief.
6. Daftar file yang akan disentuh per fase.
7. Risiko regresi dan checklist pengujian.

Jangan berasumsi bahwa nama file menggambarkan perilakunya. Baca implementasi aktual. Jangan mengusulkan migrasi framework atau penghapusan fitur. Akhiri dengan rencana bertahap yang hemat perubahan dan tunggu persetujuan saya.
```

## Prompt 1 — Design system, navigasi, dan hero

Jalankan setelah rencana Prompt 0 disetujui.

```text
Implementasikan FASE 1 dari rencana redesign: design system global, Navbar, dan Hero Beranda saja.

Baca ulang docs/01_MASTER_REDESIGN_BRIEF.md dan AGENTS.md. Pertahankan React/Vite, Tailwind CSS v4, React Router, Geist Variable, dan dependency yang sudah terpasang.

Tujuan visual: editorial, tegas, profesional, punya whitespace, punya variasi skala tipografi, dan tidak seperti dashboard template. Ambil inspirasi dari hierarki dan ritme LevisWeb, tetapi buat identitas SiMiTsu sendiri.

Batas pekerjaan:
- Ubah hanya file global style/token, Navbar, Hero, dan file kecil yang benar-benar diperlukan.
- Jangan ubah logic data, API, database, simulator, peta, riwayat, atau halaman gempa.
- Pertahankan semua label/link navigasi dan perilaku desktop/mobile.
- Jangan gunakan gradient/glow/card/pill secara berlebihan.
- Copy hero harus pendek, konkret, berbahasa Indonesia, dan sesuai identitas edukasi tsunami.
- Pertahankan metrik yang sudah disetujui dalam AGENTS.md. Jangan mengarang angka.
- Pastikan kontras dan keyboard focus baik serta hormati prefers-reduced-motion.

Sebelum mengedit, sebutkan file yang akan diubah. Setelah implementasi, jalankan build dan lint. Laporkan file berubah, hasil tes, dan hal yang belum diverifikasi. Perbarui docs/03_PROJECT_HANDOFF.md dengan status FASE 1. Jangan lanjut ke fase berikutnya.
```

## Prompt 2 — Section edukasi Beranda

```text
Implementasikan FASE 2: redesign section edukasi Beranda (Penyebab, penjelasan perjalanan gelombang, Simulasi, dan Mitigasi) sesuai master brief.

PENTING: pertahankan semua logika dan interaksi yang telah ada. Jangan mengganti simulator menjadi gambar statis atau demo palsu. Jangan menghapus kontrol, state, kalkulasi, timeline/fase, output, atau visualisasi simulator. Jangan mengubah data/rumus tanpa alasan teknis dan persetujuan.

Arah UX:
- Penyebab: 4 topik muncul sebagai ringkasan visual yang singkat. Detail ilmiah tetap tersedia lewat accordion/modal/detail view yang aksesibel.
- Perjalanan gelombang: utamakan diagram/penampang/urutan visual, jangan menumpuk tiga paragraf.
- Simulator: jadikan interaksi dan output nyata sebagai fokus, dengan label kontrol yang jelas untuk orang awam.
- Mitigasi: tindakan keselamatan paling penting harus langsung terlihat. Rincian checklist dapat ditata sebagai langkah bernomor atau kelompok sebelum/saat/setelah.
- Uraian panjang dipindahkan ke detail yang memang relevan, bukan dihapus.

Jangan membuat semua section memakai pola card yang sama. Gunakan daftar, komposisi split, diagram, angka, dan visual secara proporsional. Jangan menambah library.

Sesudah selesai, uji seluruh kontrol simulator, anchor navigasi, responsive layout, build, dan lint. Perbarui docs/03_PROJECT_HANDOFF.md. Jangan lanjut ke halaman internal.
```

## Prompt 3 — Halaman Gempa, Peta, dan Riwayat

```text
Implementasikan FASE 3: redesign halaman /gempa, /peta, dan /riwayat dengan visual yang konsisten dengan design system baru.

Jangan mengubah kontrak API, struktur respons, skema database, Prisma migration, atau mekanisme pengambilan data BMKG kecuali ditemukan bug nyata yang harus dilaporkan dan disetujui terlebih dahulu.

Gempa Terkini:
- Bedakan gempa terbaru, gempa dirasakan, dan daftar M5.0+ sesuai data yang benar-benar tersedia.
- Magnitudo, waktu, lokasi, kedalaman, koordinat, keterangan, timestamp pembaruan, serta sumber BMKG harus tetap jelas.
- Gunakan bahasa awam untuk definisi teknis seperti intensitas/MMI.
- Kondisi loading, error, cache/stale, dan data kosong harus jelas.
- Jangan menyebut halaman SiMiTsu sebagai kanal peringatan resmi.

Peta:
- Jadikan peta fokus utama.
- Pertahankan Leaflet, layer, filter, marker, popup, kontrol, dan lifecycle cleanup.
- Jangan menyebut layer statis sebagai data live.

Riwayat:
- Pertahankan pencarian, filter, sorting, detail event, dan sumber data dari backend/Prisma.
- Buat tabel responsif atau list/card pada layar kecil.

Jangan membuat ulang aplikasi dari nol. Hindari placeholder dan data hard-coded. Jalankan build/lint dan lakukan uji manual untuk setiap interaksi. Perbarui docs/03_PROJECT_HANDOFF.md. Jangan lanjut ke fase QA sebelum melaporkan hasil.
```

## Prompt 4 — Audit konten dan pengurangan teks

```text
Lakukan audit UX writing seluruh halaman SiMiTsu setelah redesign.

Tujuan: menghilangkan paragraf yang repetitif/bertele-tele, bukan menghilangkan kedalaman materi.

Aturan:
- Hero dan pengantar: satu pesan utama, maksimal 1–2 kalimat pendek.
- Kartu: ringkasan 1–2 kalimat.
- Gunakan 3–5 bullet jika informasi bisa dipindai sebagai daftar.
- Definisi teknis dan penjelasan faktor yang kompleks tetap tersedia melalui detail/accordion/modal.
- Jangan menyembunyikan instruksi evakuasi, peringatan keselamatan, sumber data, timestamp, atau batasan informasi.
- Hindari kalimat generik/marketing yang tidak memberi informasi.
- Jangan mengubah angka, klaim ilmiah, data historis, atau atribusi sumber. Tandai klaim yang tidak jelas sumbernya untuk ditinjau, jangan mengarang pengganti.

Berikan daftar teks yang dipangkas/digabung sebelum mengubahnya. Setelah disetujui, lakukan revisi kecil. Pastikan semua konten penting masih dapat ditemukan. Perbarui docs/03_PROJECT_HANDOFF.md.
```

## Prompt 5 — QA regresi dan dokumentasi handoff

```text
Lakukan QA akhir untuk redesign SiMiTsu. Jangan menambah fitur baru.

Uji dan laporkan:
1. `npm run build`.
2. `npm run lint`.
3. Route /, /gempa, /peta, /riwayat.
4. Navigasi desktop/mobile dan anchor section.
5. Seluruh kontrol simulator, kalkulasi, timeline/fase, output, dan visualisasi.
6. Peta Leaflet: load, layer, filter, marker, popup, zoom/pan, cleanup ketika berpindah route.
7. Riwayat: data dari API, pencarian, filter, sorting, detail modal.
8. Gempa: loading, latest, felt, M5+, refresh/cache, timestamp, source attribution, error state.
9. API /api/health, /api/tsunami-events, /api/earthquakes.
10. Responsive desktop/tablet/mobile, keyboard focus, contrast, prefers-reduced-motion.
11. Pastikan .env tidak diubah, tidak ditampilkan, dan tidak masuk Git.
12. Pastikan tidak ada migration reset, data seed duplikat, atau data hilang.

Perbaiki hanya bug yang disebabkan oleh perubahan redesign. Jangan menutupi error lama; laporkan secara terpisah. Terakhir, perbarui docs/03_PROJECT_HANDOFF.md dengan status, file berubah, hasil build/lint, hasil tes per fitur, isu tersisa, dan prompt lanjutan yang paling tepat.
```

## Prompt saat akan berhenti / kuota habis

```text
Sebelum sesi ini berhenti, jangan mulai pekerjaan baru. Periksa perubahan yang sudah dibuat dan perbarui docs/03_PROJECT_HANDOFF.md secara lengkap.

Catat:
- Fase terakhir yang selesai dan yang belum selesai.
- File yang dibuat/diubah/dihapus.
- Perilaku/fitur yang sudah diverifikasi dan yang belum dites.
- Output terakhir npm run build dan npm run lint.
- Error yang masih ada beserta konteksnya.
- Keputusan desain/teknis yang sudah disepakati.
- Pekerjaan paling kecil dan aman untuk sesi berikutnya.
- Prompt lanjutan siap salin untuk melanjutkan tepat dari status ini.

Jangan menulis password, isi .env, token, atau credential apa pun ke dokumen.
```

## Prompt untuk akun/sesi baru

```text
Kita melanjutkan project SiMiTsu dari workspace lokal yang sudah ada. Jangan membuat project baru dan jangan menginisialisasi database dari nol.

Sebelum melakukan perubahan, baca:
- AGENTS.md
- docs/01_MASTER_REDESIGN_BRIEF.md
- docs/03_PROJECT_HANDOFF.md
- README.md
- package.json

Gunakan bagian "Current State", "Session Log", dan "Next Safe Task" di dokumen handoff sebagai sumber konteks terbaru. Verifikasi kondisi file/branch saat ini sebelum menganggap status dokumen masih akurat.

Jangan mengulang pekerjaan yang sudah selesai. Jangan reset PostgreSQL, menghapus migration, mengubah .env, atau menimpa perubahan lokal tanpa persetujuan. Mulai hanya dari "Next Safe Task" dan laporkan rencana singkat sebelum mengedit.
```
