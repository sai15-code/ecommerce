import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X, Sun, Moon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import React, { useState, useEffect, useRef } from 'react';

export function Layout() {
  const { cartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative">
          
          {/* Mobile Menu Button */}
          <div className="flex-1 md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 -ml-2 text-gray-900 dark:text-white group">
              {mobileMenuOpen ? <X size={20} className="stroke-[1.5] group-hover:scale-110 transition-transform" /> : <Menu size={20} className="stroke-[1.5] group-hover:scale-110 transition-transform" />}
            </button>
          </div>

          {/* Nav Links (Desktop) */}
          <nav className="hidden md:flex flex-1 items-center gap-6 text-sm font-medium tracking-wide">
            <Link to="/" className="text-gray-900 dark:text-gray-100 hover:text-gray-500 dark:hover:text-gray-400 transition-colors uppercase">Home</Link>
            <Link to="/shop" className="text-gray-900 dark:text-gray-100 hover:text-gray-500 dark:hover:text-gray-400 transition-colors uppercase">Shop All</Link>
          </nav>

          {/* Logo */}
          <Link to="/" className="text-xl md:text-2xl font-bold tracking-[0.2em] uppercase whitespace-nowrap absolute left-1/2 -translate-x-1/2 text-black dark:text-white">
            Beyonders
          </Link>

          {/* Actions */}
          <div className="flex-1 flex justify-end items-center gap-3 md:gap-5">
            <button onClick={toggleTheme} className="text-gray-900 dark:text-gray-100 hover:text-gray-500 dark:hover:text-gray-400 transition-colors p-2 group">
              {theme === 'dark' ? <Sun size={20} className="stroke-[1.5] group-hover:scale-110 transition-transform" /> : <Moon size={20} className="stroke-[1.5] group-hover:scale-110 transition-transform" />}
            </button>
            <Link to="/orders" className="text-gray-900 dark:text-gray-100 hover:text-gray-500 dark:hover:text-gray-400 transition-colors p-2 hidden sm:block group">
              <User size={20} className="stroke-[1.5] group-hover:scale-110 transition-transform" />
            </Link>
            <Link to="/cart" className="relative text-gray-900 dark:text-gray-100 hover:text-gray-500 dark:hover:text-gray-400 transition-colors p-2 group">
              <ShoppingBag size={20} className="stroke-[1.5] group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-black dark:bg-white text-white dark:text-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-20 left-0 w-full bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 flex flex-col shadow-lg overflow-hidden transition-all duration-300 origin-top ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="p-4 flex flex-col gap-2 pb-8">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold tracking-widest uppercase py-3 border-b border-gray-50 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-900 dark:text-gray-100 px-2 transition-colors">Home</Link>
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold tracking-widest uppercase py-3 border-b border-gray-50 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-900 dark:text-gray-100 px-2 transition-colors">Shop All</Link>
            <Link to="/shop?category=Heavyweight" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold tracking-widest uppercase text-gray-500 dark:text-gray-400 py-3 border-b border-gray-50 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 px-2 transition-colors">Heavyweight</Link>
            <Link to="/shop?category=Classic" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold tracking-widest uppercase text-gray-500 dark:text-gray-400 py-3 border-b border-gray-50 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 px-2 transition-colors">Classic</Link>
            <div className="flex items-center gap-4 pt-4 px-2">
              <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="text-xs font-semibold tracking-widest uppercase flex items-center gap-2 text-gray-900 dark:text-gray-100 hover:text-gray-500 dark:hover:text-gray-400 transition-colors">
                <User size={16} /> Account
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 text-sm mt-auto transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-bold tracking-[0.2em] uppercase mb-6 block text-black dark:text-white">
              Beyonders
            </Link>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed font-light">
              We focus on one thing: creating the perfect t-shirt. No loud graphics, no compromises on quality.
              Just premium materials and obsessive attention to fit.
            </p>
          </div>
          <div>
            <h3 className="font-semibold uppercase tracking-widest mb-6 text-xs text-black dark:text-white">Shop</h3>
            <ul className="space-y-4 font-light text-gray-500 dark:text-gray-400">
              <li><Link to="/shop" className="hover:text-black dark:hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/shop?category=Heavyweight" className="hover:text-black dark:hover:text-white transition-colors">Heavyweight</Link></li>
              <li><Link to="/shop?category=Classic" className="hover:text-black dark:hover:text-white transition-colors">Classic Core</Link></li>
              <li><Link to="/shop?category=Vintage" className="hover:text-black dark:hover:text-white transition-colors">Vintage Wash</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold uppercase tracking-widest mb-6 text-xs text-black dark:text-white">Support</h3>
            <ul className="space-y-4 font-light text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-100 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4 text-xs text-gray-400">
              <span className="uppercase tracking-wider">© 2026 Beyonders. All rights reserved.</span>
              <span className="hidden md:inline text-gray-300 dark:text-gray-700">|</span>
              <div className="flex items-center gap-2 text-black dark:text-white group cursor-default">
                <span className="text-gray-500">This website made by</span>
                <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#0a1a14] overflow-hidden group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 100 100" className="w-full h-full p-1" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="white" strokeWidth="3" />
                    <text x="50" y="55" fontFamily="Brush Script MT, cursive" fontSize="32" fill="white" textAnchor="middle" dominantBaseline="middle" transform="rotate(-10 50 50)">Artzsai</text>
                  </svg>
                </div>
                <span className="font-semibold tracking-wide ml-1">Sai</span>
              </div>
            </div>
            <div className="flex gap-6 text-xs uppercase tracking-wider text-gray-400">
              <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
