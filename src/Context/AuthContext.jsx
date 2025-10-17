// src/Context/AuthContext.jsx

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    // ✅ Cegah token rusak
    if (token && token !== 'null' && token !== 'undefined' && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (e) {
        console.warn('⚠️ Data user corrupt, hapus localStorage.');
        localStorage.clear();
      }
    } else {
      // Jika token tidak valid, bersihkan
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }

    setIsLoading(false);
  }, []);

  // ✅ Saat login simpan token & user dengan aman
  const login = (token, userData) => {
    if (!token || token === 'null' || token === 'undefined') {
      console.error('❌ Token tidak valid saat login!');
      return;
    }

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    setIsAuthenticated(true);
  };

  // ✅ Logout bersihkan semuanya
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
  };

  // Tambahkan token ke dalam value yang diekspos
  const value = { user, isAuthenticated, isLoading, login, logout, token: localStorage.getItem('token') };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
