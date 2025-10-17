import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaBox, FaUsers, FaClipboardList, FaSignOutAlt, FaCrown, FaTimes } from 'react-icons/fa'; // Menambahkan FaCrown dan FaTimes

// Terima props isSidebarOpen dan setIsSidebarOpen
const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // 💡 Lebih baik menggunakan logout dari AuthContext jika ada
    localStorage.clear();
    navigate('/login');
    // Tutup sidebar setelah logout di mobile
    if (setIsSidebarOpen) setIsSidebarOpen(false);
  };

  // Fungsi untuk mendapatkan kelas styling yang sesuai
  const getLinkClasses = (path) => {
    const isActive = location.pathname === path;

    // Gaya dasar untuk semua link
    const baseClasses = 'flex items-center gap-3 p-3 rounded-lg transition duration-200 ease-in-out';

    // Gaya spesifik (aktif vs non-aktif)
    if (isActive) {
      // 🟢 Item Aktif: Background primer yang lembut dengan teks putih/terang
      return `${baseClasses} bg-primary text-white shadow-md`;
    } else {
      // 🟡 Item Non-Aktif: Teks default, hover dengan background/border halus
      return `${baseClasses} text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary dark:hover:text-primary-light`;
    }
  };

  return (
    // Sidebar responsive classes
    <div className={`fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-5 space-y-8 shadow-2xl min-h-screen flex flex-col justify-between transform transition-transform duration-300 z-50
      ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
      {/* Close button for mobile */}
      <div className="lg:hidden absolute top-4 right-4">
        <button onClick={() => setIsSidebarOpen(false)} className="text-gray-600 dark:text-gray-300 text-2xl">
          <FaTimes />
        </button>
      </div>
      {/* BAGIAN ATAS: LOGO & NAVIGASI */}
      <div>
        {/* LOGO/Judul Admin yang Lebih Menarik */}
        <div className="flex items-center justify-center mb-10 pb-4 border-b border-gray-200 dark:border-gray-700">
          <FaCrown className="text-3xl text-primary mr-3" />
          <h2 className="text-xl font-extrabold text-gray-800 dark:text-white tracking-wide">ADMIN PANEL</h2>
        </div>

        {/* Daftar Menu */}
        <ul className="space-y-2">
          <li>
            <Link to="/admin/dashboard" className={getLinkClasses('/admin/dashboard')} onClick={() => setIsSidebarOpen(false)}>
              <FaTachometerAlt className="text-lg" /> Dashboard
            </Link>
          </li>

          <li>
            <Link to="/admin/products" className={getLinkClasses('/admin/products')} onClick={() => setIsSidebarOpen(false)}>
              <FaBox className="text-lg" /> Manajemen Produk
            </Link>
          </li>

          <li>
            <Link to="/admin/users" className={getLinkClasses('/admin/users')} onClick={() => setIsSidebarOpen(false)}>
              <FaUsers className="text-lg" /> Manajemen Pengguna
            </Link>
          </li>

          <li>
            <Link to="/admin/orders" className={getLinkClasses('/admin/orders')} onClick={() => setIsSidebarOpen(false)}>
              <FaClipboardList className="text-lg" /> Manajemen Pesanan
            </Link>
          </li>
          <li>
            <Link to="/admin/earnings" className={getLinkClasses('/admin/earnings')} onClick={() => setIsSidebarOpen(false)}>
              💰 Laporan Pendapatan
            </Link>
          </li>
        </ul>
      </div>

      {/* BAGIAN BAWAH: LOGOUT */}
      <div className="mt-auto border-t border-gray-200 dark:border-gray-700 pt-5">
        <button onClick={handleLogout} className="w-full flex items-center gap-3 p-3 text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-gray-700 transition duration-200 ease-in-out">
          <FaSignOutAlt className="text-lg" /> Keluar Akun
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
