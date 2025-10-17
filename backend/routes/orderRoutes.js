// backend/routes/orderRoutes.js (FINAL)

import express from 'express';
const router = express.Router();
// ✅ PASTIKAN ANDA MENGGUNAKAN IMPORT * AS orderController (Import semua fungsi controller)
import * as orderController from '../controllers/orderController.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

// Rute untuk MEMBUAT pesanan baru (Checkout)
router.post('/', verifyToken, orderController.createOrder); // Menggunakan orderController.createOrder

// Rute untuk mendapatkan riwayat pesanan pengguna yang sedang login
router.get('/user', verifyToken, orderController.getUserOrders);

// Rute-rute Admin
router.get('/', verifyToken, isAdmin, orderController.getAllOrders);
router.put('/:id/status', verifyToken, isAdmin, orderController.updateOrderStatus);

export default router; // Export default
