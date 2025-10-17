import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    role: 'user', // ✅ default sesuai database
  });
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      setMsg('⚠️ Password minimal 6 karakter!');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', form, {
        headers: { 'Content-Type': 'application/json' },
      });

      setMsg('✅ ' + res.data.message);
      setForm({ name: '', email: '', password: '', phone: '', address: '', role: 'user' });
    } catch (err) {
      console.error('Register Error:', err);
      if (err.response?.data?.message) {
        setMsg('❌ ' + err.response.data.message);
      } else {
        setMsg('❌ Gagal register, coba lagi!');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-[350px] sm:w-[400px]">
        <h1 className="text-2xl font-bold text-center text-primary mb-6">Register</h1>
        {msg && <p className="text-center text-sm mb-2 text-green-500">{msg}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input type="text" placeholder="Nama Lengkap" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border rounded-md p-2 focus:border-primary outline-none" required />
          <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border rounded-md p-2 focus:border-primary outline-none" required />
          <input type="password" placeholder="Password (min 6 karakter)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="border rounded-md p-2 focus:border-primary outline-none" required />
          <input type="tel" placeholder="Nomor HP" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border rounded-md p-2 focus:border-primary outline-none" />
          <textarea placeholder="Alamat Rumah" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="border rounded-md p-2 focus:border-primary outline-none resize-none" rows="3"></textarea>

          <button
            type="submit"
            className="bg-gradient-to-r from-primary to-secondary text-white py-2 rounded-md 
                     hover:scale-105 transition-all duration-300 font-semibold"
          >
            Daftar
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Sudah punya akun?{' '}
          <a href="/login" className="text-primary font-medium">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
