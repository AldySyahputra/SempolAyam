// src/pages/Profile/ProfileComponents.jsx (FINAL SCRIPT)

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../Context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { FaShoppingCart, FaClipboardList, FaCheckCircle, FaTimesCircle, FaHourglassHalf, FaShippingFast, FaUserEdit, FaLock } from 'react-icons/fa';

const formatPrice = (price) => Number(price).toLocaleString('id-ID');

// ====================================================================
// 🔹 PROFILE UPDATE FORM
// ====================================================================
export const ProfileUpdateForm = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      // Endpoint PUT /users/profile (sudah benar)
      const res = await axiosInstance.put('/users/profile', formData);
      updateUser(res.data.user);
      setMessage('✅ Profil berhasil diperbarui!');
    } catch (err) {
      console.error(err);
      setMessage('❌ Gagal memperbarui profil.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center gap-2">
        <FaUserEdit /> Edit Profil
      </h2>
      {message && <p className={`p-3 rounded mb-4 ${message.startsWith('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} dark:text-white dark:bg-opacity-20`}>{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium dark:text-gray-300">Email</label>
          <input type="email" name="email" value={formData.email} readOnly className="w-full p-2 border rounded-md bg-gray-200 text-gray-500 dark:bg-gray-900" />
        </div>
        <div>
          <label className="block text-sm font-medium dark:text-gray-300">Nama</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700" />
        </div>
        <div>
          <label className="block text-sm font-medium dark:text-gray-300">Nomor HP</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700" />
        </div>
        <div>
          <label className="block text-sm font-medium dark:text-gray-300">Alamat</label>
          <textarea name="address" value={formData.address} onChange={handleChange} rows="3" className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700" />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary-dark transition disabled:opacity-50">
          {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </form>
    </>
  );
};

// ====================================================================
// 🔹 PASSWORD CHANGE FORM
// ====================================================================
export const PasswordChangeForm = () => {
  const { logout } = useAuth();
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setPasswords({ ...passwords, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (passwords.newPassword.length < 6) {
      setMessage('❌ Password baru minimal 6 karakter.');
      setLoading(false);
      return;
    }
    if (passwords.newPassword !== passwords.confirmNewPassword) {
      setMessage('❌ Konfirmasi password tidak cocok.');
      setLoading(false);
      return;
    }

    try {
      // Endpoint PUT /users/change-password (sudah benar)
      await axiosInstance.put('/users/change-password', passwords);
      setMessage('✅ Password berhasil diubah! Anda akan logout otomatis.');
      setTimeout(() => logout(), 2000);
    } catch (err) {
      console.error(err); // Menangkap pesan error spesifik dari backend
      const errMsg = err.response?.data?.message || 'Gagal mengubah password. Pastikan password lama benar.';
      setMessage('❌ ' + errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center gap-2">
        <FaLock /> Ubah Password
      </h2>
      {message && <p className={`p-3 rounded mb-4 ${message.startsWith('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} dark:text-white dark:bg-opacity-20`}>{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium dark:text-gray-300">Password Lama</label>
          <input type="password" name="currentPassword" value={passwords.currentPassword} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700" />
        </div>
        <div>
          <label className="block text-sm font-medium dark:text-gray-300">Password Baru</label>
          <input type="password" name="newPassword" value={passwords.newPassword} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700" />
        </div>
        <div>
          <label className="block text-sm font-medium dark:text-gray-300">Konfirmasi Password Baru</label>
          <input type="password" name="confirmNewPassword" value={passwords.confirmNewPassword} onChange={handleChange} className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700" />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary-dark transition disabled:opacity-50">
          {loading ? 'Memproses...' : 'Ubah Password'}
        </button>
      </form>
    </>
  );
};

// ====================================================================
// 🔹 ORDER HISTORY (RIWAYAT PESANAN USER)
// ====================================================================
export const OrderHistory = () => {
  const { logout, token } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // Endpoint GET /orders/user (sudah benar)
        const res = await axiosInstance.get('/orders/user'); // Memastikan data pesanan dari backend disimpan
        setOrders(res.data);
        setError('');
      } catch (err) {
        console.error('Error fetching user orders:', err);
        if (err.response && err.response.status === 403) {
          setError('⚠️ Sesi Anda berakhir. Silakan login kembali.');
          setTimeout(() => logout(), 1500);
        } else {
          setError('❌ Gagal memuat riwayat pesanan. Cek koneksi server.');
        }
      } finally {
        setLoading(false);
      }
    };
    if (token) {
      fetchOrders();
    }
  }, [token, logout]); // Menyesuaikan status dari backend (english) ke UI (indonesia)

  const getStatusInfo = (status = 'pending') => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return { label: 'Selesai', class: 'bg-green-100 text-green-700', icon: <FaCheckCircle /> };
      case 'processing':
        return { label: 'Diproses', class: 'bg-blue-100 text-blue-700', icon: <FaHourglassHalf /> };
      case 'cancelled':
        return { label: 'Dibatalkan', class: 'bg-red-100 text-red-700', icon: <FaTimesCircle /> };
      case 'pending':
      default:
        return { label: 'Pending', class: 'bg-yellow-100 text-yellow-700', icon: <FaClipboardList /> };
    }
  };

  if (loading) return <div className="text-center py-8 text-primary">Memuat...</div>;
  if (error) return <div className="text-center text-red-500 py-8">{error}</div>;

  if (orders.length === 0)
    return (
      <div className="text-center py-10 bg-gray-50 rounded-lg dark:bg-gray-700 dark:text-gray-200">
        <FaShoppingCart className="mx-auto text-5xl text-gray-400 mb-4" />
        <h2 className="text-xl font-semibold">Belum ada pesanan.</h2>
        <button onClick={() => navigate('/produk')} className="mt-4 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition">
          Belanja Sekarang
        </button>
      </div>
    );

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-4 dark:text-white flex items-center gap-2">
        <FaClipboardList /> Riwayat Pesanan
      </h2>
      {orders.map((order) => {
        console.log(`➡️ Frontend User Profile: Memproses Order ID: ${order.order_id}, Status: ${order.status}`);
        const statusInfo = getStatusInfo(order.status);
        return (
          <div key={order.order_id} className="p-4 border rounded-lg shadow-sm flex flex-col sm:flex-row justify-between dark:bg-gray-800 dark:border-gray-700">
            <div>
              <h3 className="font-bold text-primary dark:text-white">
                <FaClipboardList className="inline mr-1" /> Order #{order.order_id}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">Total: **Rp {formatPrice(order.total)}**</p>
              <p className="text-gray-500 dark:text-gray-400">{order.items.length} produk</p>
              <p className="text-gray-500 text-xs mt-1">Tanggal: {new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              <div className="mt-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 mb-2">
                    <img src={`/backend/uploads/${item.image}`} alt={item.name} className="w-16 h-16 object-cover rounded-md border dark:border-gray-600" />
                    <div>
                      <p className="font-medium dark:text-white">{item.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {item.quantity} x Rp {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 sm:mt-0 flex flex-col items-start sm:items-end">
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${statusInfo.class}`}>
                {statusInfo.icon}
                {statusInfo.label}
              </span>
              <p className="text-xs text-gray-400 mt-2">Metode Bayar: {order.payment_method}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OrderHistory;
