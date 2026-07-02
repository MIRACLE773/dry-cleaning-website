import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.png';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-transparent z-50 flex justify-between items-center px-6 py-6 md:px-16 text-white">
      
      {/* Brand Container - ml-4 md:ml-10 shifts it more to the right away from the edge */}
      <div className="flex items-center gap-3 ml-2 md:ml-8">
        <img 
          src={logoImg} 
          alt="CLEAN Logo" 
          /* w-12 h-12 rounded-full forces the logo image into a perfect circle */
          className="w-12 h-12 rounded-full object-cover border border-white/20 shadow-md"
          onError={(e) => { 
            e.target.style.display = 'none'; 
          }} 
        />
        {/* The write-up text sitting perfectly at the side */}
        <span className="text-2xl font-black tracking-wide text-[#00a8b5]">
          CLEAN
        </span>
      </div>

      {/* Hamburger menu for phone */}
      <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden flex flex-col gap-1.5 focus:outline-none z-50">
        <span className={`h-0.5 w-6 bg-white transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`h-0.5 w-6 bg-white transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
        <span className={`h-0.5 w-6 bg-white transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>

      {/* Dropdown list for phone, straight line for desktop */}
      <nav className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:relative top-full left-0 w-full md:w-auto bg-slate-900 md:bg-transparent p-6 md:p-0 text-center gap-6 md:gap-10 items-center font-semibold border-t border-slate-800 md:border-none`}>
        <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-[#00a8b5] transition">Home</Link>
        <Link to="/services" onClick={() => setIsMenuOpen(false)} className="hover:text-[#00a8b5] transition">Services</Link>
        <Link to="/about" onClick={() => setIsMenuOpen(false)} className="hover:text-[#00a8b5] transition">About</Link>
        <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-[#00a8b5] transition">Contact</Link>
        <Link to="/book-now" onClick={() => setIsMenuOpen(false)} className="block w-full md:w-auto bg-[#00a8b5] text-white px-6 py-2.5 rounded-full hover:bg-[#00c9a7] transition shadow-xs">
          Book Now
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;