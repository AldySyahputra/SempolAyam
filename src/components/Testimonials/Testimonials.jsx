import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');

  // Ambil data testimoni dari localStorage sekali saat pertama render
  useEffect(() => {
    const savedTestimonials = localStorage.getItem('testimonials');
    if (savedTestimonials) {
      setTestimonials(JSON.parse(savedTestimonials));
    }
  }, []);

  // Simpan data testimoni ke localStorage setiap kali berubah
  useEffect(() => {
    if (testimonials.length > 0) {
      localStorage.setItem('testimonials', JSON.stringify(testimonials));
    }
  }, [testimonials]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !comment) return;

    const newTestimonial = {
      id: Date.now(),
      name,
      comment,
    };

    setTestimonials([newTestimonial, ...testimonials]);

    // reset input
    setName('');
    setComment('');
  };

  const handleDelete = (id) => {
    const updated = testimonials.filter((t) => t.id !== id);
    setTestimonials(updated);

    // update localStorage setelah hapus
    localStorage.setItem('testimonials', JSON.stringify(updated));
  };

  return (
    <div className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container">
        <h1 className="font-bold text-primary bg-primary/10 px-4 py-1 rounded-full mb-3 animate-pulse text-center text-4xl">Testimoni Pelanggan</h1>
        <p className="text-center text-gray-600 mb-6">Kesan jujur dari mereka yang sudah mencoba. Yuk, lihat pengalaman seru dari pelanggan kami! & Yuk, bagikan pengalamanmu juga!</p>
        {/* Form Input */}
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md max-w-md mx-auto mb-8">
          <input type="text" placeholder="Nama kamu" value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded p-2 mb-3" />
          <textarea placeholder="Tulis testimoni..." value={comment} onChange={(e) => setComment(e.target.value)} className="w-full border rounded p-2 mb-3" />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-secondary text-white py-2 rounded-lg shadow-md
                      transform transition-all duration-300 ease-in-out
                      hover:scale-105 hover:shadow-xl hover:from-secondary hover:to-primary
                      active:scale-95"
          >
            Kirim Testimoni
          </button>
        </form>

        {/* Daftar Testimoni */}
        {testimonials.length === 0 ? (
          <p className="text-center text-gray-500">Belum ada testimoni 😃</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition relative">
                <h2 className="font-semibold text-sm text-primary">{t.name}</h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">“{t.comment}”</p>

                {/* Tombol Hapus */}
                <button onClick={() => handleDelete(t.id)} className="absolute top-2 right-2 text-xs text-red-500 hover:text-red-700 transition">
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Testimonials;
