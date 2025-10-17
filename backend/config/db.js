// backend/config/db.js (Pastikan skrip Anda seperti ini)

import mysql from 'mysql2'; // atau 'mysql'
import dotenv from 'dotenv';
dotenv.config();

// Gunakan createPool untuk koneksi transaksi yang stabil
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'semboldb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Mengekspor Pool, yang memiliki metode getConnection
export default pool.promise(); // Jika menggunakan promise (lebih modern)
// ATAU:
// export default pool; // Jika menggunakan callbacks (seperti kode Anda)
