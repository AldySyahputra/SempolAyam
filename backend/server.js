// backend/server.js (FINAL SCRIPT)

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

// 📚 Import Routes
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import productRoutes from './routes/productRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

// ⚙️ Import Konfigurasi
// ✅ PERBAIKAN: Import Default Export. Sekarang dinamai 'dbPool' (objek koneksi Pool)
import dbPool from './config/db.js';

dotenv.config();
const app = express();

// 🧩 Konversi __dirname (karena ES Modules tidak punya bawaan)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Buat folder "uploads" otomatis jika belum ada
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
  console.log('📁 Folder uploads dibuat otomatis.');
}

// 🧠 Middleware dasar
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🖼️ Akses folder uploads secara publik
app.use('/uploads', express.static(uploadsDir));

// 🛠️ Panggil fungsi koneksi database (Wajib)
// ❌ HAPUS: Baris pemanggilan koneksi DIBUANG karena 'dbPool' sudah berupa objek koneksi.
// dbPool.default(); // Baris ini dan pemanggilan fungsi lainnya dihapus!

// 🔍 Cek Koneksi Database (Opsional, hanya untuk verifikasi)
dbPool
  .getConnection()
  .then((connection) => {
    console.log('✅ Koneksi Database Berhasil!');
    connection.release(); // Lepaskan koneksi setelah cek
  })
  .catch((err) => {
    console.error('❌ Koneksi Database GAGAL:', err.message);
    // Pertimbangkan process.exit(1) di sini jika koneksi sangat krusial
  });

// 🔄 Routes utama
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/products', productRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/orders', orderRoutes);

// 🔍 Tes koneksi server
app.get('/', (req, res) => {
  res.send('🚀 Server running successfully ✅');
});

// 🚀 Jalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server berjalan di port ${PORT}`));

// 🛠️ Middleware untuk error handling (TARUH PALING AKHIR)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Terjadi kesalahan server!',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
});
