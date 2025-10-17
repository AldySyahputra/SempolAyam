import axios from 'axios';

const axiosInstance = axios.create({
  // Ganti ini jika backend berjalan di port yang berbeda atau domain yang berbeda
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    // Ambil token dari Local Storage
    const token = localStorage.getItem('token');
    if (token) {
      // Sertakan token dalam format Bearer
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
