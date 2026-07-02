import { Link } from 'react-router-dom';
import bgImg from '../assets/hero-bg.jpg';

function Home() {
  return (
    <section 
      className="relative min-h-screen flex items-center px-6 md:px-24 pt-20 bg-cover bg-center" 
      /* Changed from 255 (white) to 0 (black) for a dark, sleek overlay */
      style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.6)), url(${bgImg})` }}
    >
      <div className="max-w-2xl text-left">
        
        {/* Glassmorphism dark mode badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-xs text-sm font-semibold text-gray-100 mb-6 border border-white/20">
          <span>❤️</span> Trusted by 1,000+ people
        </div>
        
        {/* Changed text from slate-900 to white */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-4">
          Book Professional <span className="text-[#00a8b5] block md:inline">Home Cleaning</span> & Laundry in Minutes
        </h1>
        
        {/* Changed paragraph text from gray-600 to gray-300 */}
        <p className="text-lg text-gray-300 mb-8 max-w-lg">
          Convenient online booking. Trusted cleaners, spotless homes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Primary Button stays the same (Teal) */}
          <Link to="/book-now" className="px-8 py-4 bg-[#00a8b5] text-white font-semibold rounded-lg shadow-lg shadow-cyan-600/20 hover:bg-[#00c9a7] transition text-center">
            Book a Cleaning →
          </Link>
          
          {/* Secondary button changed to a sleek transparent outline for dark mode */}
          <Link to="/services" className="px-8 py-4 bg-transparent text-white font-semibold rounded-lg border border-white/50 hover:bg-white/10 transition text-center backdrop-blur-sm">
            View Details
          </Link>
        </div>
        
      </div>
    </section>
  );
}

export default Home;