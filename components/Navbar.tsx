
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { View } from '../App';

interface NavbarProps {
  setView: (view: View) => void;
  currentView: View;
}

const Navbar: React.FC<NavbarProps> = ({ setView, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', type: 'page', view: 'about' as View },
    { name: 'Services', type: 'anchor', href: '#services' },
    { name: 'Process', type: 'anchor', href: '#process' },
    { name: 'Contact', type: 'anchor', href: '#contact' },
  ];

  const handleNavClick = (link: any) => {
    if (link.type === 'page') {
      setView(link.view);
    } else if (link.type === 'anchor') {
      if (currentView !== 'home') {
        setView('home');
        // Small delay to allow home view to mount before scrolling
        setTimeout(() => {
          const el = document.querySelector(link.href);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-slate-950/90 backdrop-blur-md py-4 border-b border-slate-900' : 'bg-transparent py-8'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button onClick={() => setView('home')} className="flex flex-col text-left outline-none">
          <span className="text-2xl font-serif font-bold tracking-tighter text-gold leading-none">AURELIA</span>
          <span className="text-[8px] tracking-[0.4em] uppercase text-slate-400">Construction</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link)}
              className={`text-sm uppercase tracking-widest transition-colors duration-300 ${(link.type === 'page' && currentView === link.view)
                  ? 'text-gold'
                  : 'text-slate-300 hover:text-gold'
                }`}
            >
              {link.name}
            </button>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick({ type: 'anchor', href: '#contact' }); }}
            className="px-6 py-2 border border-gold/50 text-gold text-sm uppercase tracking-widest hover:bg-gold hover:text-slate-950 transition-all duration-300"
          >
            Consultation
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-slate-950 border-b border-slate-900 py-8 px-6 md:hidden flex flex-col space-y-6"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link)}
                className={`text-left text-lg uppercase tracking-widest border-b border-slate-900 pb-2 ${(link.type === 'page' && currentView === link.view) ? 'text-gold' : 'text-slate-300'
                  }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => handleNavClick({ type: 'anchor', href: '#contact' })}
              className="text-center py-4 bg-gold text-slate-950 font-bold uppercase tracking-widest"
            >
              Request Consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
