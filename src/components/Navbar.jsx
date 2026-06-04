import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 transition-all duration-300 ease-in-out">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-6 max-w-container-max mx-auto">
        <NavLink to="/" className="font-headline-md text-headline-md font-bold text-on-surface">
          CREATIVE.DIR
        </NavLink>
        <div className="hidden md:flex items-center gap-12">
          <NavLink 
            to="/projects" 
            className={({ isActive }) => 
              `font-label-sm text-label-sm uppercase tracking-widest transition-colors ${isActive ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-on-surface'}`
            }
          >
            Work
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `font-label-sm text-label-sm uppercase tracking-widest transition-colors ${isActive ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-on-surface'}`
            }
          >
            About
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              `font-label-sm text-label-sm uppercase tracking-widest transition-colors ${isActive ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-on-surface'}`
            }
          >
            Contact
          </NavLink>
          <NavLink to="/contact" className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-sm hover:opacity-90 transition-opacity duration-300 shadow-lg shadow-primary/20">
            Let's Talk
          </NavLink>
        </div>
        <button className="md:hidden text-on-surface">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}
