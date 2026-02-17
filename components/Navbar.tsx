import React, { useState, useEffect } from 'react';
import Button from './ui/Button';
import { NavItem } from '../types';
import { Menu, X } from 'lucide-react';

const navItems: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 h-[90px] flex items-center transition-all duration-300 ${
        scrolled ? 'bg-borges-bg/90 backdrop-blur-md border-b border-borges-text/10' : 'bg-transparent'
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="text-xl font-bold uppercase tracking-widest text-borges-text hover:text-borges-accent transition-colors z-50">
          Borges Creative
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-xs uppercase font-bold tracking-[0.12em] text-borges-text hover:text-borges-secondary transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Button variant="primary" className="ml-4">
            Let's Talk
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-borges-text z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-borges-bg flex flex-col items-center justify-center gap-8 md:hidden z-40">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="text-2xl uppercase font-bold text-borges-text hover:text-borges-accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button variant="primary" className="mt-4" onClick={() => setMobileMenuOpen(false)}>
              Let's Talk
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;