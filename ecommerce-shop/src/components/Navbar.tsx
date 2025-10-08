import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, Home, Store, Users, MessageCircle, Moon, Sun, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const location = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Navigation items
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Shop', path: '/shop', icon: Store },
    { name: 'About', path: '/about', icon: Users },
    { name: 'Contact', path: '/contact', icon: MessageCircle },
  ];

  return (
    <nav className="bg-slate-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-purple-600 rounded-lg flex items-center justify-center"
            >
              <span className="text-white font-bold text-lg">S</span>
            </motion.div>
            <span className="text-xl font-bold text-slate-100">ShopHub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-emerald-400 bg-emerald-900/30'
                      : 'text-slate-300 hover:text-emerald-400 hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Auth links, Theme Toggle + Cart Icon */}
          {isAuthenticated ? (
            <div className="hidden md:flex items-center space-x-3 mr-2">
              {isAdmin && (
                <Link 
                  to="/admin" 
                  className={`px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                    location.pathname === '/admin'
                      ? 'text-emerald-400 bg-emerald-900/30'
                      : 'text-slate-300 hover:text-emerald-400 hover:bg-slate-700'
                  }`}
                >
                  Admin
                </Link>
              )}
              <button onClick={logout} className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm text-slate-300 hover:text-emerald-400 hover:bg-slate-700">
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-3 mr-2">
              <Link 
                to="/login" 
                className={`px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                  location.pathname === '/login'
                    ? 'text-white bg-emerald-500'
                    : 'text-slate-300 hover:text-emerald-400 hover:bg-slate-700'
                }`}
              >
                Login
              </Link>
              <Link 
                to="/signup" 
                className={`px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                  location.pathname === '/signup'
                    ? 'text-white bg-purple-600'
                    : 'text-white bg-purple-600 hover:bg-purple-700'
                }`}
              >
                Sign Up
              </Link>
            </div>
          )}
          <Link
            to="/cart"
            className="relative p-2 text-slate-300 hover:text-emerald-400 transition-colors duration-200"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium"
                >
                  {totalItems > 99 ? '99+' : totalItems}
                </motion.span>
              )}
            </motion.div>
          </Link>

          <button
            onClick={toggleTheme}
            className="ml-2 p-2 rounded-md text-slate-300 hover:text-emerald-400 transition-colors duration-200"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-slate-300 hover:text-emerald-400 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-800 border-t border-slate-700"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={closeMobileMenu}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-emerald-400 bg-emerald-900/30'
                        : 'text-slate-300 hover:text-emerald-400 hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile auth row */}
      <div className="md:hidden border-t border-slate-700 bg-slate-800">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-slate-300 hover:text-emerald-400 transition-colors duration-200"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
          <div>
            {isAuthenticated ? (
              <button onClick={logout} className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm text-slate-300 hover:text-emerald-400 hover:bg-slate-700">
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                <Link 
                  to="/login" 
                  onClick={closeMobileMenu} 
                  className={`px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                    location.pathname === '/login'
                      ? 'text-white bg-emerald-500'
                      : 'text-slate-300 hover:text-emerald-400 hover:bg-slate-700'
                  }`}
                >
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  onClick={closeMobileMenu} 
                  className={`px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                    location.pathname === '/signup'
                      ? 'text-white bg-purple-600'
                      : 'text-white bg-purple-600 hover:bg-purple-700'
                  }`}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
