// src/middleware/auth.js

import jwt from 'jsonwebtoken';
// import dotenv from 'dotenv'; // Jika Anda menggunakan variabel environment

// dotenv.config(); // Jika Anda perlu memuat variabel env di sini
const JWT_SECRET = process.env.JWT_SECRET || 'your_default_secret_key'; // Pastikan secret ada

/**
 * Middleware untuk memverifikasi token JWT.
 */
export const verifyToken = (req, res, next) => {
  // Menggunakan 'export const'
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Akses ditolak. Token tidak ditemukan atau format salah.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    // Menambahkan user ID dan role ke request untuk digunakan controller
    req.userId = decoded.id;
    req.role = decoded.role;
    next();
  } catch (error) {
    console.error('JWT Error:', error.message);
    return res.status(403).json({ message: 'Token tidak valid atau kedaluwarsa.' });
  }
};

/**
 * Middleware untuk mengecek peran (role) pengguna adalah 'admin'.
 */
export const isAdmin = (req, res, next) => {
  // Menggunakan 'export const'
  // Asumsikan req.role sudah ditambahkan oleh verifyToken
  if (req.role === 'admin') {
    next();
  } else {
    return res.status(403).json({ message: 'Akses terlarang. Diperlukan peran admin.' });
  }
};

// Tidak perlu module.exports lagi
// module.exports = { verifyToken, isAdmin };
