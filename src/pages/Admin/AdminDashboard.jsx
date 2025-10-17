// src/pages/admin/AdminDashboard.jsx
import React, { useEffect, useState } from 'react'; // Removed useRef
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts'; // Added LineChart, Line
import ChartWrapper from '../../components/ChartWrapper'; // Import ChartWrapper
import { Link } from 'react-router-dom'; // Import Link

const AdminDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [stats, setStats] = useState({ users: 0, products: 0, orders: 0 });
  const [salesData, setSalesData] = useState([]);
  // const [isMounted, setIsMounted] = useState(false); // State for conditional rendering - REMOVED
  // const containerRef = useRef(null); // Ref for the chart container - REMOVED
  // const [dimensions, setDimensions] = useState({ width: 0, height: 0 }); // State for chart dimensions - REMOVED

  // useEffect(() => {
  //   // Set a timeout to ensure DOM is ready before mounting ResponsiveContainer
  //   const timer = setTimeout(() => {
  //     setIsMounted(true);
  //   }, 100); // Small delay (e.g., 100ms)

  //   return () => clearTimeout(timer); // Cleanup on unmount
  // }, []);

  // Effect to measure container dimensions - REMOVED
  // useEffect(() => {
  //   const updateDimensions = () => {
  //     if (containerRef.current) {
  //       setDimensions({
  //         width: containerRef.current.offsetWidth,
  //         height: containerRef.current.offsetHeight,
  //       });
  //     }
  //   };
  //   updateDimensions(); // Set dimensions on initial mount
  //   window.addEventListener('resize', updateDimensions); // Update on window resize
  //   return () => window.removeEventListener('resize', updateDimensions); // Cleanup
  // }, []);

  // 🔹 Ambil data statistik
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/dashboard/stats', {
          headers: { Authorization: `Bearer ${token}` },
        });

        setStats(res.data);
      } catch (err) {
        console.error('Gagal mengambil data dashboard:', err);
      }
    };

    fetchDashboardData();
  }, []);

  // 🔹 Ambil data grafik penjualan
  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/dashboard/sales', {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Pastikan data sesuai format recharts
        setSalesData(res.data);
        console.log('Sales Data:', res.data); // Add this line
      } catch (err) {
        console.error('Gagal mengambil data penjualan:', err);
      }
    };

    fetchSalesData();
  }, []);

  // 💰 Ambil data pendapatan bulanan
  // useEffect(() => {
  //   const fetchEarningsData = async () => {
  //     try {
  //       const token = localStorage.getItem('token');
  //       const res = await axios.get('http://localhost:5000/api/dashboard/earnings', {
  //         headers: { Authorization: `Bearer ${token}` },
  //       });
  //       setEarningsData(res.data);
  //       console.log("Earnings Data:", res.data);
  //     } catch (err) {
  //       console.error('Gagal mengambil data pendapatan:', err);
  //     }
  //   };
  //   fetchEarningsData();
  // }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-3 sm:mb-4">Dashboard Admin</h1>
      <p className="text-gray-700 dark:text-gray-300 mb-4 sm:mb-6 text-sm sm:text-base">
        Selamat datang, <span className="font-semibold">{user?.name}</span> 👋
      </p>

      {/* Statistik Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-5 rounded-lg shadow-md">
          <h2 className="text-base sm:text-lg font-semibold">Total Produk</h2>
          <p className="text-2xl sm:text-3xl font-bold text-primary mt-1 sm:mt-2">{stats.products}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 sm:p-5 rounded-lg shadow-md">
          <h2 className="text-base sm:text-lg font-semibold">Total Pengguna</h2>
          <p className="text-2xl sm:text-3xl font-bold text-primary mt-1 sm:mt-2">{stats.users}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 sm:p-5 rounded-lg shadow-md">
          <h2 className="text-base sm:text-lg font-semibold">Total Pesanan</h2>
          <p className="text-2xl sm:text-3xl font-bold text-primary mt-1 sm:mt-2">{stats.orders}</p>
        </div>
      </div>

      {/* Grafik Penjualan Bulanan */}
      <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-primary">📈 Grafik Penjualan Bulanan</h2>

        {salesData.length === 0 ? (
          <p className="text-gray-500 text-sm sm:text-base">Belum ada data penjualan.</p>
        ) : (
          <ChartWrapper height={300} renderChart={() => (
            <LineChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="total_sales" stroke="#f97316" strokeWidth={2} />
            </LineChart>
          )} />
        )}
      </div>

      {/* Link ke Laporan Pendapatan Bulanan */}
      <div className="mt-6 sm:mt-8 text-center">
        <Link to="/admin/earnings" className="bg-indigo-600 text-white px-5 py-2 rounded-md hover:bg-indigo-700 transition-colors text-base font-semibold">
          Lihat Laporan Pendapatan Bulanan
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
