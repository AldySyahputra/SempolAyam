// backend/middleware/authMiddleware.js (Pastikan Anda menggunakan nama file ini)

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

// Menggunakan variabel env, jika tidak ada, gunakan default 'secretkey'
// Pastikan JWT_SECRET di .env Anda adalah kunci yang sama saat token dibuat saat login/register.
const JWT_SECRET = process.env.JWT_SECRET || 'secretkey';

// -----------------------------------------------------
// ✅ 1. Verifikasi Token (Digunakan untuk semua rute terproteksi, termasuk Checkout)
// -----------------------------------------------------
export const verifyToken = (req, res, next) => {
    // Pastikan pengambilan token konsisten dengan standar 'Bearer <token>'
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Token tidak ditemukan. Silakan login kembali.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        // KRUSIAL: Simpan payload (id, role, dll.) ke req.user.
        req.user = decoded;

        console.log('✅ User decoded:', decoded.id, 'Role:', decoded.role);
        next();
    } catch (err) {
        console.error('❌ JWT Error:', err.message);
        // Tangkap error jika token tidak valid/kadaluwarsa (403 Forbidden)
        return res.status(403).json({ message: 'Token tidak valid atau kadaluwarsa! Akses ditolak.' });
    }
};

// -----------------------------------------------------
// ✅ 2. Verifikasi Role Admin (Diubah namanya menjadi isAdmin)
// -----------------------------------------------------
export const isAdmin = (req, res, next) => {
    // Memeriksa apakah req.user sudah disetel oleh verifyToken dan role adalah 'admin'
    // Pemeriksaan req.user diperlukan jika middleware ini dipanggil sebelum verifyToken,
    // tetapi dalam router.js Anda, ini dipastikan selalu dipanggil setelah verifyToken.
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Akses ditolak! Anda bukan Administrator.' });
    }
    next();
};

// Pastikan Anda mengekspor kedua fungsi ini:
// Jika file ini bernama 'authMiddleware.js', maka di orderRoutes.js,
// Anda harus mengubah import menjadi:
// import { verifyToken, isAdmin } from '../middleware/authMiddleware.js'; 
// (atau sesuaikan jalur file jika struktur folder berbeda).