import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MapPin, Crown, Shield, MessageCircle } from 'lucide-react';

// Memoize navigation items to prevent re-renders
const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Fleet', path: '/fleet' },
  { name: 'Services', path: '/services' },
  { name: 'Deals', path: '/deals' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' }
];

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Optimize scroll handler with throttling
  useEffect(() => {
    let rafId: number;
    
    const handleScroll = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      
      rafId = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 50);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled 
          ? 'bg-gray-900/95 backdrop-blur-md shadow-xl border-b border-luxury-gold/20' 
          : 'bg-gradient-to-b from-black/60 to-transparent backdrop-blur-sm'
      }`}
      style={{ willChange: 'transform', contain: 'layout' }}
    >
      {/* Top Bar - Desktop Only */}
      <div className={`hidden lg:block border-b transition-all duration-300 ${
        isScrolled 
          ? 'border-luxury-gold/20 bg-gray-800/50' 
          : 'border-luxury-gold/30 bg-black/30'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10 text-sm">
            <div className={`flex items-center space-x-6 ${
              isScrolled ? 'text-gray-300' : 'text-white/90'
            }`}>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-luxury-gold" />
                <span>24/7 Service: (855) 551-1808</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-luxury-gold" />
                <span>WhatsApp: (786) 822-5815</span>
              </div>
            </div>
            <div className={`flex items-center space-x-4 ${
              isScrolled ? 'text-gray-300' : 'text-white/90'
            }`}>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-luxury-gold" />
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-2">
                <Crown className="w-4 h-4 text-luxury-gold" />
                <span>Premium Service Since 2015</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 lg:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative will-change-transform"
            >
              {/* Logo Design */}
              <div className="bg-gradient-to-br from-luxury-gold via-luxury-gold to-luxury-gold p-3 rounded-xl shadow-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-white/20 to-transparent"></div>
                <div className="relative flex items-center justify-center">
                  <Crown className="w-8 h-8 text-luxury-black" />
                </div>
              </div>
            </motion.div>
            <div className="hidden sm:block">
              <div className={`font-display font-bold text-2xl lg:text-3xl transition-colors ${
                isScrolled ? 'text-white' : 'text-white'
              }`}>
                Liberty
              </div>
              <div className={`font-body text-sm lg:text-base font-medium -mt-1 transition-colors ${
                'text-luxury-gold'
              }`}>
                LIMO RENTALS
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-body font-semibold text-lg transition-all duration-300 hover:scale-105 relative group will-change-transform px-4 py-2 rounded-lg ${
                  location.pathname === item.path 
                    ? 'text-luxury-gold bg-luxury-gold/10 shadow-lg' 
                    : isScrolled 
                      ? 'text-white hover:text-luxury-gold hover:bg-luxury-gold/10' 
                      : 'text-white hover:text-luxury-gold hover:bg-white/10'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-4 right-4 h-0.5 bg-luxury-gold transition-all duration-300 transform origin-left ${
                  location.pathname === item.path 
                    ? 'scale-x-100' 
                    : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link
              to="/quote"
              className="bg-gradient-to-r from-luxury-gold to-yellow-500 text-gray-900 px-4 xl:px-8 py-2 xl:py-3 rounded-full font-body font-bold text-sm xl:text-lg hover:shadow-xl hover:shadow-luxury-gold/30 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 will-change-transform border-2 border-transparent hover:border-white/20 whitespace-nowrap"
            >
              <span className="hidden xl:inline">Get Free Quote</span>
              <span className="xl:hidden">Quote</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <Link
              to="/quote"
              className="bg-gradient-to-r from-luxury-gold to-yellow-500 text-gray-900 px-3 py-2 rounded-full font-body font-bold text-xs hover:shadow-lg transition-all duration-300 transform hover:scale-105 will-change-transform whitespace-nowrap"
            >
              Quote
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg transition-colors text-theme-primary hover:bg-theme-primary/10 will-change-transform"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-theme-primary/95 backdrop-blur-md border-t border-luxury-silver/20"
            style={{ contain: 'layout' }}
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={`block font-body font-medium text-lg py-3 transition-colors duration-200 ${
                      location.pathname === item.path ? 'text-luxury-blue' : 'text-theme-primary hover:text-luxury-gold'
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <div className="border-t border-luxury-silver/20 pt-4 space-y-4">
                <div className="flex items-center space-x-2 text-theme-secondary">
                  <Phone className="w-4 h-4" />
                  <span className="font-body">(855) 551-1808</span>
                </div>
                <Link
                  to="/quote"
                  className="block btn-theme-primary px-6 py-4 rounded-full font-body font-semibold text-center text-lg transition-all duration-300"
                >
                  Get Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;