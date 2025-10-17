// src/pages/Auth/Login.jsx

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';

// BASE_URL adalah http://localhost:5000/api
const BASE_URL = 'http://localhost:5000/api';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMsg('');

    try {
      // 🚀 PERBAIKAN KRUSIAL: Mengubah endpoint dari /login menjadi /auth/login
      const response = await axios.post(`${BASE_URL}/auth/login`, form, {
        headers: { 'Content-Type': 'application/json' },
      });

      const { data } = response;

      login(data.token, data.user);

      setMsg('✅ Login berhasil!');
      const role = data.user.role;

      if (role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      let message = 'Gagal login! Cek jaringan atau kredensial.';
      if (err.response) {
        // Penanganan khusus untuk 404 (meskipun seharusnya tidak terjadi setelah perbaikan ini)
        if (err.response.status === 404) {
          message = `❌ Rute API tidak ditemukan (${err.response.config.url}). Periksa server.`;
        } else {
          // Menampilkan pesan spesifik dari server (cth: Email tidak ditemukan!)
          message = err.response.data?.message || `Error ${err.response.status}: Gagal login.`;
        }
      } else if (err.code === 'ERR_NETWORK') {
        message = '❌ Gagal terhubung ke server. Pastikan server berjalan di port 5000.';
      }
      setMsg(`❌ ${message}`);
      console.error('Login Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-[350px] sm:w-[400px]">
        <h1 className="text-2xl font-bold text-center text-primary mb-6">Login</h1>
        {msg && <p className={`text-center text-sm mb-2 font-medium ${msg.includes('❌') ? 'text-red-500' : msg.includes('✅') ? 'text-green-500' : 'text-blue-500'}`}>{msg}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleFormChange} className="border rounded-md p-2 focus:border-primary outline-none" required disabled={isLoading} />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleFormChange} className="border rounded-md p-2 focus:border-primary outline-none" required disabled={isLoading} />       
          <button
            type="submit"
            disabled={isLoading}
            className={`
          text-white py-2 rounded-md font-semibold transition-all duration-300 ${isLoading ? 'bg-gray-500 cursor-not-allowed opacity-70' : 'bg-gradient-to-r from-primary to-secondary hover:scale-105'}`}
          >
            {isLoading ? 'Loading...' : 'Login'}
          </button>
        </form>
        <p className="text-center text-sm mt-4 text-gray-600">
          Belum punya akun?
          <a href="/register" className="text-primary font-medium">
            Daftar
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
