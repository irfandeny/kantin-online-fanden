// Perhitungan harga di BROWSER, untuk ditampilkan ke pembeli sebelum memesan.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const PAJAK_PERSEN = 0.1; // pajak 10%
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan

// Fungsi untuk menghitung diskon mahasiswa UMM
function hitungDiskonMahasiswa(subtotal) {
  const isMahasiswa = document.getElementById('mahasiswa').checked;
  let diskon = 0;
  
  if (isMahasiswa) {
    // Hitung 10% dari subtotal, dibulatkan ke bawah
    diskon = Math.floor(subtotal * 0.1);
    // Maksimal diskon Rp10.000
    diskon = Math.min(diskon, 10000);
  }
  
  return diskon;
}

// keranjang: [{ id, nama, harga, jumlah }]
function hitungRincianBrowser(keranjang) {
  if (keranjang.length === 0) {
    return { subtotal: 0, pajak: 0, biaya_layanan: 0, total: 0, diskon: 0 };
  }

  const subtotal = keranjang.reduce((jml, item) => jml + item.harga * item.jumlah, 0);
  const diskon = hitungDiskonMahasiswa(subtotal);
  const subtotalSetelahDiskon = subtotal - diskon;
  const pajak = Math.round(subtotalSetelahDiskon * PAJAK_PERSEN);
  const total = subtotalSetelahDiskon + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}