'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { isAuthenticated, clearAuth, getAuth, AUTH_CHANGE_EVENT } from '@/lib/auth';
import { useState, useEffect } from 'react';
import { Menu, X, CheckCircle, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkAuth = () => {
      const authStatus = isAuthenticated();
      setIsLoggedIn(authStatus);
      if (authStatus) {
        const { user } = getAuth();
        setUserName(user?.name || '');
      } else {
        setUserName('');
      }
    };
    
    checkAuth();
    window.addEventListener(AUTH_CHANGE_EVENT, checkAuth);
    
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, checkAuth);
    };
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    clearAuth();
    setIsLoggedIn(false);
    router.push('/');
  };

  return (
    <motion.header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass-strong shadow-lg' 
          : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <Link href="/" className="flex items-center space-x-2">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <CheckCircle className="h-8 w-8 text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 bg-clip-text" style={{ stroke: 'url(#gradient)' }} />
              </motion.div>
              <span className="font-bold text-xl gradient-text font-poppins">ZeroBounce</span>
              <svg width="0" height="0">
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
            </Link>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-8">
            {['Home', 'Features', 'Pricing', 'About'].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="text-gray-700 dark:text-gray-300 hover:text-transparent hover:bg-gradient-to-r hover:from-indigo-600 hover:via-purple-600 hover:to-cyan-500 hover:bg-clip-text transition-all duration-300 font-medium"
                >
                  {item}
                </Link>
              </motion.div>
            ))}
            {isLoggedIn && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Link 
                  href="/dashboard"
                  className="text-gray-700 dark:text-gray-300 hover:text-transparent hover:bg-gradient-to-r hover:from-indigo-600 hover:via-purple-600 hover:to-cyan-500 hover:bg-clip-text transition-all duration-300 font-medium"
                >
                  Dashboard
                </Link>
              </motion.div>
            )}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            {isLoggedIn ? (
              <>
                <motion.div 
                  className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-lg glass"
                  whileHover={{ scale: 1.05 }}
                >
                  <User className="h-4 w-4" />
                  <span className="text-sm font-medium">{userName}</span>
                </motion.div>
                <Button onClick={handleLogout} variant="outline" size="sm">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button onClick={() => router.push('/login')} variant="ghost" size="sm">
                  Sign In
                </Button>
                <Button onClick={() => router.push('/register')} variant="gradient" size="sm">
                  Sign Up Free
                </Button>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <motion.button
              className="p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="md:hidden py-4 border-t glass"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col space-y-4">
                <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Home
                </Link>
                <Link href="/features" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Features
                </Link>
                <Link href="/pricing" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Pricing
                </Link>
                <Link href="/about" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  About
                </Link>
                {isLoggedIn && (
                  <Link href="/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    Dashboard
                  </Link>
                )}
                {isLoggedIn ? (
                  <Button onClick={handleLogout} variant="outline" className="w-full">
                    Logout
                  </Button>
                ) : (
                  <>
                    <Button onClick={() => router.push('/login')} variant="ghost" className="w-full">
                      Sign In
                    </Button>
                    <Button onClick={() => router.push('/register')} variant="gradient" className="w-full">
                      Sign Up Free
                    </Button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
