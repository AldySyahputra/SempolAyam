import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Admin/Sidebar';
import { FaBars, FaTimes } from 'react-icons/fa';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar (akan menerima state) */}
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : ''}`}> {/* Main content area */}
        {/* Toggle Button untuk Mobile */}
        <header className="lg:hidden flex justify-between items-center bg-white dark:bg-gray-800 p-4 shadow-md">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-600 dark:text-gray-300 text-2xl">
            {isSidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">Admin Panel</h1>
          <div></div> {/* Placeholder for right-aligned items if any */}
        </header>
        
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
