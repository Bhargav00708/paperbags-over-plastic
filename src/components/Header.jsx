import React, { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-8 w-8 text-[var(--color-primary)]" />
          <span className="text-xl font-bold font-heading text-[var(--color-primary-dark)]">
            PaperFirst
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-[var(--color-text-med)]">
          <a href="#home" className="hover:text-[var(--color-primary)] transition-colors">Home</a>
          <a href="#why-paper" className="hover:text-[var(--color-primary)] transition-colors">Why Paper?</a>
          <a href="#products" className="hover:text-[var(--color-primary)] transition-colors">Products</a>
          <a href="#contact" className="hover:text-[var(--color-primary)] transition-colors">Contact</a>
          <button className="btn btn-primary">
            Get Quote
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-[var(--color-text-dark)]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 flex flex-col gap-4 shadow-lg absolute w-full">
          <a href="#home" className="block py-2" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#why-paper" className="block py-2" onClick={() => setIsMenuOpen(false)}>Why Paper?</a>
          <a href="#products" className="block py-2" onClick={() => setIsMenuOpen(false)}>Products</a>
          <a href="#contact" className="block py-2" onClick={() => setIsMenuOpen(false)}>Contact</a>
          <button className="btn btn-primary w-full justify-center">
            Get Quote
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
