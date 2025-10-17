import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft, FaCartPlus, FaStar, FaBoxOpen } from 'react-icons/fa';
import { useCart } from '../../Context/CartContext'; // 🟢 Import useCart

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart(); // 🟢 Gunakan hook useCart

  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true); // Ambil data produk berdasarkan ID

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Gagal mengambil detail produk. Produk mungkin tidak ada.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]); // 🟢 FUNGSI BARU: Tambahkan ke keranjang menggunakan Context

  const handleAddToCart = () => {
    if (product) {
      // Cek ketersediaan stok
      if (product.stock <= 0) {
        alert(`Maaf, ${product.name} sedang habis stok.`);
        return;
      } // Panggil fungsi addToCart dari CartContext
      addToCart(product); // Pemberitahuan atau feedback (gunakan Toast/Modal yang lebih baik nanti)
      alert(`✅ ${product.name} telah ditambahkan ke keranjang!`);
    }
  };

  if (loading) return <div className="flex justify-center items-center h-screen text-primary text-lg font-semibold">Memuat detail produk...</div>;

  if (error) return <div className="flex justify-center items-center h-screen text-red-500 text-lg font-semibold">{error}</div>;

  if (!product)
    return (
      <div className="flex flex-col justify-center items-center h-screen text-gray-500 p-8">
        <FaBoxOpen className="text-6xl mb-4 text-gray-400" />
        <div className="text-xl font-semibold">Produk tidak ditemukan.</div>
        <Link to="/" className="mt-6 flex items-center gap-2 text-primary hover:underline">
          <FaArrowLeft /> Kembali ke Beranda
        </Link>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        {/* Tombol Kembali ke Beranda */}
        <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg shadow hover:bg-primary hover:text-white transition duration-300 font-medium">
          <FaArrowLeft /> Kembali ke Beranda
        </Link>
        {/* Product Detail Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 lg:p-10 flex flex-col md:flex-row gap-10">
          {/* 🖼️ Gambar Produk (DIPERKECIL) */}
          <div className="w-full md:w-2/5 flex justify-center items-center bg-gray-100 dark:bg-gray-700 rounded-xl p-4 shadow-inner">
            {/* Membatasi Ukuran Gambar menjadi W:300px H:300px (max) */}
            <div className="w-full max-w-xs h-[300px] overflow-hidden">
              <img src={`http://localhost:5000/uploads/${product.image}`} alt={product.name} className="w-full h-full object-contain rounded-lg transition-transform duration-500 hover:scale-105" />
            </div>
          </div>
          {/* 📝 Detail Produk */}
          <div className="w-full md:w-3/5 flex flex-col justify-between">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3">{product.name}</h1>
              {/* Rating dan Stok */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-yellow-500">
                  <FaStar className="mr-1" />
                  <span className="font-semibold">4.8</span>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  | Stok: <span className={`font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>{product.stock || 0}</span>
                </div>
              </div>
              <h2 className="text-xl font-bold text-primary mb-2">Deskripsi</h2>
              {/* 🔍 Deskripsi dengan Scroll */}
              <div className="max-h-32 overflow-y-auto pr-4 mb-8 custom-scrollbar">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed border-l-4 border-primary pl-4">
                  {product.description || 'Deskripsi produk ini akan segera hadir. Kami sedang menyiapkan detail lengkap mengenai cita rasa, bahan-bahan, dan keunikan jajanan favorit Anda!'}
                </p>
              </div>
            </div>
            {/* Harga & Aksi */}
            <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700">
              <p className="text-4xl font-extrabold text-secondary mb-6">Rp {Number(product.price).toLocaleString('id-ID')}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  className="w-full sm:w-auto flex items-center justify-center gap- bg-red-500 hover:bg-red-600 active:bg-red-700 // 🔴 Perubahan di si text-white px-8 py-3 rounded-xl shadow-lg hover:scale-[1.02] transition-transform duration-300 font-semibold active:scale-95"
                  disabled={product.stock <= 0}
                >
                  <FaCartPlus />
                  {product.stock > 0 ? 'Tambahkan ke Keranjang' : 'Stok Habis'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
