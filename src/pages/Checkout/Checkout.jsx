// src/pages/Checkout/Checkout.jsx (FINAL SCRIPT)

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaCreditCard, FaReceipt, FaShippingFast, FaCheckCircle } from 'react-icons/fa';
import axiosInstance from '../../utils/axiosInstance';
import { useAuth } from '../../Context/AuthContext';
import { useCart } from '../../Context/CartContext';

// ❗ Menggunakan harga yang lebih realistis untuk biaya kirim
const ShippingMethods = [
  { id: 'standard', name: 'Reguler', duration: '2-4 Hari', price: 10000 },
  { id: 'express', name: 'Express', duration: '1-2 Hari', price: 15000 },
];

const PaymentMethods = [
  { id: 'cod', name: 'Bayar di Tempat (COD)', icon: <FaShippingFast /> },
  { id: 'transfer', name: 'Transfer Bank (BCA/Mandiri)', icon: <FaCreditCard /> },
];

const formatPrice = (price) => Number(price).toLocaleString('id-ID');

const Checkout = () => {
  const { user } = useAuth();
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [selectedShipping, setSelectedShipping] = useState(ShippingMethods[0]);
  const [selectedPayment, setSelectedPayment] = useState(PaymentMethods[0]);
  const [loading, setLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  const finalTotal = totalPrice;

  if (cart.length === 0) {
    return (
      <div className="container mx-auto p-8 text-center min-h-[60vh] dark:text-gray-200">
        <h1 className="text-3xl font-bold text-primary">Keranjang Kosong</h1>
        <p className="mt-4">Tidak ada item di keranjang Anda untuk di-checkout.</p>
        <button onClick={() => navigate('/produk')} className="mt-6 bg-primary text-white py-2 px-6 rounded-lg hover:bg-primary-dark">
          Lanjut Belanja
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // START LOADING
    setCheckoutError(''); // Validasi cepat

    if (!user) {
      setCheckoutError('Sesi Anda berakhir. Harap login kembali.');
      setLoading(false);
      return navigate('/login');
    }

    if (!formData.name || !formData.phone || !formData.address || !selectedPayment) {
      setCheckoutError('Harap lengkapi semua informasi pengiriman dan metode pembayaran.');
      setLoading(false);
      return;
    }

    const orderData = {
      shipping_address: `${formData.address} (${formData.name} - ${formData.phone})`,
      shipping_method: 'Reguler', // Default to 'Reguler' or a suitable fixed method
      payment_method: selectedPayment.name,
      total_amount: finalTotal,
      items: cart.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
    };

    try {
      // 🚀 Panggilan API ke backend untuk menyimpan pesanan
      const res = await axiosInstance.post('/orders', orderData); // Jika berhasil, bersihkan keranjang dan navigasi

      clearCart();
      navigate(`/order-success?orderId=${res.data.orderId}`);
    } catch (error) {
      console.error('Checkout Error:', error.response?.data || error);

      const errorMessage = error.response?.data?.message || 'Gagal membuat pesanan. Silakan coba lagi.'; // Periksa jika error terkait otentikasi

      if (error.response?.status === 403) {
        setCheckoutError('Sesi Anda berakhir. Harap login kembali.');
        return navigate('/login');
      }

      setCheckoutError(errorMessage);
    } finally {
      setLoading(false); // END LOADING
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-10">
      <div className="container mx-auto px-4 lg:px-8">
        <h1 className="text-4xl font-extrabold text-primary mb-8 flex items-center gap-3 dark:text-white">
          <FaReceipt className="text-3xl" /> Selesaikan Pesanan
        </h1>
        {/* Menampilkan error di bagian atas form */}
        {checkoutError && <div className="p-4 mb-4 text-red-700 bg-red-100 rounded-lg dark:bg-red-900 dark:text-red-300 font-medium border border-red-200">{checkoutError}</div>} 
        <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">
          {/* KOLOM KIRI: Detail Pengiriman & Pembayaran */}
          <div className="lg:w-7/12 space-y-8">
            {/* 1. INFORMASI PENGIRIMAN */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-t-4 border-primary">
              <h2 className="text-2xl font-bold mb-5 text-gray-800 dark:text-white flex items-center gap-2">
                <FaMapMarkerAlt className="text-primary" /> 1. Alamat Pengiriman
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Nama Penerima
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg mt-1 dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Nomor Telepon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg mt-1 dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Alamat Lengkap
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg mt-1 dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary"
                    required
                  ></textarea>
                </div>
              </div>
            </div>
            {/* 2. METODE PEMBAYARAN */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold mb-5 text-gray-800 dark:text-white flex items-center gap-2">
                <FaCreditCard className="text-primary" /> 2. Metode Pembayaran
              </h2>
              <div className="space-y-4">
                {PaymentMethods.map((method) => (
                  <div
                    key={method.id}
                    onClick={() => setSelectedPayment(method)}
                    className={`flex items-center p-4 border rounded-lg cursor-pointer transition duration-200 ${
                      selectedPayment.id === method.id ? 'border-primary ring-2 ring-primary bg-primary-light dark:bg-gray-700' : 'border-gray-200 dark:border-gray-600 hover:shadow-md'
                    }`}
                  >
                    {method.icon}
                    <p className="font-semibold ml-3">{method.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* KOLOM KANAN: Ringkasan Pesanan */}
          <div className="lg:w-5/12">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg sticky top-8">
              <h2 className="text-2xl font-bold mb-5 text-gray-800 dark:text-white">Ringkasan Pesanan</h2>
              <div className="max-h-60 overflow-y-auto space-y-3 pr-2 border-b pb-4 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-start text-sm dark:text-gray-300">
                    <div className="flex gap-2 items-center">
                      <span className="font-bold text-primary">{item.quantity}x</span>
                      <p>{item.name}</p>
                    </div>
                    <span className="text-right">Rp {formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal Produk:</span>
                  <span>Rp {formatPrice(totalPrice)}</span>
                </div>
                {/* <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Biaya Kirim ({selectedShipping.name}):</span>
                  <span>Rp {formatPrice(selectedShipping.price)}</span>
                </div> */}
              </div>
              <div className="flex justify-between font-extrabold text-xl pt-4 border-t border-dashed border-gray-400 dark:border-gray-600">
                <span>Total Pembayaran:</span>
                <span className="text-green-600">Rp {formatPrice(finalTotal)}</span>
              </div>
              <button type="submit" className="w-full mt-6 bg-primary text-white py-3 rounded-xl shadow-lg hover:bg-primary-dark transition font-extrabold flex items-center justify-center disabled:opacity-50" disabled={loading}>
                {loading ? (
                  'Memproses Pesanan...'
                ) : (
                  <>
                    <FaCheckCircle className="mr-2" /> Konfirmasi & Bayar
                  </>
                )}
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center dark:text-gray-400">Dengan mengklik "Konfirmasi & Bayar", Anda menyetujui Syarat & Ketentuan kami.</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
