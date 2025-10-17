import React, { useEffect } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="dark:bg-gray-950 dark:text-white">
      {/* HEADER */}
      <section className="bg-gradient-to-r from-primary/20 to-secondary/20 py-16 text-center" data-aos="fade-down">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-primary mb-4">Hubungi Kami</h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">Punya pertanyaan, saran, atau ingin memesan? Kami siap membantu Anda dengan senang hati! ✨</p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-16 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* FORM KONTAK */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8" data-aos="fade-right">
          <h2 className="text-2xl font-bold text-primary mb-4">Kirim Pesanmu 📩</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm sm:text-base">Isi formulir di bawah ini, dan kami akan segera menghubungi Anda.</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Pesan berhasil dikirim! Terima kasih 😊');
              e.target.reset();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium mb-1">Nama</label>
              <input type="text" required placeholder="Masukkan nama Anda" className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" required placeholder="Masukkan email Anda" className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Pesan</label>
              <textarea
                required
                rows="4"
                placeholder="Tulis pesan Anda di sini..."
                className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800"
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:scale-105 hover:shadow-xl transition-all duration-300">
              Kirim Pesan
            </button>
          </form>
        </div>

        {/* INFO KONTAK */}
        <div className="space-y-8" data-aos="fade-left">
          <h2 className="text-2xl font-bold text-primary mb-4">Informasi Kontak 📍</h2>

          <div className="flex items-start gap-4">
            <FaMapMarkerAlt className="text-2xl text-secondary mt-1" />
            <div>
              <h3 className="font-semibold">Alamat</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">PERUM KIRANA CIKARANG No.A.02/20, RT.03, Telagamurni, Kec. Cikarang Bar., Kabupaten Bekasi, Jawa Barat</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <FaPhoneAlt className="text-2xl text-secondary mt-1" />
            <div>
              <h3 className="font-semibold">Telepon / WhatsApp</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">0812-8766-5556</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <FaEnvelope className="text-2xl text-secondary mt-1" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">sempolsedap@gmail.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <FaClock className="text-2xl text-secondary mt-1" />
            <div>
              <h3 className="font-semibold">Jam Operasional</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">Senin - Minggu, 15.30 - 23.00 WIB</p>
            </div>
          </div>
        </div>
      </section>

      {/* MAPS SECTION */}
      <section className="pb-16 px-6" data-aos="zoom-in">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold text-primary text-center mb-6">Lokasi Kami 📍</h2>
          <iframe
            title="Lokasi Kami"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.9306139792585!2d107.1130072!3d-6.2384219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6992f8d4d9d9a1%3A0x6b0c6b9a0a4b0b2c!2sLokasi%20Sempol%20Sedap!5e0!3m2!1sid!2sid!4v1696789012345!5m2!1sid!2sid"
            width="100%"
            height="350"
            allowFullScreen=""
            loading="lazy"
            className="rounded-2xl shadow-md border-0"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
