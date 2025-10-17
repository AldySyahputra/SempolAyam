import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ChartWrapper from '../../components/ChartWrapper';

const MonthlyEarningsPage = () => {
  const [earningsData, setEarningsData] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchEarningsData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/dashboard/earnings', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEarningsData(res.data);
        console.log("Earnings Data:", res.data);
      } catch (err) {
        console.error('Gagal mengambil data pendapatan:', err);
        setMessage('Gagal mengambil data pendapatan.');
      }
    };
    fetchEarningsData();
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-3 sm:mb-4">💰 Laporan Pendapatan Bulanan</h1>

      {message && <div className="mb-3 sm:mb-4 text-center text-red-600 font-medium bg-red-100 py-2 px-3 rounded dark:bg-red-900 dark:text-red-300">{message}</div>}

      <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md mt-6 sm:mt-8">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-primary">Grafik Pendapatan Bulanan</h2>

        {earningsData.length === 0 ? (
          <p className="text-gray-500 text-sm sm:text-base">Belum ada data pendapatan.</p>
        ) : (
          <ChartWrapper height={400} renderChart={() => (
            <BarChart data={earningsData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="total_earnings" fill="#10b981" barSize={30} />
            </BarChart>
          )} />
        )}
      </div>
    </div>
  );
};

export default MonthlyEarningsPage;
