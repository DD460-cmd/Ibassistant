import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Главная', href: '/#home' },
    { name: 'Услуги', href: '/#services' },
    { name: 'ПО', href: '/#software' },
    { name: 'Клиенты', href: '/#clients' },
    { name: 'Контакты', href: '/#contacts' },
  ];

  // If we are on the Rosta page, we want the navbar to always have a solid background
  const isSolidBg = isScrolled || location.pathname !== '/';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolidBg ? 'bg-slate-950/90 backdrop-blur-lg border-b border-white/5 shadow-2xl shadow-black/50 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="https://static.tildacdn.pro/tild3764-6564-4635-a461-326332643035/Frame_3.svg" 
              alt="IB Assistant Logo" 
              className="w-10 h-10 object-contain"
            />
            <span className={`font-bold text-xl tracking-tight text-white`}>
              Assistant
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium hover:text-brand-500 transition-colors text-slate-200`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:+77760626272"
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
            >
              <Phone className="w-4 h-4" />
              +7 776 062 6272
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 text-white`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-slate-900 shadow-lg border-t border-slate-800 py-4 px-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-200 font-medium py-2 border-b border-slate-800"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+77760626272"
            className="flex items-center justify-center gap-2 bg-brand-600 text-white px-4 py-3 rounded-lg font-medium mt-2"
          >
            <Phone className="w-5 h-5" />
            +7 776 062 6272
          </a>
        </motion.div>
      )}
    </header>
  );
}
