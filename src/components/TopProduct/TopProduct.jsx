import React, { useRef } from 'react'; // Tambahkan useRef untuk fungsionalitas scroll
import Image1 from '../../assets/product/Sempolayam.png';
import Image2 from '../../assets/product/Corndog.png';
import Image3 from '../../assets/product/Poci5000.png';
import Image4 from '../../assets/product/Hijau5000.png';
import { FaStar, FaEye } from 'react-icons/fa6'; // Import FaEye untuk ikon detail
import { Link } from 'react-router-dom'; // Import Link

const ProductData = [
  {
    id: 1,
    image: Image1,
    title: 'Sempol Ayam',
    rating: 4.5,
    desc: 'Cemilan gurih berbahan ayam, renyah di luar lembut di dalam.',
    price: 1000,
  },
  {
    id: 3,
    image: Image2,
    title: 'Corndog',
    rating: 4.5,
    desc: 'Corndog renyah dengan pilihan isi coklat manis, keju, dan sosis yang selalu bikin nagih.',
    price: 2500,
  },
  {
    id: 4,
    image: Image3,
    title: 'Teh Poci',
    rating: 4.5,
    desc: 'Es Teh Poci segar dengan rasa manis pas, cocok temani setiap momen.',
    price: 5000,
  },
  {
    id: 6,
    image: Image4,
    title: 'Teh Hijau',
    rating: 4.5,
    desc: 'Es Teh Hijau segar dengan aroma khas, menyejukkan setiap tegukan.',
    price: 5000,
  },
];

const TopProduct = () => {
  const productContainerRef = useRef(null); // Menambahkan Ref untuk scroll

  // Fungsi pembantu untuk memformat harga (opsional, tapi disarankan untuk konsistensi)
  const formatPrice = (price) => {
    return Number(price).toLocaleString('id-ID');
  };

  return (
    <div>
      <div className="container mx-auto px-4">
        {/* Header Section (Tidak Berubah) */}
        <div className="text-left mb-20">
          {/* Subtitle */}
          <p data-aos="fade-up" className="inline-block text-sm font-semibold text-primary bg-primary/10 px-4 py-1 rounded-full mb-3 animate-pulse">
            Top Jajanan Favorit Untuk Kamu ❤️
          </p>
          {/* Title */}
          <h1 data-aos="fade-up" className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
            Jajanan Favorit
          </h1>
          {/* Description */}
          <p data-aos="fade-up" className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Semua yang Anda inginkan untuk kuliner pagi dan malam ada di sini ❤️
          </p>
        </div>

        {/* Body Product Section (Modifikasi Class Tailwind untuk Responsif) */}
        <div
          ref={productContainerRef} // Pasang Ref di sini
          className="
            /* MOBILE (< md): Flex, Scroll Horizontal, Snap (Slider 1 Produk Penuh) */
            flex overflow-x-scroll snap-x snap-mandatory gap-6 p-2 pb-6
            
            /* DESKTOP (>= md): Tetap Grid 4 kolom, menghilangkan overflow horizontal */
            md:grid md:grid-cols-4 md:gap-6 md:overflow-x-hidden md:p-0 md:pb-0
          "
        >
          {ProductData.map((data) => (
            <div
              key={data.id}
              data-aos="zoom-in"
              data-aos-delay={data.id * 100}
              className="
                max-w-sm border rounded-2xl p-4 shadow hover:shadow-lg transition bg-white/80 dark:bg-white hover:bg-black/80 dark:hover:bg-black hover:text-white backdrop-blur-sm flex flex-col items-center relative duration-300 group
                
                /* MOBILE: Paksa lebar 100% untuk efek slider 1 produk */
                flex-shrink-0 w-full snap-start
                
                /* DESKTOP (>= md): Kembalikan ke kontrol Grid */
                md:w-auto md:max-w-none
              "
            >
              {/* Area Gambar (Tidak Berubah) */}
              <div className="h-[80px] w-[80px] -mt-8">
                <img src={data.image} alt={data.title} className="w-full h-full object-contain mx-auto transform group-hover:scale-105 duration-300 drop-shadow-md" />
              </div>
              <h2 className="text-base font-semibold text-center mt-2 group-hover:text-white">{data.title}</h2>
              <div className="flex items-center gap-1 text-yellow-500 text-sm group-hover:text-yellow-300">
                <FaStar /> <span>{data.rating}</span>
              </div>
              <p className="text-xs text-gray-500 text-center mb-2 group-hover:text-gray-200">{data.desc}</p>
              <p className="text-primary font-bold text-md mb-3 group-hover:text-secondary">Rp {formatPrice(data.price)}</p>
              <Link
                to={`/product/${data.id}`} // Arahkan ke rute detail produk
                className="mt-2 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary text-white py-2 px-4 rounded-lg shadow-md text-centertransform transition-all duration-300 ease-in-out font-semibold hover:scale-[1.03] hover:shadow-xl hover:from-secondary hover:to-primary active:scale-95"
              >
                <FaEye /> Lihat Detail
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProduct;
