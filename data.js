/* ============================================================
   INI SATU-SATUNYA FILE YANG PERLU KAMU EDIT
   Aturan: ubah hanya tulisan DI DALAM tanda kutip "...".
   Jangan hapus tanda kutip, koma, atau kurung.
   ============================================================ */
const DATA = {

  // ---------- PROFIL ----------
  nama: "Okto",
  jabatan: "Sales Consultant Hyundai",
  cabang: "Hyundai Raden Patah Semarang",
  alamat: "PT. Arjuna Cemerlang Motors, Jl. Raden Patah No. 207-209, Semarang 50122",
  whatsapp: "62895346822226",   // nomor WA diawali 62, tanpa + dan spasi

  // ---------- HALAMAN DEPAN ----------
  judul: "Cari Mobil Hyundai di Semarang? Saya Bantu Sampai Mobil Datang.",
  subjudul: "Konsultasi gratis: pilih tipe, hitung cicilan, jadwalkan test drive.",

  // ---------- CARI MOBIL & E-BROSUR ----------
  // tampilkanHarga: false = harga disembunyikan.
  tampilkanHarga: true,
  catatanHarga: "Harga mengikuti pricelist Hyundai Arjuna Semarang dan dapat berubah sewaktu-waktu.",

  // foto   : nama file yang kamu upload, contoh "neira.jpg"
  // brosur : link PDF (Google Drive). Kosong = tombol "Minta brosur via WA"
  // varian : ["Nama tipe", harga tanpa titik]. "Mulai" dihitung otomatis dari yang termurah.
  mobil: [
    { nama: "Stargazer Cartenz", kategori: "MPV", info: "Keluarga, 7 penumpang.", foto: "cartenz.jpg", brosur: "",
      varian: [["Trend MT", 251400000], ["Trend IVT", 266700000], ["Style MT", 307300000], ["Style IVT", 282300000], ["Smart", 296200000], ["Prime", 320000000]],
      tambahan: "Captain Seat +3,5 jt. HSS (Smart & Prime) +10 jt." },
    { nama: "Stargazer Cartenz X", kategori: "MPV", info: "MPV dengan gaya lebih petualang.", foto: "cartenzx.jpg", brosur: "",
      varian: [["Trend IVT", 382950000], ["Style IVT", 362900000], ["Prime", 397900000]],
      tambahan: "Captain Seat +3,5 jt. Warna premium +3,5 jt." },
    { nama: "Creta", kategori: "SUV", info: "SUV kompak untuk harian.", foto: "creta.jpg", brosur: "",
      varian: [["Active MT", 320000000], ["Trend MT", 353300000], ["Trend IVT", 374850000], ["Style IVT", 421350000], ["Prime IVT", 453400000], ["Alpha IVT", 469900000]],
      tambahan: "Two tone +3 jt. Warna premium +3 jt." },
    { nama: "Creta N Line", kategori: "SUV", info: "Creta berkarakter sporty.", foto: "cretanline.jpg", brosur: "",
      varian: [["Non Turbo", 486500000], ["Turbo", 534700000]],
      tambahan: "Two tone +3 jt. Warna premium +3 jt." },
    { nama: "Santa Fe", kategori: "SUV", info: "SUV besar, ada pilihan hybrid.", foto: "santafe.jpg", brosur: "",
      varian: [["Prime G 2.5", 758000000], ["Calligraphy G 2.5", 847700000], ["HEV Prime", 849900000], ["HEV Calligraphy", 937700000], ["HEV Calligraphy XRT", 955400000]],
      tambahan: "Warna premium +3,5 jt." },
    { nama: "Palisade", kategori: "SUV", info: "SUV premium untuk keluarga.", foto: "palisade.jpg", brosur: "",
      varian: [["Signature", 1162500000], ["Calligraphy", 1349800000], ["Calligraphy AWD", 1438600000]],
      tambahan: "" },
    { nama: "New Staria", kategori: "MPV", info: "MPV premium, kabin sangat lapang.", foto: "staria.jpg", brosur: "",
      varian: [["VIP 1.6T HEV", 1346800000], ["VIP EV", 1528500000]],
      tambahan: "" },
    { nama: "NEIRA EV", kategori: "Listrik", info: "SUV listrik 3 baris.", foto: "neira.jpg", brosur: "",
      varian: [["Essential", 390000000], ["Style", 410000000], ["Prime", 450000000]],
      tambahan: "Captain Seat +5 jt." },
    { nama: "IONIQ 5", kategori: "Listrik", info: "Mobil listrik futuristik.", foto: "ioniq5.jpg", brosur: "",
      varian: [["Prime Standard Range", 811000000], ["Prime Long Range", 853500000], ["Signature Standard Range", 875900000], ["Signature Long Range", 927600000], ["N Line", 1369000000]],
      tambahan: "Two tone +3,5 jt." },
    { nama: "IONIQ 9", kategori: "Listrik", info: "SUV listrik AWD, jarak tempuh 734 km (NEDC).", foto: "ioniq9.jpg", brosur: "",
      varian: [["Calligraphy AWD Swivel Seat", 1553500000], ["Calligraphy AWD Power Seat", 1563500000]],
      tambahan: "" }
  ],

  // ---------- TENTANG HYUNDAI ----------
  tentang: [
    "Hyundai adalah produsen mobil asal Korea Selatan, dengan pabrik perakitan di Cikarang, Jawa Barat.",
    "Pilihannya lengkap: MPV keluarga, SUV, sampai mobil listrik.",
    "Saya bantu dari konsultasi, test drive, pengajuan kredit, sampai serah terima unit."
  ],

  // ---------- PAKET PEMBIAYAAN ----------
  // Isi sesuai program leasing yang berlaku. Jangan tulis angka yang belum pasti.
  paket: [
    { judul: "DP Ringan",       isi: "Cocok kalau ingin dana awal tetap aman. Simulasi DP disesuaikan budget." },
    { judul: "Cicilan Ringan",  isi: "Tenor lebih panjang supaya angsuran bulanan lebih lega." },
    { judul: "Tukar Tambah",    isi: "Mobil lama bisa dinilai dulu untuk menambah DP." }
  ],
  syaratKredit: ["KTP suami/istri", "Kartu Keluarga", "NPWP", "Slip gaji atau bukti usaha", "Rekening koran 3 bulan"]
};
