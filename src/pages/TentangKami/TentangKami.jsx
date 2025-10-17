import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaUsers } from 'react-icons/fa';
import { GrSecure } from 'react-icons/gr';
import { IoFastFood } from 'react-icons/io5';
import { GiFoodTruck } from 'react-icons/gi';
import BannerImage from '../../assets/BannerImage.png'; // Ganti sesuai gambar kamu
import CeritaKami from '../../assets/CeritaKami.png';

const TentangKami = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="dark:bg-gray-950 dark:text-white">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-primary/20 to-secondary/20 py-16 overflow-hidden" data-aos="fade-up">
        <div className="container mx-auto px-6">
          {/* GRID Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
            {/* TEXT SECTION */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-primary" data-aos="fade-right">
                Tentang Kami
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-4 leading-relaxed max-w-xl mx-auto lg:mx-0" data-aos="fade-up">
                Kami hadir untuk menghadirkan cita rasa jajanan terbaik dengan bahan berkualitas dan pelayanan penuh kehangatan. Dari sempol ayam hingga teh poci segar, semua dibuat dengan sepenuh hati 🍢.
              </p>
            </div>

            {/* IMAGE SECTION */}
            <div className="flex justify-center lg:justify-end" data-aos="fade-left">
              <img
                src={BannerImage}
                alt="Tentang Kami"
                className="
            w-[90%] sm:w-[400px] md:w-[450px] lg:w-[500px] xl:w-[550px]
            h-auto rounded-2xl shadow-lg object-cover
            transition-transform duration-300 hover:scale-105
          "
              />
            </div>
          </div>
        </div>
      </section>

      {/* CERITA KAMI */}
      <section className="py-16 container mx-auto px-6 text-center sm:text-left">
        <div className="grid sm:grid-cols-2 gap-10 items-center">
          <div data-aos="fade-right">
            <h2 className="text-3xl font-bold text-primary mb-4">Cerita Kami 🍡</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Berawal dari dapur kecil dengan semangat menghadirkan jajanan nikmat dan terjangkau, kami tumbuh menjadi tempat favorit banyak orang untuk menikmati sempol ayam, corndog, hingga teh poci yang segar.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Kami percaya bahwa setiap gigitan harus menghadirkan rasa bahagia. Karena itu, kami selalu menjaga cita rasa, kebersihan, dan pelayanan yang ramah untuk setiap pelanggan kami.
            </p>
          </div>
          <div className="flex justify-center" data-aos="fade-left">
            <img src={CeritaKami} alt="Cerita Kami" className="rounded-xl shadow-xl max-w-[400px] h-[300px] object-cover" />
          </div>
        </div>
      </section>

      {/* VISI & MISI */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900" data-aos="fade-up">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-primary mb-8">Visi & Misi Kami</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-xl transition" data-aos="zoom-in-right">
              <h3 className="font-semibold text-lg text-secondary">Visi</h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Menjadi brand jajanan lokal terbaik yang menghadirkan kebahagiaan di setiap gigitan.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-xl transition" data-aos="zoom-in-left">
              <h3 className="font-semibold text-lg text-secondary">Misi</h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Menyajikan jajanan lezat, menjaga kualitas bahan, dan memberikan pengalaman menyenangkan bagi setiap pelanggan.</p>
            </div>
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="py-16 container mx-auto px-6" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-center text-primary mb-10" data-aos="fade-down">
          Kenapa Memilih Kami?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1" data-aos="zoom-in">
            <GrSecure className="text-4xl text-secondary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Aman & Bersih</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Kami menjaga kualitas dan kebersihan setiap produk yang kami sajikan.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1" data-aos="zoom-in">
            <IoFastFood className="text-4xl text-secondary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Lezat & Nikmat</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Setiap gigitan menghadirkan rasa yang bikin nagih.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1" data-aos="zoom-in">
            <GiFoodTruck className="text-4xl text-secondary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Cepat & Responsif</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Pesanan kamu diproses dengan cepat dan tepat waktu.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1" data-aos="zoom-in">
            <FaUsers className="text-4xl text-secondary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Ramah Pelanggan</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Kami selalu siap mendengarkan masukan pelanggan untuk terus berkembang.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white text-center" data-aos="fade-up">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">Siap Nikmati Jajanan Terbaik Kami?</h2>
          <p className="mb-6">Pesan sekarang dan rasakan kelezatan yang tidak terlupakan! 🍢✨</p>
          <button className="bg-white text-primary px-6 py-2 rounded-full font-semibold hover:scale-105 transition">Pesan Sekarang</button>
        </div>
      </section>
    </div>
  );
};

export default TentangKami;
