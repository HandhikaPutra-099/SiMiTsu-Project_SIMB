# SiMiTsu — Master Redesign Brief

**Tujuan:** merancang ulang presentasi visual dan pengalaman pengguna SiMiTsu dengan LevisWeb sebagai referensi editorial, tanpa mengubah atau menghilangkan fungsi yang sudah berjalan.

**Referensi visual:** https://levisweb.net/

**Prinsip utama:** ambil prinsip hierarki, tipografi, ritme layout, penomoran bagian, dan cara menampilkan informasi dari referensi. Jangan menyalin logo, teks, aset, brand, susunan persis, atau identitas LevisWeb.

---

## 1. Peran dan cara bekerja

Bertindak sebagai senior product designer, UX writer, dan frontend engineer. Prioritaskan kebutuhan masyarakat awam Indonesia yang ingin memahami tsunami, membaca informasi gempa, mempelajari simulasi, dan mengetahui tindakan keselamatan.

Sebelum mengedit file:

1. Baca `AGENTS.md`, `README.md`, `package.json`, `prisma/schema.prisma`, dan struktur `src/` serta `server/`.
2. Periksa implementasi aktual setiap halaman dan fungsi. Jangan menyimpulkan fungsi hanya dari nama file.
3. Jalankan audit singkat dan buat rencana yang menyebutkan file yang akan disentuh, risiko regresi, dan cara pengujiannya.
4. Pada tahap audit pertama, **jangan mengubah kode apa pun**.
5. Jangan mengganti arsitektur atau dependency hanya karena preferensi pribadi.

Jika ada konflik antara dokumen ini dan aturan fungsional di `AGENTS.md`, pertahankan aturan fungsional `AGENTS.md`. Dokumen ini menambahkan arah visual dan editorial, bukan menggantikan requirement produk.

## 2. Identitas visual yang dituju

Buat SiMiTsu terasa seperti **editorial disaster intelligence platform**: perpaduan media informasi kebencanaan, platform edukasi sains, dan alat bantu memahami risiko.

Website harus terasa dirancang dengan sengaja, tidak seperti dashboard template yang seluruh bagiannya berupa kotak seragam.

### Prinsip desain yang diadaptasi dari LevisWeb

- Hero menggunakan satu headline besar dan tegas, disertai penjelasan sangat singkat serta satu atau dua tindakan utama.
- Gunakan penomoran bagian editorial seperti `01 / PEMAHAMAN`, `02 / PROSES`, `03 / SIMULASI` untuk membangun alur.
- Variasikan komposisi setiap section. Campurkan layout split, visual besar, daftar ringkas, diagram, statistik, dan panel data.
- Gunakan daftar poin sebagai format utama untuk informasi yang dapat dipindai cepat.
- Tampilkan visual sebagai bagian dari penjelasan, bukan dekorasi. Visual yang dimaksud dapat berupa peta, potongan penampang, diagram proses, timeline, atau demonstrasi simulator.
- Gunakan whitespace dan perbedaan skala tipografi untuk menciptakan ritme. Tidak semua elemen perlu berada di dalam card.
- Setiap section memiliki satu pekerjaan yang jelas. Hindari mengulang informasi yang sama di hero, kartu, dan paragraf berikutnya.

### Hindari estetika AI-slop

Jangan membuat:

- Gradient cyan/ungu yang dipasang di mana-mana.
- Glow, blur, glassmorphism, dan efek neon sebagai dekorasi default.
- Semua konten dijadikan card rounded dengan bentuk, ukuran, dan jarak yang sama.
- Ikon Lucide di setiap judul hanya agar terlihat ramai.
- Badge, pill, garis dekoratif, dan angka statistik yang tidak menambah makna.
- Paragraf generik seperti “di era digital”, “solusi inovatif”, “platform komprehensif”, atau kalimat promosi yang tidak menjelaskan sesuatu.
- Animasi scroll yang berlebihan, cursor gimmick, atau gerakan yang mengganggu pembacaan.
- Foto stok bencana yang dramatis atau menyesatkan.

Gunakan ikon hanya saat membantu pemahaman atau identifikasi aksi. Warna harus membantu menyampaikan status, bukan sekadar mempercantik.

### Arah warna dan tipografi

Pertahankan karakter dark-ocean SiMiTsu sebagai identitas utama, tetapi ciptakan variasi visual antarseksi agar halaman tidak monoton.

Gunakan token yang sudah ada sebagai titik awal:

- Background: `#0a0e1a`
- Surface: `#111827`
- Secondary surface: `#1a2234`
- Border: `#1e293b`
- Text: `#e2e8f0`
- Muted: `#64748b`
- Cyan/data: `#0ea5e9`
- Orange/warning: `#f97316`
- Danger: `#ef4444`
- Success: `#22c55e`

Boleh mengusulkan panel editorial yang lebih terang atau surface alternatif secara terbatas untuk menciptakan kontras, tetapi jangan mengubah identitas warna tanpa alasan dan jangan menurunkan keterbacaan. Gunakan Geist Variable yang sudah tersedia sebelum menambah font lain.

Gunakan tipografi display yang tegas untuk headline, ukuran body yang nyaman, dan label kecil hanya untuk metadata. Hindari terlalu banyak teks monospace; pakai hanya untuk angka, koordinat, waktu, atau data teknis.

### Bentuk dan spacing

- Tidak semua panel perlu border dan shadow.
- Gunakan radius secukupnya; jangan membuat semua elemen seperti kapsul.
- Buat satu atau dua visual utama per section, bukan dekorasi di setiap sudut.
- Jaga lebar paragraf agar mudah dibaca.
- Layout desktop harus punya komposisi yang jelas; mobile tetap menjadi pengalaman yang dirancang, bukan sekadar hasil stacking.

## 3. Strategi konten: ringkas di permukaan, lengkap saat diminta

Tujuan editorial adalah mengurangi beban baca tanpa menghilangkan kedalaman materi.

### Aturan copywriting

- Judul bagian: idealnya 3–8 kata.
- Kalimat pengantar: 1–2 kalimat.
- Ringkasan kartu: 1–2 kalimat pendek.
- Gunakan 3–5 bullet untuk rincian yang memang cocok dijadikan daftar.
- Hindari mengulang judul dengan kalimat lain yang tidak menambah informasi.
- Gunakan bahasa Indonesia yang sederhana, konkret, dan tidak menggurui.
- Jelaskan istilah teknis saat pertama kali muncul.
- Jangan memotong informasi keselamatan penting demi membuat tampilan pendek.

### Progressive disclosure

Informasi umum ditampilkan langsung. Informasi teknis yang panjang dapat diletakkan di:

- `Pelajari detail` / `Lihat penjelasan` (accordion atau disclosure yang aksesibel).
- Modal atau drawer detail jika konten memang perlu dibaca terpisah.
- Tooltip hanya untuk definisi singkat, bukan untuk menyimpan instruksi penting.

Faktor penyebab, mekanisme gelombang, parameter simulasi, dan interpretasi data tetap boleh memiliki uraian detail. Namun ringkasan awalnya harus mudah dipindai. Jangan menyembunyikan instruksi evakuasi atau peringatan keselamatan kritis di dalam accordion.

## 4. Struktur pengalaman yang disarankan

Ini adalah arah, bukan izin untuk menghapus section atau mengganti route yang ada. Audit implementasi sebelum menentukan komposisi akhir.

### Navigasi

Pertahankan fungsi navigasi dan rute yang telah ada. Navigasi harus ringkas, responsif, jelas menunjukkan halaman aktif, serta tetap berfungsi saat berpindah route dan anchor.

Label yang sudah digunakan mencakup Beranda, Gempa Terkini, Penyebab, Simulasi, Peta, Riwayat, dan Mitigasi. Jangan menghilangkan Gempa Terkini.

### Beranda

Bangun alur editorial yang mengantar pengguna dari pemahaman dasar ke tindakan:

1. **Hero:** headline kuat, deskripsi satu kalimat, CTA ke simulasi dan informasi gempa, serta metrik yang memang sudah disetujui di `AGENTS.md`.
2. **Mengapa tsunami perlu dipahami:** satu visual/diagram atau fakta utama; jangan menambah statistik yang belum punya sumber.
3. **Penyebab tsunami:** empat penyebab yang sudah didefinisikan di `AGENTS.md`. Ringkasan singkat di tampilan utama; mekanisme dan detail pendukung dapat dibuka.
4. **Perjalanan gelombang:** gunakan ilustrasi penampang laut dalam hingga pantai, atau komposisi visual lain yang lebih informatif daripada tiga paragraf berturut-turut. Nilai fisika harus tetap diberi label perkiraan/kontekstual.
5. **Simulasi:** area simulator menjadi fokus visual. Pertahankan seluruh kontrol, state, perhitungan, timeline/fase, output, dan visualisasi yang berfungsi.
6. **Mitigasi:** tampilkan instruksi paling penting secara jelas dan cepat dipahami, lalu rincian checklist/penjelasan di bawahnya.

### Gempa Terkini (`/gempa`)

- Jadikan gempa terbaru sebagai fokus visual.
- Tampilkan magnitudo, waktu kejadian, lokasi, kedalaman, koordinat, status/keterangan BMKG, waktu data diambil, dan tautan sumber.
- Pisahkan informasi gempa terbaru, gempa dirasakan, dan daftar M5.0+ sesuai kemampuan data/API yang benar-benar tersedia.
- Jelaskan istilah seperti MMI atau skala intensitas dengan bahasa awam.
- Tampilkan data tidak tersedia, data lama/cache, atau kegagalan jaringan secara jujur. Jangan menyamarkan data lama sebagai data live.
- Jangan memberi label “peringatan resmi” atau “instruksi evakuasi” atas konten SiMiTsu. Cantumkan bahwa peringatan dan arahan resmi harus mengikuti BMKG/BPBD.

### Peta (`/peta`)

- Peta harus menjadi elemen utama, bukan peta kecil di antara banyak card.
- Kontrol layer/filter ditata sebagai panel yang tidak menutupi area penting.
- Legenda harus mudah dipahami. Status data statis/ilustratif/live harus jelas.
- Pertahankan Leaflet, seluruh layer/filter, interaksi marker, popup, dan perilaku map yang telah ada.

### Riwayat (`/riwayat`)

- Prioritaskan pencarian dan filter yang berguna.
- Sajikan hasil dengan hirarki yang mudah dipindai.
- Desktop boleh memakai tabel jika keterbacaan baik; mobile harus punya pola responsif yang layak.
- Pertahankan modal/detail event, sorting, filter, dan sumber data.

### Footer

Gunakan footer yang ringkas: identitas, navigasi utama, sumber/atribusi, dan disclaimer edukatif. Jangan membuat daftar tautan dekoratif yang tidak berfungsi.

## 5. Fungsi yang wajib dipertahankan

**Jangan mengubah perilaku sistem hanya demi mengejar desain.** Tampilan boleh direstrukturisasi, tetapi kontrak data, logic, dan interaksi harus tetap bekerja.

Baseline arsitektur yang diketahui:

- React + Vite.
- JavaScript/JSX sebagai bahasa aplikasi frontend; jangan migrasi framework.
- Tailwind CSS v4.
- React Router.
- Lucide React.
- Backend Node.js + Express.
- PostgreSQL melalui Prisma ORM; frontend tidak boleh mengakses PostgreSQL secara langsung.
- API lokal memakai port `3001`; Vite memakai port `5173` pada development.

Fungsi penting yang perlu diaudit dan dipertahankan:

- Route `/`, `/gempa`, `/peta`, `/riwayat`.
- Navigasi desktop dan mobile serta anchor section.
- Simulator tsunami: kontrol input, state, kalkulasi, fase/timeline, hasil, serta visualisasi.
- Peta Leaflet: inisialisasi lifecycle-safe, layer, filter, marker, popup, dan cleanup.
- Riwayat tsunami: data dari API backend/Prisma, pencarian, filter tahun/penyebab, sorting, detail event.
- API health: `GET /api/health`.
- API arsip: `GET /api/tsunami-events`.
- API gempa: `GET /api/earthquakes` dan mekanisme refresh/cache yang sudah ada.
- Integrasi data BMKG dan atribusi sumber.
- Prisma schema, migration, seed, serta tabel yang sudah ada.

Jangan menghapus atau mengganti fitur yang telah ada tanpa persetujuan. Jangan menghapus tabel, mengubah identitas ID, menjalankan reset database, atau men-seed ulang secara membabi buta. Jangan mengganti API BMKG dengan data contoh.

### Keamanan

- Jangan membuka, menampilkan, menyalin, atau mengubah password dalam `.env`.
- Jangan mengubah `DATABASE_URL` dan jangan memindahkannya ke variabel `VITE_`.
- Jangan meng-commit `.env`, kredensial, atau file rahasia.
- Jangan menambahkan dependency baru tanpa alasan dan persetujuan.
- Jangan menjalankan command destruktif seperti `prisma migrate reset`, `db push --accept-data-loss`, atau menghapus folder data/database.

## 6. Cara implementasi bertahap

Jangan redesign seluruh aplikasi dalam satu operasi besar. Ikuti `02_PROMPT_SEQUENCE.md`.

Urutan:

1. Audit read-only dan rencana perubahan.
2. Bangun design system dan redesign Navbar + Hero.
3. Redesign section edukasi Beranda.
4. Redesign halaman Gempa, Peta, dan Riwayat.
5. Audit konten, responsivitas, aksesibilitas, serta regresi fungsi.

Setelah setiap fase:

- Ringkas file yang diubah.
- Sebutkan fungsi yang diuji.
- Jalankan `npm run build` dan `npm run lint` bila perubahan memungkinkan.
- Perbaiki error yang berasal dari perubahan saat itu.
- Ambil screenshot/preview desktop dan mobile bila fitur browser tersedia.
- Perbarui `docs/03_PROJECT_HANDOFF.md`.
- Jangan melanjutkan fase berikutnya tanpa melaporkan status dan risiko.

## 7. Definition of done

Redesign dianggap selesai hanya jika:

- Website tidak lagi terlihat seperti kumpulan card seragam.
- Ada hierarki tipografi dan ritme editorial yang jelas.
- Teks utama dapat dipindai cepat; detail teknis tetap tersedia.
- Tidak ada kalimat placeholder atau copy generik yang tidak bermakna.
- Desktop, tablet, dan mobile berfungsi.
- Semua route, anchor, filter, modal, simulator, peta, API, dan koneksi database tetap berjalan.
- Build dan lint lolos, atau sisa kegagalannya dijelaskan secara akurat dan tidak disembunyikan.
- Status data BMKG dan disclaimer edukatif tetap jelas.
- Tidak ada credential atau `.env` yang masuk ke Git.

**Instruksi penutup untuk agent:** jangan mulai coding sebelum audit dan rencana disetujui. Kerjakan secara bertahap, minimalkan konsumsi token, dan jangan mengarang bahwa fungsi berhasil jika belum benar-benar diuji.
