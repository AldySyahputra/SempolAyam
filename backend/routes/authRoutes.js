// routes/authRoutes.js
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../config/db.js';

const router = express.Router();

/* ==========================================================
 🧩 REGISTER USER
========================================================== */
router.post('/register', async (req, res) => {
  const { name, email, password, phone, address } = req.body;

  if (!name || !email || !password) return res.status(400).json({ message: 'Nama, email, dan password wajib diisi!' });

  try {
    // Cek apakah email sudah digunakan
    const [existingUser] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUser.length > 0) {
      return res.status(400).json({ message: 'Email sudah terdaftar!' });
    }

    // Enkripsi password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Simpan user baru ke database
    await db.query('INSERT INTO users (name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, ?)', [name, email, hashedPassword, phone || null, address || null, 'user']);

    res.status(201).json({ message: 'Registrasi berhasil!' });
  } catch (err) {
    console.error('Register Error:', err);
    res.status(500).json({ message: 'Server error saat registrasi!' });
  }
});

/* ==========================================================
 🔑 LOGIN USER / ADMIN
========================================================== */
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Isi email dan password!' });

  try {
    // Cari user berdasarkan email
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(400).json({ message: 'Email tidak ditemukan!' });

    const user = rows[0];

    // Bandingkan password dengan hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Password salah!' });

    // Buat token JWT (berisi id, email, dan role)
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'secretkey', { expiresIn: '1d' });

    res.json({
      message: 'Login berhasil!',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ message: 'Server error saat login!' });
  }
});

/* ==========================================================
 👑 OPTIONAL: Endpoint untuk membuat Admin baru (manual)
========================================================== */
router.post('/create-admin', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) return res.status(400).json({ message: 'Email sudah digunakan!' });

    const hashed = await bcrypt.hash(password, 10);
    await db.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [name, email, hashed, 'admin']);

    res.json({ message: 'Admin berhasil dibuat!' });
  } catch (err) {
    console.error('Create Admin Error:', err);
    res.status(500).json({ message: 'Gagal membuat admin!' });
  }
});

export default router;
