import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import db from '../config/db.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// 📁 Pastikan folder 'uploads' ada
const uploadDir = path.resolve('uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// 🔧 Konfigurasi multer untuk upload gambar
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // max 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.test(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Hanya gambar (jpg, jpeg, png, webp) yang diperbolehkan!'));
    }
  },
});

// 🟢 GET semua produk
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error('❌ Error get products:', err);
    res.status(500).json({ message: 'Gagal mengambil data produk' });
  }
});

// 🟢 GET produk berdasarkan ID (untuk ProductDetail)
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error('❌ Error get product by ID:', err);
    res.status(500).json({ message: 'Gagal mengambil detail produk' });
  }
});

// 🟢 POST tambah produk (Hanya Admin)
router.post('/', verifyToken, isAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, price, stock, description } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!name || !price || !stock) {
      return res.status(400).json({ message: 'Nama, harga, dan stok wajib diisi!' });
    }

    await db.query('INSERT INTO products (name, price, stock, description, image) VALUES (?, ?, ?, ?, ?)', [name, price, stock, description || '', image]);

    res.json({ message: 'Produk berhasil ditambahkan!' });
  } catch (err) {
    console.error('❌ Error tambah produk:', err);
    res.status(500).json({ message: 'Gagal menambah produk' });
  }
});

// 🟡 PUT edit produk (Hanya Admin)
router.put('/:id', verifyToken, isAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, price, stock, description } = req.body;
    const id = req.params.id;

    // Ambil data lama untuk hapus gambar lama (jika ada)
    const [oldData] = await db.query('SELECT image FROM products WHERE id = ?', [id]);
    let image = oldData[0]?.image;

    if (req.file) {
      if (image) fs.unlinkSync(path.join(uploadDir, image)); // hapus file lama
      image = req.file.filename;
    }

    await db.query('UPDATE products SET name=?, price=?, stock=?, description=?, image=? WHERE id=?', [name, price, stock, description || '', image, id]);

    res.json({ message: 'Produk berhasil diperbarui!' });
  } catch (err) {
    console.error('❌ Error edit produk:', err);
    res.status(500).json({ message: 'Gagal memperbarui produk' });
  }
});

// 🔴 DELETE produk (Hanya Admin)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const id = req.params.id;

    // Ambil nama gambar
    const [rows] = await db.query('SELECT image FROM products WHERE id = ?', [id]);
    const image = rows[0]?.image;

    // Hapus produk dari database
    await db.query('DELETE FROM products WHERE id = ?', [id]);

    // Hapus file gambar jika ada
    if (image) {
      const filePath = path.join(uploadDir, image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    res.json({ message: 'Produk berhasil dihapus!' });
  } catch (err) {
    console.error('❌ Error hapus produk:', err);
    res.status(500).json({ message: 'Gagal menghapus produk' });
  }
});

export default router;
