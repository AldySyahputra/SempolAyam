import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

const ProtectedRoute = ({ allowedRoles = ['user', 'admin'], children }) => {
  // Asumsi: useAuth() mengembalikan user (object), isAuthenticated (boolean), dan isLoading (boolean)
  const { user, isAuthenticated, isLoading } = useAuth();

  // 1. Loading State: Menunggu hingga status otentikasi selesai dimuat
  if (isLoading) {
    return <div className="flex justify-center items-center h-screen text-lg text-primary dark:text-white">Memuat...</div>;
  }

  // 2. Authentication Check: Redirect jika belum login
  if (!isAuthenticated) {
    // Redirect ke /login jika tidak terotentikasi
    return <Navigate to="/login" replace />;
  }

  // 3. Authorization Check (Role):
  // Kita menggunakan user?.role untuk menangani kasus user=null/undefined secara aman,
  // meskipun seharusnya user sudah ada pada titik ini karena isAuthenticated = true.
  // Jika user.role undefined/null, allowedRoles.includes() akan mengembalikan false.
  if (!allowedRoles.includes(user?.role)) {
    // Redirect ke Homepage jika role user (misal: 'user') tidak ada dalam allowedRoles (misal: ['admin'])
    // Ini bagus untuk melindungi rute admin.
    console.warn(`Akses ditolak: User dengan role '${user?.role}' mencoba mengakses rute terlarang.`);
    return <Navigate to="/" replace />;
  }

  // 4. Success: Render halaman tujuan
  return children;
};

export default ProtectedRoute;
