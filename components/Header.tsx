
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ease-in-out ${
          isScrolled || isMobileMenuOpen ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex flex-col group" onClick={() => setIsMobileMenuOpen(false)}>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              IRAVANI <span className="font-light text-slate-500 group-hover:text-blue-600 transition-colors">CPA</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-slate-400">
              Professional Corporation
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-all relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              className="bg-slate-900 text-white px-7 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-slate-200 hover:shadow-blue-100 transform hover:-translate-y-0.5"
            >
              Client Portal
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden relative z-[70] p-2 text-slate-900 hover:bg-slate-50 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[55] transition-all duration-500 ease-in-out ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Menu Content */}
        <div 
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="pt-24 px-8 pb-8 flex flex-col h-full">
            <div className="flex-grow space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Navigation</p>
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`flex items-center justify-between text-2xl font-bold text-slate-900 py-4 border-b border-slate-50 hover:text-blue-600 transition-all transform ${
                    isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                  }`}
                  style={{ transitionDelay: `${100 + idx * 50}ms` }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                  <ArrowRight size={20} className="text-slate-300" />
                </a>
              ))}
            </div>

            <div className={`mt-auto space-y-4 pt-8 transform transition-all duration-500 delay-300 ${
              isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <a 
                href="#contact"
                className="block w-full bg-blue-600 text-white text-center py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-100 hover:bg-blue-700 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Client Portal
              </a>
              <div className="text-center">
                <p className="text-sm text-slate-500 font-medium">Need help?</p>
                <a href="tel:9055082200" className="text-blue-600 font-bold">(905) 508-2200</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
