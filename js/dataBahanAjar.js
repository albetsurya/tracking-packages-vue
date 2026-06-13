var upbjjList = ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"];

var kategoriList = ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"];

var pengirimanList = [
  { kode: "REG", nama: "Reguler (3-5 hari)" },
  { kode: "EXP", nama: "Ekspres (1-2 hari)" }
];

var paketData = [
  {
    kode: "PAKET-UT-001",
    nama: "PAKET IPS Dasar",
    isi: ["EKMA4116", "EKMA4115"],
    harga: 120000
  },
  {
    kode: "PAKET-UT-002",
    nama: "PAKET IPA Dasar",
    isi: ["BIOL4201", "FISIP4001"],
    harga: 140000
  }
];

var stokData = [
  {
    kode: "EKMA4116",
    judul: "Pengantar Manajemen",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A3",
    harga: 65000,
    qty: 28,
    safety: 20,
    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
  },
  {
    kode: "EKMA4115",
    judul: "Pengantar Akuntansi",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A4",
    harga: 60000,
    qty: 7,
    safety: 15,
    catatanHTML: "<strong>Cover baru</strong>"
  },
  {
    kode: "BIOL4201",
    judul: "Biologi Umum (Praktikum)",
    kategori: "Praktikum",
    upbjj: "Surabaya",
    lokasiRak: "R3-B2",
    harga: 80000,
    qty: 12,
    safety: 10,
    catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
  },
  {
    kode: "FISIP4001",
    judul: "Dasar-Dasar Sosiologi",
    kategori: "MK Pilihan",
    upbjj: "Makassar",
    lokasiRak: "R2-C1",
    harga: 55000,
    qty: 2,
    safety: 8,
    catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
  },
  {
    kode: "ESPA4227",
    judul: "Ekonomi Pembangunan",
    kategori: "MK Pilihan",
    upbjj: "Padang",
    lokasiRak: "R2-D1",
    harga: 70000,
    qty: 0,
    safety: 10,
    catatanHTML: "Stok <strong>habis</strong>, segera reorder"
  },
  {
    kode: "MKDU4110",
    judul: "Bahasa Indonesia",
    kategori: "MK Wajib",
    upbjj: "Denpasar",
    lokasiRak: "R1-E2",
    harga: 45000,
    qty: 35,
    safety: 15,
    catatanHTML: "<em>Edisi revisi 2023</em>"
  }
];

var trackingData = {
  "DO2025-001": {
    nim: "123456789",
    nama: "Rina Wulandari",
    status: "Dalam Perjalanan",
    ekspedisi: "REG",
    tanggalKirim: "2025-08-25",
    paket: "PAKET-UT-001",
    total: 120000,
    perjalanan: [
      { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
      { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
      { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
    ]
  },
  "DO2025-002": {
    nim: "987654321",
    nama: "Budi Santoso",
    status: "Terkirim",
    ekspedisi: "EXP",
    tanggalKirim: "2025-08-27",
    paket: "PAKET-UT-002",
    total: 140000,
    perjalanan: [
      { waktu: "2025-08-27 09:00:00", keterangan: "Penerimaan di Loket: SURABAYA" },
      { waktu: "2025-08-27 15:30:00", keterangan: "Tiba di Hub: SURABAYA" },
      { waktu: "2025-08-28 10:00:00", keterangan: "Paket diterima oleh penerima" }
    ]
  }
};
