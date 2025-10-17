// src/components/Navbar/Navbar.jsx

import { useState } from 'react';
// ✅ PERBAIKAN: Mengganti FaTrashAlt dari 'fa' menjadi FaTrash dari 'fa6' untuk kompatibilitas dan menghilangkan error.
// Import FaTrashAlt dari 'fa' DIBUANG.
import { FaCartShopping, FaCaretDown, FaBars, FaXmark, FaHouse, FaCircleInfo, FaPhone, FaRightToBracket, FaUserPlus, FaUtensils, FaMinus, FaPlus, FaTrash } from 'react-icons/fa6';
import { FaSignOutAlt, FaUserCircle, FaTachometerAlt } from 'react-icons/fa';
import { IoMdSearch } from 'react-icons/io';
import { Link, useNavigate } from 'react-router-dom';

import Darkmode from './Darkmode';
import Logo from '../../assets/logo.png';
import { Menu, DropdownLinks } from '../../components/data/Data'; // Asumsi Menu dan DropdownLinks sudah ada
import { useAuth } from '../../Context/AuthContext'; // Asumsi AuthContext sudah ada
import { useCart } from '../../Context/CartContext'; // Asumsi CartContext sudah ada

// 1. Definisikan Menu Dropdown Profil
const ProfileDropdownLinks = [
  {
    id: 1,
    name: 'Dashboard Admin',
    link: '/admin/dashboard',
    icon: <FaTachometerAlt />,
    isAdmin: true, // Marker untuk admin
  },
  {
    id: 2,
    name: 'Profil Saya',
    link: '/profile', // Rute baru untuk semua pengaturan profil
    icon: <FaUserCircle />,
    isAdmin: false,
  }, // Logout akan ditambahkan secara terpisah karena menggunakan fungsi handler
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Hapus state showProfile karena kita akan menggunakan halaman khusus /profile // const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const { cart, totalItems, totalPrice, isCartOpen, setIsCartOpen, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  const isAdmin = user && user.role === 'admin';

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false); // Tutup menu mobile jika logout dari mobile
  }; // Fungsi format harga Indonesia

  const formatPrice = (price) => {
    return Number(price).toLocaleString('id-ID');
  };

  const getMenuIcon = (name) => {
    switch (name) {
      case 'Home':
        return <FaHouse />;
      case 'Tentang Kami':
        return <FaCircleInfo />;
      case 'Contact':
        return <FaPhone />;
      default:
        return null;
    }
  };

  return (
    <div className="shadow-md bg-orange-100 dark:bg-gray-900 dark:text-white duration-200 relative z-40">
      {/* 🔶 Bagian Atas */}
      <div className="py-2">
        <div className="container mx-auto flex justify-between items-center px-4">
          {/* Logo */}
          <Link to="/" className="font-bold text-xl flex gap-2 items-center text-black dark:text-white">
            <img src={Logo} alt="Logo" className="w-10 sm:w-12" />
            <span className="hidden sm:block">Sempol Sedap</span>
          </Link>
          {/* 🔸 Bagian kanan */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* 🔍 Search (Desktop) */}
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="Search..."
                className="w-[200px] group-hover:w-[230px] transition-all duration-300 rounded-full border border-gray-300 px-3 py-1 focus:outline-none focus:border-primary dark:border-gray-500 dark:bg-gray-800 text-black"
              />
              <IoMdSearch className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-500" />
            </div>
            {/* 🛒 Tombol Keranjang/Order */}
            {user && user.role !== 'admin' && (
              <button onClick={() => setIsCartOpen(!isCartOpen)} className="relative bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-2 group">
                <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer" />
                <span className="text-sm font-semibold">{totalItems}</span>
              </button>
            )}
            {/* 🌙 Dark Mode */}
            <Darkmode />
            {/* ☰ Tombol menu mobile */}
            <button className="sm:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FaXmark /> : <FaBars />}
            </button>
            {/* 👤 Auth Dropdown (di desktop) - Dipindahkan ke bagian bawah Navbar Desktop */}
          </div>
        </div>
      </div>
      {/* 🔷 Desktop Navbar (Bagian bawah) */}
      <div className="hidden sm:flex justify-center bg-white dark:bg-gray-900 shadow-inner">
        <ul className="flex items-center gap-6 py-2">
          {Menu.map((data) => (
            <li key={data.id}>
              <Link to={data.link} className="inline-flex items-center gap-2 px-2 hover:text-primary duration-200">
                {getMenuIcon(data.name)}
                {data.name}
              </Link>
            </li>
          ))}
          {/* 🍢 Dropdown Jajanan Favorit --> DIHAPUS */}

          {/* 👤 AUTH BARU (Desktop) - Menggantikan link Login/Register dan Profile/Logout sebelumnya */}
          {!user ? (
            <>
              <li>
                <Link to="/login" className="inline-flex items-center gap-2 px-2 hover:text-primary duration-200">
                  <FaRightToBracket /> Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="inline-flex items-center gap-2 px-2 hover:text-primary duration-200">
                  <FaUserPlus /> Register
                </Link>
              </li>
            </>
          ) : (
            <li className="group relative cursor-pointer">
              <span className="flex items-center gap-[2px] py-2">
                <FaUserCircle className="text-xl mr-1" />
                <span className="font-semibold">{user.name || 'Profil'}</span>
                <FaCaretDown className="transition-all duration-200 group-hover:rotate-180 ml-1" />
              </span>
              <div className="absolute right-0 hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
                <ul>
                  {ProfileDropdownLinks.map((data) => {
                    // Hanya tampilkan Dashboard Admin jika pengguna adalah admin
                    if (data.isAdmin && !isAdmin) return null;

                    return (
                      <li key={data.id}>
                        <Link to={data.link} className="w-full rounded-md p-2 hover:text-white hover:bg-primary flex items-center gap-2">
                          {data.icon}
                          {data.name}
                        </Link>
                      </li>
                    );
                  })}
                  {/* Tombol Logout di dalam dropdown */}
                  <li>
                    <button onClick={handleLogout} className="w-full text-left rounded-md p-2 hover:text-white hover:bg-red-500 flex items-center gap-2">
                      <FaSignOutAlt />
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </li>
          )}
        </ul>
      </div>
      {/* 🔶 Mobile Navbar */}
      <div className={`sm:hidden bg-white dark:bg-gray-900 overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-[500px] py-4' : 'max-h-0'}`}>
        <ul className="flex flex-col gap-1">
          {Menu.map((data) => (
            <li key={data.id}>
              <Link to={data.link} className="px-4 py-3 rounded-lg hover:bg-primary hover:text-white flex items-center gap-3 w-full text-left" onClick={() => setIsOpen(false)}>
                {getMenuIcon(data.name)} <span className="font-medium">{data.name}</span>
              </Link>
            </li>
          ))}
          {/* 🍢 Dropdown Jajanan Favorit (Mobile) --> DIHAPUS */}

          {/* 👤 Auth di mobile (Diperbarui) */}
          {!user ? (
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-1">
              <li>
                <Link to="/login" className="px-4 py-3 rounded-lg hover:bg-primary hover:text-white flex items-center gap-3 w-full text-left" onClick={() => setIsOpen(false)}>
                  <FaRightToBracket /> <span className="font-medium">Login</span>
                </Link>
              </li>
              <li>
                <Link to="/register" className="px-4 py-3 rounded-lg hover:bg-primary hover:text-white flex items-center gap-3 w-full text-left" onClick={() => setIsOpen(false)}>
                  <FaUserPlus /> <span className="font-medium">Register</span>
                </Link>
              </li>
            </div>
          ) : (
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-1">
              {ProfileDropdownLinks.map((data) => {
                if (data.isAdmin && !isAdmin) return null;

                return (
                  <li key={data.id}>
                    <Link to={data.link} className="px-4 py-3 rounded-lg hover:bg-primary hover:text-white flex items-center gap-3 w-full text-left" onClick={() => setIsOpen(false)}>
                      {data.icon} <span className="font-medium">{data.name}</span>
                    </Link>
                  </li>
                );
              })}
              <li>
                <button onClick={handleLogout} className="px-4 py-3 rounded-lg hover:bg-red-500 hover:text-white flex items-center gap-3 w-full text-left">
                  <FaSignOutAlt /> <span className="font-medium">Logout</span>
                </button>
              </li>
            </div>
          )}
        </ul>
      </div>
      {/* ❌ MODAL PROFIL DIHAPUS, DIGANTIKAN DENGAN HALAMAN /PROFILE */}
      {/* 🔷 Modal Profil: Dihapus */}
      {/* 🟢 MODAL KERANJANG MENGAMBANG (TIDAK BERUBAH) */}
      {isCartOpen && user && user.role !== 'admin' && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50 transition-all duration-300">
          {/* Overlay untuk menutup modal */}
          <div className="absolute inset-0" onClick={() => setIsCartOpen(false)}></div>
          <div className="bg-white dark:bg-gray-800 h-full w-full max-w-sm p-6 overflow-y-auto shadow-2xl relative">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h2 className="text-2xl font-bold text-primary">Keranjang Belanja ({totalItems})</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-500 hover:text-red-500 text-2xl">
                <FaXmark />
              </button>
            </div>
            {cart.length === 0 ? (
              <div className="text-center py-10 text-gray-500">Keranjang Anda kosong. 😞</div>
            ) : (
              <>
                {/* Daftar Item Keranjang */}
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between border-b pb-3">
                      <div className="flex items-center gap-3">
                        {/* Gambar Produk (Asumsi ada properti 'image' di item keranjang) */}
                        <img src={`http://localhost:5000/uploads/${item.image}`} alt={item.name} className="w-12 h-12 object-cover rounded-md" />
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-gray-500">Rp {formatPrice(item.price)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {/* Kontrol Kuantitas */}
                        <button onClick={() => decreaseQuantity(item.id)} className="text-primary hover:text-red-500 disabled:text-gray-300">
                          <FaMinus />
                        </button>
                        <span className="font-bold text-sm">{item.quantity}</span>
                        <button onClick={() => increaseQuantity(item.id)} className="text-primary hover:text-green-500">
                          <FaPlus />
                        </button>
                        {/* Tombol Hapus */}
                        <button onClick={() => removeFromCart(item.id)} className="ml-2 text-red-500 hover:text-red-700">
                          {/* ❗ PERBAIKAN: Menggunakan FaTrash dari fa6 */}
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Ringkasan & Checkout */}
                <div className="mt-6 pt-4 border-t border-gray-300">
                  <div className="flex justify-between font-bold text-lg mb-4">
                    <span>Total:</span>
                    <span>Rp {formatPrice(totalPrice)}</span>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/checkout'); // Arahkan ke halaman Checkout
                    }}
                    className="w-full bg-green-500 text-white py-3 rounded-xl shadow-lg hover:bg-green-600 transition font-semibold"
                  >
                    Lanjutkan ke Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
