// src/pages/admin/UsersPage.jsx
import React, { useEffect, useState } from 'react';
// ❗ UBAH: Gunakan axiosInstance
import axiosInstance from '../../utils/axiosInstance';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    console.log('➡️ Frontend: Memulai fetchUsers di UsersPage.');
    try {
      // HAPUS: const token = localStorage.getItem('token'); // axiosInstance akan menangani token
      const res = await axiosInstance.get('/admin/users'); // ❗ UBAH: Endpoint menjadi /admin/users
      setUsers(res.data);
    } catch (err) {
      console.error('Fetch Users Error:', err);
      setError(err.response?.data?.message || 'Gagal memuat data pengguna!');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name, role) => {
    if (role === 'admin') {
      alert('⚠️ Akun admin tidak bisa dihapus!');
      return;
    }

    if (!window.confirm(`Yakin ingin menghapus user "${name}"?`)) return;

    console.log(`➡️ Frontend: Mencoba menghapus user ${name} (ID: ${id})`);
    try {
      // HAPUS: const token = localStorage.getItem('token'); // axiosInstance akan menangani token
      const res = await axiosInstance.delete(`/admin/users/${id}`); // ❗ UBAH: Endpoint menjadi /admin/users/${id}
      alert(res.data.message);
      fetchUsers(); // refresh daftar user
    } catch (err) {
      console.error('Delete Error:', err);
      alert(err.response?.data?.message || 'Gagal menghapus user!');
    }
  };

  useEffect(() => {
    console.log('➡️ Frontend: useEffect di UsersPage terpanggil.');
    const token = localStorage.getItem('token');
    if (token) {
      console.log('➡️ Frontend: Token ditemukan, memanggil fetchUsers.');
      fetchUsers();
    } else {
      console.log('⚠️ Frontend: Token tidak ditemukan, tidak memanggil fetchUsers.');
    }
  }, []);

  if (loading) return <div className="text-center mt-6">Memuat data pengguna...</div>;
  if (error) return <div className="text-center text-red-500 mt-6">{error}</div>;

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold text-primary mb-4">👥 Kelola Pengguna</h1>
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
          <thead className="text-xs text-gray-700 uppercase bg-gray-200 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="p-3">
                Nama
              </th>
              <th scope="col" className="p-3">
                Email
              </th>
              <th scope="col" className="p-3 hidden md:table-cell">
                Nomor HP
              </th>
              <th scope="col" className="p-3 hidden lg:table-cell">
                Alamat
              </th>
              <th scope="col" className="p-3">
                Role
              </th>
              <th scope="col" className="p-3">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="p-3 font-medium text-gray-900 dark:text-white">{u.name}</td>
                <td className="p-3 text-xs">{u.email}</td>
                <td className="p-3 hidden md:table-cell text-xs">{u.phone || '-'}</td>
                <td className="p-3 hidden lg:table-cell text-xs">{u.address || '-'}</td>
                <td className={`p-3 font-semibold text-xs ${u.role === 'admin' ? 'text-green-500' : 'text-gray-600 dark:text-gray-400'}`}>{u.role}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleDelete(u.id, u.name, u.role)}
                    disabled={u.role === 'admin'}
                    className={`p-2 rounded-full transition-colors ${u.role === 'admin' ? 'text-gray-400 cursor-not-allowed bg-gray-100 dark:bg-gray-700' : 'text-red-500 hover:text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    title="Hapus User"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
