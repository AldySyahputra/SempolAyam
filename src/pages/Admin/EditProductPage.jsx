import React, { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { useNavigate, useParams } from 'react-router-dom';

const EditProductPage = () => {
  const { id } = useParams(); // Get product ID from URL
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '',
    description: '',
    image: null,
  });
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axiosInstance.get(`/products/${id}`);
        const product = res.data;
        setForm({
          id: product.id,
          name: product.name,
          price: product.price,
          stock: product.stock,
          description: product.description || '',
          image: null, // Don't pre-fill image, let user re-upload if needed
        });
        if (product.image) {
          setPreview(`http://localhost:5000/uploads/${product.image}`);
        }
      } catch (err) {
        console.error('Fetch Product Error:', err);
        setMessage('Gagal mengambil data produk.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.stock) {
      setMessage('Nama, harga, dan stok wajib diisi!');
      return;
    }

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('price', form.price);
    formData.append('stock', form.stock);
    formData.append('description', form.description);
    if (form.image) formData.append('image', form.image);

    try {
      await axiosInstance.put(`/products/${form.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage('Produk berhasil diperbarui!');
      navigate('/admin/products'); // Redirect to products list after editing
    } catch (err) {
      console.error('Submit Error:', err);
      setMessage(err.response?.data?.message || 'Gagal menyimpan perubahan produk!');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, image: file });
    setPreview(URL.createObjectURL(file));
  };

  if (loading) {
    return <div className="p-4 sm:p-6 text-center text-gray-500">Memuat produk...</div>;
  }

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold text-primary mb-3 sm:mb-4">✏️ Edit Produk</h1>

      {message && <div className="mb-3 sm:mb-4 text-center text-green-600 font-medium bg-green-100 py-2 px-3 rounded dark:bg-green-900 dark:text-green-300">{message}</div>}

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 sm:p-6 mb-6 grid gap-3 md:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold mb-1 dark:text-gray-300">Nama Produk</label>
          <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border border-gray-300 dark:border-gray-600 rounded-md w-full p-2 dark:bg-gray-700 dark:text-white" required />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 dark:text-gray-300">Harga (Rp)</label>
          <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="border border-gray-300 dark:border-gray-600 rounded-md w-full p-2 dark:bg-gray-700 dark:text-white" required />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 dark:text-gray-300">Stok</label>
          <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="border border-gray-300 dark:border-gray-600 rounded-md w-full p-2 dark:bg-gray-700 dark:text-white" required />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 dark:text-gray-300">Deskripsi</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows="3" className="border border-gray-300 dark:border-gray-600 rounded-md w-full p-2 resize-none dark:bg-gray-700 dark:text-white" />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1 dark:text-gray-300">Gambar Produk</label>
          <input type="file" accept="image/*" onChange={handleImageChange} className="w-full text-gray-700 dark:text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-secondary" />
          {preview && <img src={preview} alt="Preview" className="w-24 h-24 object-cover mt-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" />}
        </div>

        <div className="md:col-span-2 flex justify-end items-end gap-3 mt-3">
          <button type="button" onClick={() => navigate('/admin/products')} className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition-all dark:bg-gray-600 dark:text-white">
            ❌ Batal
          </button>
          <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-all">
            💾 Simpan Perubahan
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProductPage;
