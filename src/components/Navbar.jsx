import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Work', path: '/projects' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 transition-all duration-300 ease-in-out">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-6 max-w-container-max mx-auto">
        <NavLink to="/" className="font-headline-md text-headline-md font-bold text-on-surface z-50">
          CREATIVE.DIR
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <NavLink 
              key={link.path}
              to={link.path} 
              className={({ isActive }) => 
                `font-label-sm text-label-sm uppercase tracking-widest transition-colors ${isActive ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-on-surface'}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink to="/contact" className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-sm hover:opacity-90 transition-opacity duration-300 shadow-lg shadow-primary/20">
            Let's Talk
          </NavLink>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-on-surface z-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="material-symbols-outlined">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>

        {/* Mobile Navigation Overlay */}
        <div className={`fixed inset-0 bg-surface z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
          {navLinks.map((link) => (
            <NavLink 
              key={link.path}
              to={link.path} 
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) => 
                `font-headline-md text-headline-md uppercase tracking-widest transition-colors ${isActive ? 'text-primary font-bold' : 'text-on-surface-variant'}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink 
            to="/contact" 
            onClick={() => setIsMenuOpen(false)}
            className="bg-primary text-on-primary px-12 py-4 rounded-full font-label-sm uppercase tracking-widest shadow-xl shadow-primary/20"
          >
            Let's Talk
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
