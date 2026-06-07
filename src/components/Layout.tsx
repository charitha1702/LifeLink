import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth, UserRole } from '@/src/context/AuthContext';
import { Droplets, User, LogOut, Menu, X, Heart, MapPin, Bell, Trophy } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = user ? [
    { name: 'Home', path: '/' },
    { name: 'Dashboard', path: user.role === UserRole.ADMIN ? '/admin' : user.role === UserRole.HOSPITAL ? '/hospital' : user.role === UserRole.LABORATORY ? '/lab' : '/donor' }
  ] : [
    { name: 'Home', path: '/' },
    { name: 'Login', path: '/login' },
    { name: 'Register', path: '/signup' }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 w-full">
            
            {/* Left: LifeLink logo */}
            <div className="flex items-center space-x-2 shrink-0">
              <Link to="/" className="flex items-center space-x-2">
                <Droplets className="h-8 w-8 text-primary animate-pulse" />
                <span className="text-2xl font-black text-gray-950 tracking-tight">LifeLink</span>
              </Link>
              <div className="hidden lg:block h-4 w-[1px] bg-gray-200 mx-2" />
              <p className="hidden lg:block text-[10px] font-black text-gray-400 uppercase tracking-widest">
                Ecosystem Node
              </p>
            </div>

            {/* Center-Right Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6 shrink-0">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-gray-650 hover:text-primary font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              {user && (
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className="flex items-center justify-center h-9 w-9 text-gray-500 hover:text-primary hover:bg-gray-50 rounded-full transition-all border border-gray-200"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              )}
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-primary p-2"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
            >
              <div className="px-4 pt-4 pb-6 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-gray-750 hover:text-primary hover:bg-gray-50 rounded-xl transition-all"
                  >
                    {link.name}
                  </Link>
                ))}
                
                {user && (
                  <div className="pt-3 border-t border-gray-100">
                    <button
                      onClick={() => { logout(); navigate('/'); setIsMenuOpen(false); }}
                      className="flex items-center justify-center gap-2 w-full text-center px-3 py-3 text-sm font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-2">
              <Droplets className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-gray-900">LifeLink</span>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">© 2026 LifeLink Ecosystem. All rights reserved.</p>
              <p className="text-gray-500 text-xs mt-1 font-bold">Contact: support@lifelink.org</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
