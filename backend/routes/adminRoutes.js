// backend/routes/orderRoutes.js (FINAL)

import express from 'express';
const router = express.Router();

// ✅ Kunci perbaikan error [object Undefined]: Import semua fungsi sebagai object
import * as orderController from '../controllers/orderController.js';
import * as adminController from '../controllers/adminController.js'; // Import adminController
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

// Rute-rute Admin (untuk Pesanan)
router.get('/orders', verifyToken, isAdmin, orderController.getAllOrders);
router.put('/orders/:id/status', verifyToken, isAdmin, orderController.updateOrderStatus);

// Rute-rute Admin (untuk Pengguna)
router.get('/users', verifyToken, isAdmin, adminController.getUsers);
router.delete('/users/:id', verifyToken, isAdmin, adminController.deleteUser);

export default router;
