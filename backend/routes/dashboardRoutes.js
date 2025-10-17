// backend/routes/dashboardRoutes.js
import express from 'express';
import db from '../config/db.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// 📊 Statistik utama
router.get('/stats', verifyToken, isAdmin, async (req, res) => {
  try {
    const [[{ total_users }]] = await db.query('SELECT COUNT(*) AS total_users FROM users');
    const [[{ total_products }]] = await db.query('SELECT COUNT(*) AS total_products FROM products');
    const [[{ total_orders }]] = await db.query('SELECT COUNT(*) AS total_orders FROM orders');

    res.json({
      users: total_users,
      products: total_products,
      orders: total_orders,
    });
  } catch (err) {
    console.error('Dashboard Error:', err);
    res.status(500).json({ message: 'Gagal mengambil data dashboard' });
  }
});

// 📈 Data penjualan per bulan (fix kolom total_amount → total)
router.get('/sales', verifyToken, isAdmin, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        DATE_FORMAT(created_at, '%M %Y') AS month,
        SUM(total) AS total_sales
      FROM orders
      GROUP BY DATE_FORMAT(created_at, '%Y-%m')
      ORDER BY MIN(created_at) ASC
    `);

    res.json(rows);
  } catch (err) {
    console.error('Sales Chart Error:', err);
    res.status(500).json({ message: 'Gagal mengambil data penjualan' });
  }
});

// 💰 Data pendapatan per bulan
router.get('/earnings', verifyToken, isAdmin, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        DATE_FORMAT(created_at, '%M %Y') AS month,
        SUM(total) AS total_earnings
      FROM orders
      GROUP BY DATE_FORMAT(created_at, '%Y-%m')
      ORDER BY MIN(created_at) ASC
    `);
    res.json(rows);
  } catch (err) {
    console.error('Earnings Chart Error:', err);
    res.status(500).json({ message: 'Gagal mengambil data pendapatan' });
  }
});

export default router;
