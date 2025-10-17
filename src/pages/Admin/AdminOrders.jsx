// src/pages/Admin/AdminOrders.jsx

import React, { useEffect, useState } from 'react';
import { FaBox, FaUser, FaClock, FaCheckCircle, FaShippingFast, FaHourglassHalf, FaTimesCircle } from 'react-icons/fa';
import { useAuth } from '../../Context/AuthContext';
// ❗ UBAH: Gunakan axiosInstance
import axiosInstance from '../../utils/axiosInstance';

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'processing', label: 'Diproses' },
  { value: 'completed', label: 'Selesai' },
  { value: 'cancelled', label: 'Dibatalkan' },
];

const formatPrice = (price) => Number(price).toLocaleString('id-ID');

const AdminOrders = () => {
  const { token, logout } = useAuth(); // Tambahkan logout untuk penanganan error 403
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    console.log('➡️ Frontend: Memulai fetchOrders di AdminOrders.');
    try {
      // ❗ UBAH: Menggunakan axiosInstance, tidak perlu header Authorization lagi
      const res = await axiosInstance.get('/admin/orders'); // ❗ UBAH: Endpoint menjadi /admin/orders
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders:', err); // Penanganan error 403 (Token/Sesi Habis)
      if (err.response && err.response.status === 403) {
        setError('⚠️ Sesi Anda berakhir atau akses ditolak. Melakukan logout...');
        setTimeout(() => logout(), 1500);
      } else {
        setError('Gagal memuat pesanan. Pastikan backend berjalan dan Anda memiliki akses admin.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    if (!window.confirm(`Ubah status pesanan #${orderId} menjadi "${newStatus}"?`)) return;
    setUpdatingId(orderId);
    console.log(`➡️ Frontend: Mengubah status pesanan #${orderId} menjadi ${newStatus}`);
    try {
      // ❗ UBAH: Menggunakan axiosInstance
      await axiosInstance.put(`/orders/${orderId}/status`, { status: newStatus });
      console.log(`✅ Frontend Admin: Status pesanan #${orderId} berhasil diupdate di backend. Memperbarui state lokal menjadi: ${newStatus}`);
      setOrders((prev) => prev.map((order) => (order.order_id === orderId ? { ...order, status: newStatus } : order)));
    } catch (error) {
      console.error('Update status error:', error);
      alert('Gagal memperbarui status pesanan.');
    } finally {
      setUpdatingId(null);
    }
  };

  useEffect(() => {
    // Pastikan token ada sebelum fetch (meskipun sudah di handle oleh interceptor)
    if (token) {
      console.log('➡️ Frontend: Token ditemukan, memanggil fetchOrders.');
      fetchOrders();
    } else {
      console.log('⚠️ Frontend: Token tidak ditemukan, tidak memanggil fetchOrders.');
    }
  }, [token]); // Tambahkan token sebagai dependency

  const getStatusInfo = (status = 'pending') => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return { label: 'Selesai', class: 'text-green-600', icon: <FaCheckCircle /> };
      case 'processing':
        return { label: 'Diproses', class: 'text-blue-500', icon: <FaHourglassHalf /> };
      case 'cancelled':
        return { label: 'Dibatalkan', class: 'text-red-500', icon: <FaTimesCircle /> };
      case 'pending':
      default:
        return { label: 'Pending', class: 'text-orange-500', icon: <FaClock /> };
    }
  };

  if (loading) return <div className="text-center py-10 text-lg text-primary">Memuat pesanan...</div>;
  if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

  if (orders.length === 0) {
    return (
      <div className="text-center py-20 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <FaBox className="mx-auto text-6xl text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 dark:text-white">Belum Ada Pesanan</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Pesanan dari pelanggan akan muncul di sini.</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-xl sm:text-3xl font-extrabold text-primary mb-6">📦 Manajemen Pesanan</h1>
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        <table className="min-w-full table-auto border-collapse text-sm text-gray-700 dark:text-gray-300">
          <thead className="bg-orange-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 uppercase text-xs">
            <tr>
              <th className="px-3 py-2 text-left">ID</th>
              <th className="px-3 py-2 text-left">Pelanggan</th>
              <th className="px-3 py-2 text-left hidden sm:table-cell">Tanggal</th>
              <th className="px-3 py-2 text-left">Total</th>
              <th className="px-3 py-2 text-left hidden md:table-cell">Metode</th>
              <th className="px-3 py-2 text-left">Status</th>
              <th className="px-3 py-2 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              console.log(`➡️ AdminOrders: Memproses Order ID: ${order.order_id}. Status saat ini: ${order.status}`);
              return (
                <tr key={order.order_id} className="border-b dark:border-gray-700 hover:bg-orange-50 dark:hover:bg-gray-700 transition duration-150">
                  <td className="px-3 py-2 font-semibold text-gray-800 dark:text-white">#{order.order_id}</td>
                  <td className="px-3 py-2 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <FaUser className="text-primary" /> {order.user_name}
                  </td>
                  <td className="px-3 py-2 text-gray-600 dark:text-gray-400 hidden sm:table-cell">{new Date(order.created_at).toLocaleDateString('id-ID')}</td>
                  <td className="px-3 py-2 font-bold text-green-600 dark:text-green-400">Rp {formatPrice(order.total)}</td>
                  <td className="px-3 py-2 text-gray-700 dark:text-gray-300 hidden md:table-cell">{order.payment_method}</td>
                  <td className="px-3 py-2 flex items-center gap-1 text-sm">
                    {getStatusInfo(order.status).icon}
                    <span className={`capitalize font-semibold ${getStatusInfo(order.status).class}`}>{getStatusInfo(order.status).label}</span>
                  </td>
                  <td className="px-3 py-2">
                    <select
                      disabled={updatingId === order.order_id}
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.order_id, e.target.value)}
                      className="border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 focus:ring-primary focus:border-primary w-full p-1"
                    >
                      {statusOptions.map((status) => (
                        <option key={status.value} value={status.value}>
                          {status.label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ❗ PENTING: Pertahankan export default untuk kompatibilitas dengan App.jsx (image_2d65c5.png)
export default AdminOrders;
