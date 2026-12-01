export const beforeSteps = [
  {
    id: 1,
    title: "Kenali Jalur Evakuasi",
    desc: "Ketahui jalur evakuasi resmi dan lokasi Tempat Evakuasi Sementara (TES) atau dataran tinggi terdekat yang telah dipetakan BPBD setempat."
  },
  {
    id: 2,
    title: "Buat Rencana Keluarga",
    desc: "Sepakati titik temu darurat dan nomor kontak anggota keluarga jika jaringan telekomunikasi terganggu saat bencana."
  },
  {
    id: 3,
    title: "Siapkan Tas Darurat (Go Bag)",
    desc: "Sediakan tas siaga bencana berisi kebutuhan pokok untuk bertahan 72 jam pertama di lokasi yang mudah dijangkau saat darurat."
  }
];

export const duringSteps = [
  {
    id: 1,
    title: "Evakuasi Segera saat Gempa Kuat/Lama di Pesisir",
    desc: "Jika merasakan guncangan gempa kuat atau berlangsung lama (>20 detik) di kawasan pantai, segera evakuasi ke tempat tinggi tanpa menunggu peringatan resmi."
  },
  {
    id: 2,
    title: "Jauhi Pantai, Muara, dan Sungai",
    desc: "Segera tinggalkan bibir pantai, teluk, muara, dan aliran sungai. Gelombang tsunami dapat merambat masuk ke daratan melalui aliran sungai dengan kecepatan tinggi."
  },
  {
    id: 3,
    title: "Ikuti Arahan Resmi dan Otoritas Lokal",
    desc: "Patuhi rambu evakuasi dan instruksi dari BPBD, BMKG, atau tim SAR setempat. Gunakan akses jalan kaki atau berlari jika terjadi kemacetan lalu lintas."
  }
];

export const afterSteps = [
  {
    id: 1,
    title: "Tunggu Hingga Otoritas Menyatakan Aman",
    desc: "Tetap berada di titik aman hingga ada pernyataan resmi dari BMKG atau BPBD bahwa ancaman tsunami berakhir. Gelombang tsunami adalah serangkaian gelombang, dan gelombang berikutnya bisa jauh lebih besar."
  },
  {
    id: 2,
    title: "Waspadai Bahaya Lanjutan",
    desc: "Perhatikan runtuhan bangunan, tiang listrik roboh, kebocoran gas, kabel listrik terbuka, dan pencemaran sumber air minum pasca genangan surut."
  },
  {
    id: 3,
    title: "Gunakan Informasi Resmi Sebelum Kembali",
    desc: "Hanya gunakan kanal informasi resmi pemerintah untuk pembaruan status keselamatan dan instruksi pemulihan sebelum memutuskan kembali ke hunian."
  }
];

export const riskZones = [
  {
    id: "red",
    name: "Zona Merah — Bahaya Tinggi",
    color: "#ef4444",
    badgeColor: "bg-red-500/10 text-red-400 border-red-500/20",
    coverage: "Pesisir terdepan berelevasi rendah dan berbatasan langsung dengan laut.*",
    items: [
      "Evakuasi SEGERA saat guncangan gempa kuat/lama terasa atau muncul tanda alami tsunami",
      "Tidak menunggu sirine peringatan dini atau konfirmasi resmi",
      "Jangan kembali ke zona ini sebelum otoritas berwenang menyatakan aman",
      "Rute evakuasi: bergerak cepat menjauhi garis pantai menuju dataran tinggi terdekat"
    ]
  },
  {
    id: "orange",
    name: "Zona Oranye — Bahaya Menengah",
    color: "#f97316",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    coverage: "Kawasan transisi pesisir dengan potensi limpasan dan genangan gelombang.*",
    items: [
      "Siapkan tas darurat (Go Bag) tanpa menunda langkah penyelamatan diri",
      "Pantau perkembangan informasi resmi peringatan dini dari BMKG dan BPBD",
      "Kenali jalur evakuasi vertikal (TES) atau rute darurat terdekat",
      "Lakukan evakuasi mandiri terencana saat arahan siaga diaktifkan"
    ]
  },
  {
    id: "yellow",
    name: "Zona Kuning — Waspada",
    color: "#f59e0b",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    coverage: "Daratan penyangga dengan potensi dampak sekunder atau gelombang ekstrem.*",
    items: [
      "Tetap siaga dan ikuti terus pembaruan informasi dari saluran resmi",
      "Jangan mendekati pesisir atau muara sungai saat status peringatan aktif",
      "Bantu koordinasi dan tertibkan akses jalan bagi warga yang mengevakuasi diri",
      "Pastikan jalur evakuasi lingkungan tidak terhalang kendaraan"
    ]
  },
  {
    id: "green",
    name: "Zona Hijau — Relatif Aman",
    color: "#22c55e",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    coverage: "Dataran tinggi atau zona aman di luar jangkauan rendaman tsunami.*",
    items: [
      "Area titik kumpul utama (assembly point) dan lokasi posko pengungsian",
      "Dukung pertolongan pertama, logistik, dan pendataan warga terdampak",
      "Koordinasi teratur bersama tim SAR gabungan, BPBD, dan aparat relawan",
      "Tetap waspada terhadap risiko gempa susulan terhadap kelayakan struktur bangunan"
    ]
  }
];

export const riskZonesDisclaimer =
  "Klasifikasi zona risiko di atas disajikan sebagai panduan edukasi umum. Penetapan zona bahaya, batas elevasi, serta radius aman yang pasti dan mengikat wajib mengacu pada peta bahaya tsunami resmi yang diterbitkan oleh BPBD setempat.";

export const evacuationSteps = [
  {
    step: 1,
    title: "Kenali Tanda Alam",
    desc: "Guncangan kuat >20 detik, air laut surut mendadak, atau gemuruh dari laut: segera evakuasi menjauhi pantai tanpa menunggu sirine."
  },
  {
    step: 2,
    title: "Jangan Panik & Segera Bergerak",
    desc: "Bawa tas darurat yang siap dijangkau tanpa menunda evakuasi. Matikan kompor/listrik bila sempat, lalu segera evakuasi dengan berjalan cepat atau berlari."
  },
  {
    step: 3,
    title: "Menuju Dataran Tinggi Sesuai Jalur Setempat",
    desc: "Ikuti rambu jalur evakuasi resmi BPBD menuju bukit atau Tempat Evakuasi Sementara (TES) terdekat."
  },
  {
    step: 4,
    title: "Jauhi Muara & Aliran Sungai",
    desc: "Jauhi bibir pantai, muara, dan sempadan sungai. Gelombang tsunami dapat melaju deras menyusuri aliran sungai jauh ke daratan."
  },
  {
    step: 5,
    title: "Tunggu Hingga Otoritas Menyatakan Aman",
    desc: "Tetap di tempat aman. Gelombang tsunami datang berulang dan gelombang berikutnya dapat lebih tinggi. Tunggu pernyataan aman resmi BMKG/BPBD."
  },
  {
    step: 6,
    title: "Komunikasi & Informasi Resmi",
    desc: "Gunakan SMS/chat untuk menghemat baterai ponsel. Pantau radio/kanal resmi dan hubungi BNPB (117) jika membutuhkan evakuasi medis."
  },
  {
    step: 7,
    title: "Kembali Hanya Setelah Ada Izin",
    desc: "Kembali ke rumah hanya setelah otoritas mengizinkan. Waspadai struktur retak, kabel listrik terbuka, dan pencemaran air bersih."
  }
];
