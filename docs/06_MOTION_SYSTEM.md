# SiMiTsu — Cinematic Scientific Motion System
**Dokumen Arsitektur & Spesifikasi Interaksi**  
**Versi:** 1.0.0 (Fase 6A — Creative Direction, Motion Architecture & Hero Implementation)  
**Status:** Phase 6A Implemented & Verified

---

## 1. Filosofi & Creative Direction: Cinematic Scientific Editorial

Sistem animasi SiMiTsu dirancang bukan sebagai template animasi SaaS umum dengan efek *bouncing* atau *glowing particles* yang berlebihan, melainkan sebagai **pengalaman editorial ilmiah sinematik (Cinematic Scientific Editorial)**.

### Karakteristik Visual:
- **Deep Ocean Atmosphere:** Palet gelap oceanik (`#0a0e1a`, `#111827`, `#1a2234`) dengan aksen sian `#0ea5e9` dan oranye bahaya `#f97316`.
- **Editorial Typography as Visual Structure:** Tipografi Geist Variable dengan masked line reveals bertingkat dan tabular numerals pada data geospasial.
- **Fine Technical Lines:** Garis-garis teknis batimetri dan seismogram berbobot 1px yang terukur dan tenang.
- **One Primary Move per Transition:** Setiap transisi visual memiliki satu aksi dominan yang jelas; elemen pendukung tidak saling berebut fokus.
- **Controlled Stillness:** Konten beristirahat tenang setelah selesai dianimasikan; tidak ada elemen dekoratif yang bergerak tanpa henti.
- **Readability & Safety First:** Informasi mitigasi dan instruksi keselamatan tidak boleh tertunda pemahamannya oleh durasi animasi.

---

## 2. Pembagian Peran Pustaka Animasi

| Pustaka | Peran & Tanggung Jawab | File Konfigurasi |
|---|---|---|
| **GSAP 3 + @gsap/react** | Orkestrasi timeline utama, ScrollTrigger, masked line reveal, penarikan garis teknis SVG, koreografi Hero. | `src/motion/gsapSetup.js` |
| **Motion for React** (`motion`) | Mikrointeraksi taktil tombol (hover, tap), transisi gliding indikator tab navbar (`layoutId`), drawer mobile animasi. | `src/motion/motionVariants.js` |
| **Lenis v1** | Unified smooth scrolling yang terikat sinkron dengan ticker GSAP, interpolasi scroll yang halus tanpa lag. | `src/motion/SmoothScrollProvider.jsx`, `src/motion/lenisContext.js` |

*Aturan ketat:* Tidak boleh ada dua engine animasi yang memanipulasi properti CSS pada elemen DOM yang sama secara bersamaan.

---

## 3. Arsitektur Teknis Motion

### A. GSAP Setup & Easing Standards (`src/motion/gsapSetup.js`)
- `gsap.registerPlugin(ScrollTrigger)` didaftarkan satu kali secara global di sisi browser.
- **Standar Easing:**
  - `MOTION_EASE.editorial = 'power3.out'` — Dekselerasi anggun dengan kecepatan awal yang tegas, khas publikasi editorial modern.
  - `MOTION_EASE.expo = 'expo.out'` — Presisi ilmiah instan untuk transisi data.
  - `MOTION_EASE.smooth = 'power2.inOut'` — Transisi antar-fase yang berimbang.

### B. Lenis + GSAP ScrollTrigger Synchronization (`src/motion/SmoothScrollProvider.jsx`)
Untuk mencegah terjadinya *jitter* atau ketidaksesuaian posisi scroll antara Lenis dan ScrollTrigger:
```javascript
// Lenis scroll event updates ScrollTrigger
instance.on('scroll', ScrollTrigger.update)

// GSAP Ticker drives Lenis RAF loop
const updateTicker = (time) => {
  instance.raf(time * 1000)
}
gsap.ticker.add(updateTicker)
gsap.ticker.lagSmoothing(0)
```
- **Integrasi Leaflet Map:** Kontainer Leaflet map (`/peta`) diberi atribut `data-lenis-prevent` sehingga interaksi zoom menggunakan mouse wheel atau touch drag tidak dibajak oleh Lenis.
- **React 19 Safe State:** Menggunakan primitif `useSyncExternalStore` pada `src/motion/lenisContext.js` untuk mengekspos instance Lenis secara aman tanpa memicu peringatan `react-hooks/set-state-in-effect` atau akses ref pada saat render.

### C. Motion for React Variants (`src/motion/motionVariants.js`)
- `tactileButton`: Respons pegas halus (`stiffness: 450, damping: 25`, translasi `y: -1.5px`) saat hover dan kompresi halus `scale: 0.98` saat tap.
- `navIndicatorSpring`: Transisi layout spring (`stiffness: 400, damping: 32`) untuk pergerakan garis aktif navigasi antar-item.

### D. Reusable Section Heading Reveal (`src/components/motion/SectionHeading.jsx`)
Komponen heading editorial modular dengan ScrollTrigger:
1. **Technical rule expansion:** Garis horizontal 1px mengembang dari `scaleX: 0 -> 1`.
2. **Kicker fade-in:** Nomor section dan kategori meluncur halus.
3. **Masked typography:** Judul `<h2>` berada di dalam kontainer `overflow-hidden` dan bergeser dari `yPercent: 105` ke `0`.
4. **Supporting copy reveal:** Teks penjelasan muncul di akhir urutan.

---

## 4. Koreografi Chapter 01: Hero Section (Subfase 6B.1 — The Oceanic Awakening)

Diimplementasikan pada `src/sections/HeroSection.jsx` dengan tata letak editorial asimetris monumental terinspirasi LevisWeb:
1. **0.00s — Hairline Rule Expansion:** Garis batas teknis gradien mengembang dari kiri (`scaleX: 0 -> 1`, durasi 0.9s).
2. **0.08s — Telemetry Header Bar:** Penanda koordinat geodetik `01 / ARSIP GEODETIK` dan status instrumen live `FEED AKTIF · 0°47'S 119°48'E · INATEWS VERIFIED` muncul sinkron.
3. **0.16s — Monumental Display Typography:**
   - Skala responsif: `text-[clamp(2.75rem,7.5vw,6.5rem)]` dengan leading sangat ketat (`leading-[0.98]`) dan tracking padat (`tracking-[-0.03em]`).
   - Baris 1: `SISTEM MITIGASI` (masked slide up dari bawah garis potong).
   - Baris 2: `TSUNAMI INDONESIA` (masked slide up beraksen sian `#0ea5e9` dengan jeda stagger 0.14s).
   - Padding proteksi `py-1` memastikan font descender (huruf g, y, j) bebas dari clipping.
4. **0.25s — Bathymetric Depth Vectors:** Vektor kontur kedalaman laut (-4200m Palung Sunda, -800m Paparan Benua, 0m Garis Pantai) dan crosshairs teknis memudar halus dengan opasitas 0.10.
5. **0.55s — Asymmetric Copy Reveal:** Kalimat resmi *"Platform edukasi dan simulasi berbasis data."* muncul di kolom kiri (`lg:col-span-7`) dengan tipografi `text-xl sm:text-2xl text-[#cbd5e1]` dan tag instrumen monospaced.
6. **0.68s — Action Cluster:** Kluster tombol aksi di kolom kanan (`lg:col-span-5`):
   - Tombol utama *Mulai Simulasi* (cyan taktil dengan icon Play).
   - Tombol sekunder *Peta Risiko* (surface border dengan icon MapPin).
   - Telemetry link *Pantau Gempa* (arrow translasi halus saat hover).
7. **0.82s — Coordinated Editorial Data Callout Band:**
   - 3 Kolom data terbingkai hairline border tipis dan latar kaca transparan (`bg-[#111827]/60 backdrop-blur-md`).
   - Tiga metrik resmi: `20+` (Tsunami Tercatat), `280K+` (Korban Jiwa), `5` (Zona Risiko*) dengan badge telemetri sumber dan indeks `INDEX 01`–`INDEX 03`.
   - Catatan kaki penjelasan metrik 5 zona vs 4 pita mitigasi tertata rapi di bagian bawah.
8. **Intentional Stillness:** Pasca entrance selesai, seluruh elemen beristirahat statis sempurna tanpa gerakan looping yang mendistraksi pembaca.

---

## 5. Subfase 6B.2: Karusel Perspektif 3D Mitigasi, Interaksi Hover Kartu Global & Identitas Favicon

### A. Karusel Perspektif 3D 7 Langkah Evakuasi (`src/components/motion/EvacuationCarousel3D.jsx`)
Menggantikan daftar vertikal statis pada `MitigationSection.jsx` dengan panggung karusel 3D sinematik:
- **Judul & Progres:** Memuat heading `"Panduan Mitigasi Tsunami"`, indikator progres `01 / 07` – `07 / 07`, serta tombol akses darurat **"Lihat semua langkah"** untuk tampilan daftar penuh seketika.
- **Koreografi Motion for React:**
  - *Desktop ($\ge$ 1024px):* Kartu aktif terpusat (`scale: 1`, `rotateY: 0`, `opacity: 1`); kartu sebelah kiri & kanan tampil miring dalam perspektif (`perspective: 1200px`, `rotateY: ±24deg`, `scale: 0.84`, `opacity: 0.48`) dengan pegas lembut (`stiffness: 260, damping: 28`).
  - *Tablet (768–1023px):* Jarak dan rotasi perspektif terkompresi agar muat proporsional.
  - *Mobile (< 768px):* Satu kartu utama penuh per tampilan tanpa rotasi 3D, mendukung sentuhan swipe horizontal (`touch-pan-y` menjaga scroll vertikal halaman tetap bebas) serta tombol Sebelumnya/Berikutnya.
- **Kontrol & Aksesibilitas:** Mendukung klik tombol Sebelumnya/Berikutnya, klik langsung pada kartu samping yang mengintip, tombol paginasi bernomor `01`–`07`, drag kursor / swipe layar sentuh, serta navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Home`, `End`) tanpa autoplay dan tanpa mengunci fokus/scroll.
- **Ilustrasi Teknis SVG (`src/components/motion/EvacuationStepArtwork.jsx`):** Tujuh ilustrasi vektor bergaya blueprint gelap untuk masing-masing langkah evakuasi (tanpa gambar eksternal maupun emoji).

### B. Interaksi Hover Kartu Global (`.simitsu-card-hover` di `src/index.css`)
Diterapkan seragam pada kartu-kartu utama (`CausesSection`, `MitigationSection`, `SimulatorSection` output tiles, `EarthquakePage`, dan kartu mobile `HistoryPage`):
- **Efek Terukur:** Lift `translateY(-5px)`, skala `1.012`, kontras border sian `rgba(14, 165, 233, 0.45)`, dan bayangan kedalaman dalam durasi `280ms` (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Pergeseran Ikon Pendukung:** Kelas `.simitsu-card-icon` menggeser ikon/badge panah `3px` ke kanan saat kartu di-hover.
- **Perlindungan Perangkat Sentuh & Reduced Motion:** Dibatasi ketat pada `@media (hover: hover) and (pointer: fine)` agar tidak macet saat di-tap pada ponsel, serta dinonaktifkan total pada `@media (prefers-reduced-motion: reduce)`. Tidak diterapkan pada kartu karusel 3D agar transformasi perspektif tidak bentrok.

### C. Penggantian Favicon Vite dengan Logo SiMiTsu (`public/favicon.svg` & `index.html`)
- Mengganti logo bawaan Vite dengan SVG logo SiMiTsu dari `Navbar.jsx` (dua gelombang `#0ea5e9` / `#38bdf8` dan titik sinyal `#f97316` di atas bingkai `#111827`).
- Menambahkan `<meta name="theme-color" content="#0a0e1a" />` dan deskripsi meta halaman pada `index.html` dengan judul `SiMiTsu — Sistem Mitigasi Tsunami Indonesia`.

---

## 6. Kepatuhan Aksesibilitas (WCAG 2.1 AA) & Prefers-Reduced-Motion

- **Deteksi Otomatis:** Utilitas `isReducedMotion()` membaca preferensi sistem operasi pengguna `(prefers-reduced-motion: reduce)`.
- **Perilaku saat Aktif:**
  - `SmoothScrollProvider`: Menonaktifkan inisialisasi Lenis dan menggunakan native browser scroll behavior secara langsung.
  - `HeroSection` & `SectionHeading`: Seluruh timeline GSAP di-bypass, elemen langsung tampil dengan `opacity: 1` dan `transform: none`.
  - `Navbar`: Transisi motion dinonaktifkan (`duration: 0` atau `undefined`).
- **Semantic HTML & Screen Readers:** Tidak ada teks judul yang dipecah menjadi karakter/kata acak di DOM; elemen tetap utuh sebagai teks semantik sehingga ramah bagi screen reader.

---

## 7. Rencana Implementasi Tahap Selanjutnya (Phase 6B Lanjutan)

Sesuai storyboard gerak 5 chapter:
1. **Chapter 02 — Mekanisme Geologis (`CausesSection.jsx`):**
   - Mengintegrasikan `SectionHeading` pada judul section.
   - Penarikan garis batas patahan lempeng tektonik SVG.
   - Menjaga 100% 4 kanvas simulasi fisika tanpa mengubah loop kalkulasi.
2. **Chapter 03 — Dinamika Perjalanan Gelombang:**
   - Animasi jalur gelombang penampang laut scroll-driven (Laut Dalam -> Shoaling -> Amplifikasi Teluk).
   - Koordinasi anotasi kedalaman dan kecepatan.
3. **Chapter 04 — Simulator Dinamika Pantai (`SimulatorSection.jsx`):**
   - Transisi panel parameter dan indikator tahapan aktif simulasi.
   - Tetap menjaga 100% engine kanvas pseudo-3D dan rumus matematis.
4. **Chapter 05 — Protokol Keselamatan & Evakuasi (`MitigationSection.jsx`):**
   - Transisi kronologis Sebelum/Saat/Setelah.
   - Penekanan sekuensial langkah evakuasi mandiri 01–07.
