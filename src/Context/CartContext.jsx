import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Buat Context
const CartContext = createContext();

// 2. Custom Hook untuk mempermudah penggunaan
export const useCart = () => {
  return useContext(CartContext);
};

// 3. Provider Component
export const CartProvider = ({ children }) => {
  // Ambil data dari localStorage saat inisialisasi
  const [cart, setCart] = useState(() => {
    const localCart = localStorage.getItem('cart');
    return localCart ? JSON.parse(localCart) : [];
  });

  // State untuk mengontrol tampilan modal keranjang
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Side Effect: Simpan perubahan keranjang ke localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Fungsi untuk menambah/mengurangi item
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        // Jika sudah ada, tambahkan kuantitas
        return prevCart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      } else {
        // Jika belum ada, tambahkan item baru
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    // Buka keranjang setelah ditambahkan
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id) => {
    setCart((prevCart) => prevCart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
  };

  const decreaseQuantity = (id) => {
    setCart(
      (prevCart) =>
        prevCart
          .map((item) => {
            if (item.id === id) {
              // Jika kuantitas lebih dari 1, kurangi. Jika 1, biarkan.
              return { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 };
            }
            return item;
          })
          .filter((item) => item.quantity > 0) // Opsional: hapus jika kuantitas jadi 0
    );
  };

  // Fungsi untuk mengosongkan keranjang
  const clearCart = () => {
    setCart([]);
  };

  // Hitung total item (badge di keranjang)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Hitung total harga
  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  const value = {
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart, // ✅ Tambahkan clearCart di sini
    totalItems,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
