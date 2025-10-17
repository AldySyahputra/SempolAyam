// src/pages/Checkout/OrderSuccess.jsx (FILE BARU)

import React from 'react';
import { FaCheckCircle, FaClipboardList, FaArrowLeft } from 'react-icons/fa';
import { useNavigate, useSearchParams } from 'react-router-dom';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 p-8 md:p-12 rounded-2xl shadow-2xl text-center border-t-8 border-green-500">
          <FaCheckCircle className="text-8xl text-green-500 mx-auto mb-6 animate-bounce-slow" />

          <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-4">Pesanan Berhasil! 🎉</h1>

          {orderId ? (
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Terima kasih atas pesanan Anda. Nomor Order:
              <span className="font-extrabold text-primary block mt-2 text-3xl">#{orderId}</span>
            </p>
          ) : (
            <p className="text-xl text-gray-600 dark:text-gray-300">Pesanan Anda telah kami terima dan akan segera kami proses.</p>
          )}

          <p className="mt-6 text-gray-500 dark:text-gray-400">Anda dapat melacak status pesanan dan rincian pembayarannya di halaman profil Anda.</p>

          <div className="mt-8 space-y-4">
            <button onClick={() => navigate('/profile')} className="w-full flex items-center justify-center bg-primary text-white py-3 px-6 rounded-xl shadow-lg hover:bg-primary-dark transition font-semibold">
              <FaClipboardList className="mr-2" /> Lihat Status Pesanan
            </button>
            <button
              onClick={() => navigate('/produk')}
              className="w-full flex items-center justify-center bg-gray-200 text-gray-800 py-3 px-6 rounded-xl hover:bg-gray-300 transition font-semibold dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              <FaArrowLeft className="mr-2" /> Lanjut Belanja
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
