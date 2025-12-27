import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Galerie', path: '/gallery' },
    { name: 'À Propos', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="flex-shrink-0 flex flex-col">
              <span className={`text-xl font-bold leading-tight transition-colors ${scrolled ? 'text-gray-900' : 'text-gray-900 md:text-white'}`}>MULTI TRAVAUX</span>
              <span className="text-sm font-semibold text-orange-500 uppercase tracking-widest group-hover:text-orange-400 transition-colors">BY CHRIS</span>
            </div>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            <div className="flex bg-white/10 backdrop-blur-sm p-1 rounded-full border border-white/20 mr-4">
               {navLinks.map((link) => {
                 const isActive = location.pathname === link.path;
                 return (
                   <Link
                     key={link.name}
                     to={link.path}
                     className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors z-10 ${
                       isActive 
                       ? 'text-orange-500' 
                       : scrolled ? 'text-gray-700 hover:text-orange-500' : 'text-white hover:text-orange-300'
                     }`}
                   >
                     {isActive && (
                       <motion.div
                         layoutId="navbar-indicator"
                         className="absolute inset-0 bg-white rounded-full shadow-sm"
                         transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                         style={{ zIndex: -1 }}
                       />
                     )}
                     {link.name}
                   </Link>
                 );
               })}
            </div>

            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center bg-orange-500 text-white px-5 py-2.5 rounded-full hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-500/30 transform hover:scale-105"
            >
              <Phone className="w-4 h-4 mr-2" />
              {COMPANY_INFO.phone}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}
            >
              {isOpen ? <X className="w-6 h-6 text-gray-900 z-50 relative" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-white md:hidden flex flex-col pt-24 px-6 space-y-6"
          >
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.1 }}
              >
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-2xl font-bold ${
                    location.pathname === link.path ? 'text-orange-500' : 'text-gray-900'
                  }`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="pt-8 border-t border-gray-100"
            >
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center justify-center w-full bg-orange-500 text-white px-6 py-4 rounded-xl text-lg font-bold shadow-xl"
              >
                <Phone className="w-5 h-5 mr-2" />
                Appeler Maintenant
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
