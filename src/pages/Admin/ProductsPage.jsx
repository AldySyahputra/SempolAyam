import React, { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { Link, useNavigate } from 'react-router-dom'; // Import Link and useNavigate

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  // const [form, setForm] = useState({
  //   id: null,
  //   name: '',
  //   price: '',
  //   stock: '',
  //   description: '',
  //   image: null,
  // });
  // const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  // 🔹 Ambil semua produk
  const fetchProducts = async () => {
    try {
      const res = await axiosInstance.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Fetch Error:', err);
      setMessage('Gagal mengambil data produk.');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🔹 Upload atau Update Produk - REMOVED
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!form.name || !form.price || !form.stock) {
  //     setMessage('Nama, harga, dan stok wajib diisi!');
  //     return;
  //   }

  //   const formData = new FormData();
  //   formData.append('name', form.name);
  //   formData.append('price', form.price);
  //   formData.append('stock', form.stock);
  //   formData.append('description', form.description);
  //   if (form.image) formData.append('image', form.image);

  //   try {
  //     if (form.id) {
  //       await axiosInstance.put(`/products/${form.id}`, formData, {
  //         headers: { 'Content-Type': 'multipart/form-data' },
  //       });
  //       setMessage('Produk berhasil diperbarui!');
  //     } else {
  //       await axiosInstance.post('/products', formData, {
  //         headers: { 'Content-Type': 'multipart/form-data' },
  //       });
  //       setMessage('Produk berhasil ditambahkan!');
  //     }

  //     setForm({ id: null, name: '', price: '', stock: '', description: '', image: null });
  //     setPreview(null);
  //     fetchProducts();
  //   } catch (err) {
  //     console.error('Submit Error:', err);
  //     setMessage(err.response?.data?.message || 'Gagal menyimpan produk!');
  //   }
  // };

  // 🔹 Hapus produk
  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus produk ini?')) return;
    try {
      await axiosInstance.delete(`/products/${id}`);
      setMessage('Produk berhasil dihapus!');
      fetchProducts();
    } catch (err) {
      console.error('Delete Error:', err);
      setMessage('Gagal menghapus produk!');
    }
  };

  // 🔹 Edit produk (redirect to edit page)
  const handleEdit = (id) => {
    navigate(`/admin/products/edit/${id}`);
  };

  // 🔹 Preview gambar sebelum upload - REMOVED
  // const handleImageChange = (e) => {
  //   const file = e.target.files[0];
  //   setForm({ ...form, image: file });
  //   setPreview(URL.createObjectURL(file));
  // };

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold text-primary mb-3 sm:mb-4">🛍️ Kelola Produk</h1>

      {message && <div className="mb-3 sm:mb-4 text-center text-green-600 font-medium bg-green-100 py-2 px-3 rounded dark:bg-green-900 dark:text-green-300">{message}</div>}

      {/* Tombol Tambah Produk */}
      <div className="mb-4 sm:mb-6">
        <Link to="/admin/products/add" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-all inline-flex items-center gap-2">
          ➕ Tambah Produk Baru
        </Link>
      </div>

      {/* FORM TAMBAH / EDIT PRODUK - REMOVED */}
      {/* <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 sm:p-6 mb-6 grid gap-3 md:grid-cols-2">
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
          {form.id && (
            <button type="button" onClick={() => { setForm({ id: null, name: '', price: '', stock: '', description: '', image: null }); setPreview(null); setMessage(''); }} className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition-all dark:bg-gray-600 dark:text-white">
              ❌ Batal Edit
            </button>
          )}
          <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-all">
            {form.id ? '💾 Simpan Perubahan' : '➕ Tambah Produk'}
          </button>
        </div>
      </form> */}

      {/* TABEL PRODUK */}
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
          <thead className="text-xs text-gray-700 uppercase bg-gray-200 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="p-3">
                Gambar
              </th>
              <th scope="col" className="p-3">
                Nama
              </th>
              <th scope="col" className="p-3">
                Harga
              </th>
              <th scope="col" className="p-3">
                Stok
              </th>
              <th scope="col" className="p-3 w-48 hidden md:table-cell">
                Deskripsi
              </th>
              <th scope="col" className="p-3">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="p-3">{p.image ? <img src={`http://localhost:5000/uploads/${p.image}`} alt={p.name} className="w-14 h-14 object-cover rounded-md" /> : <span className="text-gray-400 italic text-xs">No Image</span>}</td>
                <td className="p-3 font-medium text-gray-900 dark:text-white">{p.name}</td>
                <td className="p-3">Rp {Number(p.price).toLocaleString('id-ID')}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3 w-48 hidden md:table-cell text-xs">{p.description || '-'}</td>
                <td className="p-3 flex gap-2 items-center">
                  <button onClick={() => handleEdit(p.id)} className="text-yellow-500 hover:text-yellow-600 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" title="Edit">
                    ✏️
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-600 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" title="Hapus">
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsPage;
