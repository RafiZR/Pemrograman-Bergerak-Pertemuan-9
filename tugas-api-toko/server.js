const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

// --- KEAMANAN: CORS Protection ---
// Hanya izinkan request dari Aplikasi Ionic (Port 8100)
const corsOptions = {
  origin: 'http://localhost:8100',
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(bodyParser.json());

// --- SIMULASI DATABASE ---
// Data Dummy Barang Toko
let dataBarang = [
  { id: 1, nama_barang: 'Beras 5kg', harga: 65000 },
  { id: 2, nama_barang: 'Minyak Goreng 2L', harga: 35000 },
  { id: 3, nama_barang: 'Gula Pasir 1kg', harga: 15000 }
];

// --- ENDPOINT GET: Ambil Semua Barang ---
app.get('/api/barang', (req, res) => {
  console.log('✅ GET /api/barang - Data barang diminta');
  res.json(dataBarang);
});

// --- ENDPOINT POST: Tambah Barang Baru ---
app.post('/api/barang', (req, res) => {
  const barangBaru = req.body;
  
  // Validasi input
  if (!barangBaru.nama_barang || !barangBaru.harga) {
    return res.status(400).json({ 
      pesan: 'Gagal', 
      error: 'Nama barang dan harga harus diisi!' 
    });
  }

  // Generate ID unik
  barangBaru.id = Date.now();
  
  // Simpan ke array
  dataBarang.push(barangBaru);
  
  console.log('✅ POST /api/barang - Barang baru ditambahkan:', barangBaru);
  
  res.status(201).json({ 
    pesan: 'Sukses menambah barang', 
    data: barangBaru 
  });
});

// --- JALANKAN SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server Toko berjalan di http://localhost:${PORT}`);
  console.log(`📦 Jumlah barang saat ini: ${dataBarang.length}`);
});