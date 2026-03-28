import React, { useState, useEffect } from 'react';
import Button from './ui/Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-cyan-600 text-white px-4 py-2 rounded z-50"
      >
        Skip to main content
      </a>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 flex-shrink-0" aria-label="Aquatech Home">
            <svg className={`w-8 h-8 ${isScrolled ? 'text-cyan-600' : 'text-white'}`} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <path d="M16 2C16 2 6 12 6 20a10 10 0 0020 0c0-8-10-18-10-18zm0 24a6 6 0 01-6-6c0-4 4-10 6-12 2 2 6 8 6 12a6 6 0 01-6 6z"/>
              <circle cx="16" cy="20" r="3"/>
            </svg>
            <span className={`text-xl font-bold ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              Aquatech
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors hover:text-cyan-500 ${
                  isScrolled ? 'text-slate-700' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Contact */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+15551234567" 
              className={`text-sm font-medium ${isScrolled ? 'text-slate-600' : 'text-white/80'}`}
              aria-label="Call us at +1 555 123 4567"
            >
              📞 +1 (555) 123-4567
            </a>
            <Button 
              variant={isScrolled ? 'primary' : 'accent'} 
              size="sm" 
              href="#contact"
            >
              Request a Demo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <Button 
              variant="accent" 
              size="sm" 
              href="#contact"
              className="!px-3 !py-2 !text-sm"
            >
              Demo
            </Button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                isScrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <nav className="bg-white border-t border-slate-200 px-4 py-4 space-y-1" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="block px-4 py-3 text-slate-700 font-medium rounded-lg hover:bg-slate-100 transition-colors min-h-[48px] flex items-center"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-200 mt-2">
            <a 
              href="tel:+15551234567" 
              className="block px-4 py-3 text-slate-600 min-h-[48px] flex items-center"
            >
              📞 +1 (555) 123-4567
            </a>
            <a 
              href="mailto:hello@aquatech.example" 
              className="block px-4 py-3 text-slate-600 min-h-[48px] flex items-center"
            >
              ✉️ hello@aquatech.example
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
