// src/pages/Profile/ProfilePage.jsx

import React, { useState, useEffect } from 'react';
import {
  FaSignOutAlt,
  FaUser,
  FaHistory,
  // ✅ FIXED: Impor semua ikon yang digunakan
  FaUserEdit,
  FaLock,
  FaTachometerAlt,
} from 'react-icons/fa';
import { useAuth } from '../../Context/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';

// Asumsikan ProfileComponents.jsx sudah ada
import { ProfileUpdateForm, PasswordChangeForm, OrderHistory } from './ProfileComponents.jsx';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'profile';
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  if (!user) {
    navigate('/login');
    return null;
  }

  const isAdmin = user.role === 'admin';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  const menuItems = [
    { id: 'profile', name: 'Profil Saya', icon: <FaUserEdit />, component: ProfileUpdateForm },
    { id: 'password', name: 'Reset Password', icon: <FaLock />, component: PasswordChangeForm },
    { id: 'history', name: 'Riwayat Pesanan', icon: <FaHistory />, component: OrderHistory },
    ...(isAdmin ? [{ id: 'dashboard', name: 'Dashboard Admin', icon: <FaTachometerAlt />, component: null, link: '/admin/dashboard' }] : []),
  ];

  const ActiveComponent = menuItems.find((item) => item.id === activeTab)?.component;

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-10">
      <div className="container mx-auto p-4 sm:p-8">
        <h1 className="text-3xl font-bold mb-6 text-primary dark:text-white">Pengaturan Akun</h1>
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Menu */}
          <div className="w-full lg:w-1/4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-xl lg:sticky lg:top-4 max-h-[calc(100vh-10rem)] overflow-y-auto">
            <h3 className="font-bold text-lg mb-4 border-b pb-2 dark:border-gray-700 dark:text-white">Navigasi</h3>
            <ul className="space-y-1">
              {menuItems.map((item) => (
                <li key={item.id}>
                  {item.link ? (
                    // Admin Link
                    <button
                      onClick={() => navigate(item.link)}
                      className="w-full text-left flex items-center gap-3 p-3 rounded-md transition-colors text-secondary hover:bg-secondary/10 dark:text-orange-400 dark:hover:bg-gray-700 font-semibold"
                    >
                      {item.icon}
                      {item.name}
                    </button>
                  ) : (
                    // Tab Internal
                    <button
                      onClick={() => handleTabChange(item.id)}
                      className={`w-full text-left flex items-center gap-3 p-3 rounded-md transition-colors font-medium ${
                        activeTab === item.id ? 'bg-primary text-white shadow-lg font-semibold' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {item.icon}
                      {item.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {/* Tombol Logout */}
            <button onClick={handleLogout} className="w-full text-left flex items-center gap-3 p-3 mt-4 rounded-md transition-colors text-red-600 hover:bg-red-50 dark:hover:bg-gray-700 dark:text-red-400 font-medium">
              <FaSignOutAlt /> Keluar
            </button>
          </div>
          {/* Konten Utama */}
          <div className="w-full lg:w-3/4 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-h-[calc(100vh-10rem)] overflow-y-auto">
            {ActiveComponent ? <ActiveComponent /> : <div className="text-center py-10 text-gray-500">Mengarahkan ke Dashboard Admin...</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
