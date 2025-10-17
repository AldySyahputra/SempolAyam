import React from 'react';
import Navbar from '../components/Navbar/Navbar';

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900">{children}</main>
    </>
  );
};

export default MainLayout;
