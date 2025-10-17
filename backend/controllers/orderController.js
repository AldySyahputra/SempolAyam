// backend/controllers/orderController.js

import db from '../config/db.js';

// Fungsi bantuan untuk mengambil detail item pesanan
const fetchOrderItems = async (connection, order) => {
  const itemsQuery = `
            SELECT oi.*, p.name AS product_name, p.image AS product_image
            FROM order_items oi
            JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = ?
        `;
  const [items] = await connection.query(itemsQuery, [order.order_id]);

  return {
    ...order,
    items: items.map((item) => ({
      id: item.id,
      name: item.product_name,
      image: item.product_image,
      quantity: item.quantity,
      price: item.price,
    })),
  };
};

/**
 * Membuat pesanan baru, item pesanan, dan MENGURANGI STOK PRODUK (Transaction).
 */
export const createOrder = async (req, res) => {
  const { shipping_address, shipping_method, payment_method, total_amount, items } = req.body;
  const user_id = req.user.id;

  if (!items || items.length === 0 || !user_id || !shipping_address || !total_amount) {
    return res.status(400).json({ message: 'Data pesanan tidak lengkap.' });
  }

  // 🔔 START TIMER: Mulai mengukur waktu pemrosesan
  const startTime = Date.now();

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    // 1. Insert ke tabel orders
    const orderSql = `INSERT INTO orders (user_id, total, status, shipping_address, shipping_method, payment_method) VALUES (?, ?, 'pending', ?, ?, ?)`;
    const orderValues = [user_id, total_amount, shipping_address, shipping_method, payment_method];
    const [orderResult] = await connection.query(orderSql, orderValues);
    const orderId = orderResult.insertId;

    if (!orderId) {
      throw new Error('Gagal mendapatkan ID order baru.');
    }

    // 2. Ambil stok produk yang relevan dalam satu query dan kunci barisnya
    const productIds = items.map((item) => item.product_id);
    const stockCheckSql = `SELECT id, stock FROM products WHERE id IN (?) FOR UPDATE`;
    const [stockResults] = await connection.query(stockCheckSql, [productIds]);
    const productStocks = new Map(stockResults.map((p) => [p.id, p.stock]));

    // 3. Validasi stok di sisi aplikasi dan siapkan data untuk batch insert/update
    const orderItemValues = [];
    const updateStockQueries = [];

    for (const item of items) {
      const { product_id, quantity, price } = item;
      const currentStock = productStocks.get(product_id);

      if (currentStock === undefined) {
        throw new Error(`Produk ID ${product_id} tidak ditemukan.`);
      }
      if (currentStock < quantity) {
        throw new Error(`Stok produk "${product_id}" tidak cukup. Tersisa: ${currentStock}`);
      }

      orderItemValues.push([orderId, product_id, quantity, price]);
      updateStockQueries.push(`UPDATE products SET stock = stock - ${quantity} WHERE id = ${product_id}`);
    }

    // 4. Batch Insert ke order_items
    const itemInsertSql = `INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?`;
    await connection.query(itemInsertSql, [orderItemValues]);

    // 5. Batch Update Stok
    await Promise.all(updateStockQueries.map((query) => connection.query(query)));

    // 6. Commit transaksi
    await connection.commit();

    // 🔔 END TIMER: Log waktu pemrosesan
    const processingTime = Date.now() - startTime;
    console.log(`✅ PESANAN ${orderId} SELESAI dalam ${processingTime}ms`);

    res.status(201).json({ message: 'Pesanan berhasil dibuat dan stok produk telah dikurangi!', orderId: orderId });
  } catch (transactionError) {
    console.error('❌ Error dalam transaksi:', transactionError.message || transactionError);
    if (connection) {
      await connection.rollback();
    }
    res.status(500).json({ message: transactionError.message || 'Gagal membuat pesanan. Terjadi kesalahan transaksi.' });
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

/**
 * Mengambil semua riwayat pesanan untuk pengguna yang sedang login.
 */
export const getUserOrders = async (req, res) => {
  console.log('➡️ Memulai getUserOrders untuk user ID:', req.user.id);
  const userId = req.user.id;
  let connection;
  try {
    connection = await db.getConnection();
    const ordersQuery = 'SELECT id AS order_id, total, status, shipping_method, payment_method, created_at, shipping_address FROM orders WHERE user_id = ? ORDER BY created_at DESC';
    const [orders] = await connection.query(ordersQuery, [userId]);

    console.log('✅ Data orders mentah (getUserOrders):', orders.length, 'pesanan ditemukan.');

    if (orders.length === 0) {
      console.log('↩️ Mengirim respons kosong untuk getUserOrders.');
      return res.json([]);
    }

    const ordersWithItems = await Promise.all(orders.map((order) => fetchOrderItems(connection, order)));
    console.log('✅ Data orders dengan item (getUserOrders):', ordersWithItems.length, 'pesanan.');
    res.json(ordersWithItems);
  } catch (error) {
    console.error('❌ Error fetching user orders:', error);
    return res.status(500).json({ message: 'Gagal memproses detail pesanan.' });
  } finally {
    if (connection) {
      connection.release();
    }
    console.log('⬅️ Selesai getUserOrders.');
  }
};

/**
 * Mengambil SEMUA pesanan (Hanya untuk Admin).
 */
export const getAllOrders = async (req, res) => {
  console.log('➡️ Memulai getAllOrders untuk Admin');
  let connection;
  try {
    connection = await db.getConnection();
    const ordersQuery = `
            SELECT o.id AS order_id, o.total, o.status, o.shipping_method, o.payment_method, o.created_at, o.shipping_address, u.name AS user_name, u.email AS user_email
            FROM orders o
            JOIN users u ON o.user_id = u.id
            ORDER BY o.created_at DESC
        `;
    const [orders] = await connection.query(ordersQuery);

    console.log('✅ Data orders mentah (getAllOrders):', orders.length, 'pesanan ditemukan.');

    if (orders.length === 0) {
      console.log('↩️ Mengirim respons kosong untuk getAllOrders.');
      return res.json([]);
    }

    const ordersWithItems = await Promise.all(orders.map((order) => fetchOrderItems(connection, order)));
    console.log('✅ Data orders dengan item (getAllOrders):', ordersWithItems.length, 'pesanan.');
    res.json(ordersWithItems);
  } catch (error) {
    console.error('❌ Error fetching all orders:', error);
    return res.status(500).json({ message: 'Gagal memproses detail item pesanan untuk admin.' });
  } finally {
    if (connection) {
      connection.release();
    }
    console.log('⬅️ Selesai getAllOrders.');
  }
};

/**
 * Memperbarui status pesanan (Hanya untuk Admin).
 */
export const updateOrderStatus = (req, res) => {
  const orderId = req.params.id;
  const { status } = req.body;

  const validStatuses = ['pending', 'processing', 'completed', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Status yang dimasukkan tidak valid.' });
  }

  if (!orderId) {
    return res.status(400).json({ message: 'ID pesanan tidak ditemukan.' });
  }

  console.log(`➡️ Memulai updateOrderStatus untuk Order ID: ${orderId} ke status: ${status}`);
  const sql = 'UPDATE orders SET status = ? WHERE id = ?';
  db.query(sql, [status, orderId], (err, result) => {
    if (err) {
      console.error('❌ Error updating order status:', err);
      return res.status(500).json({ message: 'Gagal memperbarui status pesanan di database.' });
    }

    if (result.affectedRows === 0) {
      console.warn(`⚠️ Order ID ${orderId} tidak ditemukan untuk diperbarui.`);
      return res.status(404).json({ message: `Pesanan dengan ID ${orderId} tidak ditemukan.` });
    }

    console.log(`✅ Status Order ID ${orderId} berhasil diperbarui menjadi ${status}. Affected Rows: ${result.affectedRows}`);
    res.json({ message: 'Status pesanan berhasil diperbarui.', orderId: orderId, newStatus: status });
  });
};
