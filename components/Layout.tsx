
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout: React.FC = () => {
  return (
    <>
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-blue-600 focus:text-white focus:p-4 focus:rounded-md focus:ring-4 focus:ring-blue-300"
      >
        Saltar al contenido principal
      </a>
      
      <header role="banner" className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <Navbar />
      </header>

      <main id="main-content" role="main" className="flex-grow">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default Layout;
