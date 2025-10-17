// src/App.jsx (FINAL SCRIPT)

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

// 🔹 Components & Context
import Navbar from './components/Navbar/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './Context/AuthContext';
import { CartProvider } from './Context/CartContext';

// 🔹 User Pages
import Home from './pages/Home/Home';
import TentangKami from './pages/TentangKami/TentangKami';
import Contact from './pages/Contact/Contact';
// 💡 PERBAIKAN PATH: Asumsi Login dan Register ada di folder Auth
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Product from './components/Product/Product';
import ProductDetail from './pages/Product/ProductDetail';
import ProfilePage from './pages/Profile/ProfilePage';

// 🟢 Checkout & Success
import Checkout from './pages/Checkout/Checkout';
import OrderSuccess from './pages/Checkout/OrderSuccess';

// 🔹 Admin Pages
import AdminLayout from './pages/Admin/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import ProductsPage from './pages/Admin/ProductsPage';
import UsersPage from './pages/Admin/UsersPage';
import AdminOrders from './pages/Admin/AdminOrders';
import AddProductPage from './pages/Admin/AddProductPage'; // Import new AddProductPage
import EditProductPage from './pages/Admin/EditProductPage'; // Import new EditProductPage
import MonthlyEarningsPage from './pages/Admin/MonthlyEarningsPage'; // Import new MonthlyEarningsPage

// 🧩 Layout untuk User (dengan Navbar)
const MainLayout = ({ children }) => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen text-2xl font-semibold text-primary">Memuat Aplikasi...</div>;
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900">{children}</main>
    </>
  );
};

// 🚀 Komponen Utama
const App = () => {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* 🌐 Halaman Public */}
            <Route
              path="/"
              element={
                <MainLayout>
                  <Home />
                </MainLayout>
              }
            />
            <Route
              path="/tentang-kami"
              element={
                <MainLayout>
                  <TentangKami />
                </MainLayout>
              }
            />
            <Route
              path="/contact"
              element={
                <MainLayout>
                  <Contact />
                </MainLayout>
              }
            />
            <Route
              path="/login"
              element={
                <MainLayout>
                  <Login />
                </MainLayout>
              }
            />
            <Route
              path="/register"
              element={
                <MainLayout>
                  <Register />
                </MainLayout>
              }
            />
            <Route
              path="/produk"
              element={
                <MainLayout>
                  <Product />
                </MainLayout>
              }
            />
            <Route
              path="/product/:id"
              element={
                <MainLayout>
                  <ProductDetail />
                </MainLayout>
              }
            />
            {/* 🛒 Checkout (Rute Terproteksi) */}
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <Checkout />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            {/* ✅ Order Success (Rute Terproteksi) */}
            <Route
              path="/order-success"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <OrderSuccess />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            {/* 👤 Profile User (Rute Terproteksi) */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <ProfilePage />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            {/* 🔒 ROUTE ADMIN (Rute Terproteksi dengan Role) */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              {/* Nested Routes Admin */}
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="products" element={<ProductsPage />} />
              <Route path="products/add" element={<AddProductPage />} /> {/* New route for adding products */}
              <Route path="products/edit/:id" element={<EditProductPage />} /> {/* New route for editing products */}
              <Route path="users" element={<UsersPage />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="earnings" element={<MonthlyEarningsPage />} /> {/* New route for monthly earnings */}
            </Route>
            {/* ❌ 404 Page */}
            <Route path="*" element={<div className="flex justify-center items-center h-screen text-2xl text-gray-600 dark:text-gray-300">404 | Halaman tidak ditemukan</div>} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
