import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaStar, FaEye, FaCartPlus, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const productContainerRef = useRef(null); // Ref untuk elemen scroll

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Error mengambil produk:', err.message, err.response?.data);
        setError('Gagal mengambil data produk dari server. Pastikan server berjalan dan endpoint /api/product sudah benar.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // --- Fungsi untuk Scroll Horizontal ---
  const scrollContainer = (direction) => {
    if (productContainerRef.current) {
      // Pada mobile, kita scroll 100% lebar container (1 produk penuh)
      const scrollAmount = productContainerRef.current.clientWidth;

      productContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} ditambahkan ke keranjang 🛒`);
  };

  if (loading) return <div className="text-center py-10 text-lg text-primary">Memuat produk...</div>;
  if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

  return (
    <div className="mt-14 mb-12">
      <div className="container">
        {/* Header Product */}
        <div className="text-center mb-12 max-w-[650px] mx-auto px-4">
          <p data-aos="fade-up" className="inline-block text-sm font-semibold text-primary bg-primary/10 px-4 py-1 rounded-full mb-3 animate-pulse">
            Jajanan Favorit Untuk Kamu ❤️
          </p>
          <h1 data-aos="fade-up" className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
            Jajanan Pilihan
          </h1>
          <p data-aos="fade-up" className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            Temukan berbagai jajanan lezat yang siap memanjakan lidah Anda. Dari yang gurih hingga manis, semua ada di sini untuk melengkapi hari Anda!{' '}
            <span className="text-primary font-semibold">Jangan lewatkan kesempatan menikmati kuliner terbaik kami!</span>
          </p>
        </div>

        {/* Body Product */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-orange-100 to-red-100 dark:from-gray-700 dark:via-gray-800 dark:to-gray-900 -z-10 rounded-xl shadow-inner"></div>

          {/* Tombol Navigasi KIRI (Hanya muncul di mobile/tablet, hilang di desktop) */}
          <button
            onClick={() => scrollContainer('left')}
            className="
                block md:hidden absolute left-0 top-1/2 transform -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 p-3 rounded-full shadow-lg z-20 hover:scale-110 transition-transform duration-300 border border-gray-300 dark:border-gray-700 ml-2
            "
            aria-label="Scroll Kiri"
          >
            <FaChevronLeft className="text-xl text-primary" />
          </button>

          {/* Tombol Navigasi KANAN (Hanya muncul di mobile/tablet, hilang di desktop) */}
          <button
            onClick={() => scrollContainer('right')}
            className="
                block md:hidden absolute right-0 top-1/2 transform -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 p-3 rounded-full shadow-lg z-20 hover:scale-110 transition-transform duration-300 border border-gray-300 dark:border-gray-700 mr-2
            "
            aria-label="Scroll Kanan"
          >
            <FaChevronRight className="text-xl text-primary" />
          </button>

          {/* Product List Container */}
          <div
            ref={productContainerRef}
            className="
              /* Mobile: Flexbox, Scroll Horizontal, Snap untuk 1 item penuh */
              flex overflow-x-scroll snap-x snap-mandatory gap-4 p-2 pb-4 
              
              /* Desktop (>= md): Grid (4-5 kolom) */
              md:grid md:grid-cols-4 lg:grid-cols-5 md:place-items-center md:overflow-x-hidden md:p-4 
            "
          >
            {products.map((product, index) => (
              <div
                data-aos="fade-up"
                data-aos-delay={index * 100}
                key={product.id}
                className="
                  space-y-2 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-lg hover:shadow-xl transition bg-white dark:bg-gray-800 backdrop-blur-sm flex flex-col items-center group relative overflow-hidden h-full 
                  
                  /* Mobile: 100% lebar container, agar hanya 1 produk yang terlihat */
                  flex-shrink-0 w-full snap-start
                  
                  /* Desktop (>= md): Kembalikan ke lebar Grid normal */
                  md:w-full
                "
              >
                {/* ... Konten Product Card ... */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img src={`http://localhost:5000/uploads/${product.image}`} alt={product.name} className="h-[140px] w-full object-cover rounded-md transform group-hover:scale-110 transition-transform duration-300" />
                <h2 className="text-base font-bold mt-2 text-center text-gray-800 dark:text-white group-hover:text-primary transition-colors duration-300 z-10">{product.name}</h2>
                <div className="flex items-center gap-1 text-yellow-500 text-xs mt-1 z-10">
                  <FaStar /> <span>{product.rating || '4.5'}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-xs text-center line-clamp-2 z-10">{product.description || 'Deskripsi segera hadir.'}</p>
                <p className="text-primary font-extrabold text-lg mt-2 z-10">Rp {Number(product.price).toLocaleString('id-ID')}</p>
                <div className="flex flex-col gap-2 w-full mt-3 z-10">
                  <Link
                    to={`/product/${product.id}`}
                    className="w-full bg-gradient-to-r from-primary to-secondary text-white py-2 px-3 rounded-lg shadow-md text-center transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl hover:from-secondary hover:to-primary font-semibold flex items-center justify-center gap-2 text-sm"
                  >
                    <FaEye /> Lihat Detail
                  </Link>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white py-1 px-3 rounded-lg shadow-sm text-center transform transition-all duration-300 ease-in-out hover:bg-gray-300 dark:hover:bg-gray-600 font-medium flex items-center justify-center gap-2 text-sm"
                  >
                    <FaCartPlus /> Tambah
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
