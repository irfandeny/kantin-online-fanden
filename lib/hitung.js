// Perhitungan harga di SERVER.
// Server selalu menghitung ulang total supaya harga tidak bisa dicurangi dari browser.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const { MENU } = require("../data/menu");

const PERSEN_PAJAK = 0.1; // pajak 10%
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan
const DISKON_MAHASISWA_PERSAN = 0.1; // diskon 10% untuk mahasiswa
const DISKON_MAKSIMAL = 10000; // maksimal diskon Rp10.000

function cariMenu(id) {
  return MENU.find((m) => m.id === Number(id));
}

// items: [{ id, jumlah }]
function hitungRincian(items, isMahasiswa = false) {
  let subtotal = 0;
  for (const item of items) {
    const menu = cariMenu(item.id);
    if (!menu) throw new Error(`Menu dengan id ${item.id} tidak ditemukan`);
    subtotal += menu.harga * item.jumlah;
  }

  // Hitung diskon jika mahasiswa
  let diskon = 0;
  if (isMahasiswa) {
    // Hitung 10% dari subtotal, dibulatkan ke bawah
    diskon = Math.floor(subtotal * DISKON_MAHASISWA_PERSAN);
    // Maksimal diskon Rp10.000
    diskon = Math.min(diskon, DISKON_MAKSIMAL);
  }

  const subtotalSetelahDiskon = subtotal - diskon;
  const pajak = Math.round(subtotalSetelahDiskon * PERSEN_PAJAK);
  const total = subtotalSetelahDiskon + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

module.exports = { hitungRincian, cariMenu };