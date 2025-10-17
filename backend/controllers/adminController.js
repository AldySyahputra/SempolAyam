// backend/controllers/adminController.js (FINAL SCRIPT)

// Import model User (Asumsikan Anda memiliki model User yang sudah terdefinisi)
// import User from '../models/User.js'; // Contoh
import db from '../config/db.js';

// Contoh: Mengambil semua user untuk halaman Admin
export const getUsers = async (req, res) => {
  console.log('➡️ Memulai getUsers untuk Admin');
  try {
    // Logika database: Mengambil semua data pengguna
    const [users] = await db.query('SELECT id, name, email, phone, address, role FROM users');

    console.log('✅ Data users mentah (getUsers):', users.length, 'pengguna ditemukan.');

    res.status(200).json(users);
  } catch (error) {
    console.error('❌ Error saat mengambil data pengguna:', error);
    res.status(500).json({ message: 'Gagal mengambil data pengguna.', error: error.message });
  }
};

// Fungsi untuk menghapus user (Hanya Admin)
export const deleteUser = async (req, res) => {
  console.log('➡️ Memulai deleteUser untuk user ID:', req.params.id);
  const { id } = req.params;
  const adminId = req.user.id; // ID admin yang sedang login

  if (parseInt(id) === adminId) {
    console.log('❌ Admin mencoba menghapus akun sendiri.');
    return res.status(403).json({ message: 'Anda tidak dapat menghapus akun Anda sendiri sebagai admin.' });
  }

  try {
    // Cek apakah user yang akan dihapus adalah admin
    const [userToDelete] = await db.query('SELECT role FROM users WHERE id = ?', [id]);
    if (userToDelete.length === 0) {
      console.log('❌ Pengguna yang akan dihapus tidak ditemukan.');
      return res.status(404).json({ message: 'Pengguna tidak ditemukan.' });
    }
    if (userToDelete[0].role === 'admin') {
      console.log('❌ Admin mencoba menghapus admin lain.');
      return res.status(403).json({ message: 'Tidak dapat menghapus akun admin lain.' });
    }

    const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      console.log('❌ Pengguna tidak ditemukan saat penghapusan.');
      return res.status(404).json({ message: 'Pengguna tidak ditemukan.' });
    }

    console.log(`✅ Pengguna ID ${id} berhasil dihapus.`);
    res.status(200).json({ message: 'Pengguna berhasil dihapus.' });
  } catch (error) {
    console.error('❌ Error saat menghapus pengguna:', error);
    res.status(500).json({ message: 'Gagal menghapus pengguna.', error: error.message });
  }
};

// --- Tambahkan fungsi controller admin lainnya di bawah ini ---

// Contoh fungsi lain yang mungkin dibutuhkan Admin:
export const getAdminStats = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Endpoint Admin Dashboard Stats berhasil diakses.',
    stats: { totalUsers: 50, totalProducts: 120, pendingOrders: 5 },
  });
};

// Ingat: Semua fungsi diekspor menggunakan Named Export (`export const namaFungsi = ...`)
