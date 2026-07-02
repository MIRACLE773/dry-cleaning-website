import { Link } from 'react-router-dom';
import aboutBg from '../assets/hero-bgg.jpg'; 


function About() {
  const coreValues = [
    {
      icon: '✨',
      title: 'Uncompromising Quality',
      description: 'We don’t just surface clean. We meticulously sanitize, dust, and polish every corner using premium techniques to make your space truly sparkle.'
    },
    {
      icon: '🔒',
      title: 'Absolute Trust & Safety',
      description: 'Your peace of mind is our highest priority. Every professional on our team is fully vetted, background-checked, and highly trained.'
    },
    {
      icon: '🌿',
      title: 'Eco-Friendly Care',
      description: 'We prioritize health-conscious, sustainable cleaning solutions that protect your environment, your family, and your workforce.'
    }
  ];

  return (
    <div 
      className="w-full bg-cover bg-center bg-no-repeat bg-fixed min-h-screen pt-24"
      /* Removed the heavy color tints so your image shows in its true, real color profile */
      style={{ backgroundImage: `url(${aboutBg})` }}
    >
      
      {/* 1. HERO BANNER SECTION */}
      <section className="w-full flex items-center justify-center py-12 md:py-20 text-center">
        <div className="max-w-3xl px-4 bg-white/80 border border-white/40 p-8 rounded-3xl shadow-xl">
          <span className="text-indigo-600 text-xs font-black uppercase tracking-widest bg-indigo-600/10 px-3.5 py-1.5 rounded-full border border-indigo-600/20">
            Who We Are
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mt-5 mb-4 leading-tight">
            Redefining Clean, <br />Elevating Lifestyles
          </h1>
          <p className="text-slate-700 text-base md:text-lg font-bold max-w-xl mx-auto leading-relaxed">
            clean is built on a simple promise: providing pristine spaces through reliable, world-class professional cleaning solutions.
          </p>
        </div>
      </section>

      {/* 2. OUR STORY & MISSION SPLIT */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Narrative Content (No Blur, True Color Image Shows Through) */}
          <div className="lg:col-span-7 space-y-6 bg-white/90 p-6 md:p-8 rounded-3xl border border-slate-200 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600">Our Story</h2>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  Crafting Pristine Environments Since Day One
                </h3>
              </div>
              
              <p className="text-slate-800 text-sm md:text-base leading-relaxed font-bold">
                At GKLEEN, we understand that a clean environment is vital for health, productivity, and mental clarity. Whether it’s a bustling commercial office space or a cozy family apartment, we treat every job with elite precision.
              </p>
              
              <p className="text-slate-700 text-sm leading-relaxed font-medium">
                We started out to eliminate the stress of modern property upkeep. By combining seamless digital booking with highly accountable service crews, we’ve created a cleaning experience that works completely around your busy schedule.
              </p>
            </div>

            {/* Micro Stats Banner Row */}
            <div className="grid grid-cols-3 gap-4 pt-6 mt-6 border-t border-slate-200 text-center lg:text-left">
              <div>
                <p className="text-2xl font-black text-slate-900">99%</p>
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-wide">Satisfaction</p>
              </div>
              <div>
                <p className="text-2xl font-black text-indigo-600">5-Star</p>
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-wide">Rated Crew</p>
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">100%</p>
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-wide">Insured Safe</p>
              </div>
            </div>
          </div>

          {/* Right Block: Core Mission Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-900 to-purple-950 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[320px]">
            <div className="absolute top-0 right-0 transform translate-x-10 -translate-y-10 w-40 h-40 bg-white/5 rounded-full"></div>
            
            <div className="space-y-4 relative z-10">
              <span className="text-2xl bg-white/10 p-2.5 rounded-2xl inline-block shadow-xs">🎯</span>
              <h4 className="text-xl font-black tracking-tight">Our Core Mission</h4>
              <p className="text-indigo-100 text-sm leading-relaxed font-semibold">
                To liberate our clients from manual property chores by delivering tailored, dependable cleaning operations that spark joy, safety, and operational efficiency.
              </p>
            </div>

            <div className="border-t border-white/10 pt-4 mt-6 text-xs text-indigo-200 italic font-bold">
              ✨ Making homes cleaner, healthier, and happier.
            </div>
          </div>

        </div>
      </section>

      {/* 3. CORE VALUES GRID */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2 bg-white/80 p-4 rounded-2xl border border-white/40 shadow-md">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600">What Drives Us</h2>
          <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">The Principles behind GKLEEN</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreValues.map((value, idx) => (
            /* Clear transparency backdrop removed entirely so your true image background details pass cleanly behind text cards */
            <div 
              key={idx} 
              className="bg-white/90 p-6 rounded-2xl border border-slate-200 shadow-xl hover:border-indigo-400 transition-all duration-300 group hover:-translate-y-1"
            >
              <span className="text-2xl inline-block mb-4 p-3 bg-slate-50 rounded-xl border border-slate-100 group-hover:scale-110 transition-transform">
                {value.icon}
              </span>
              <h4 className="text-base font-black text-slate-900 mb-2">{value.title}</h4>
              <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-semibold">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CONVERSION CTA CARD */}
      <section className="max-w-5xl mx-auto px-4 py-12 md:pb-24 text-center">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 max-w-xl mx-auto space-y-6">
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-snug">
              Ready to Experience the Ultimate Shine?
            </h3>
            <p className="text-slate-400 text-xs md:text-sm max-w-sm mx-auto font-bold">
              Schedule your standard, deep, or office breakdown cleaning session via WhatsApp in under 60 seconds.
            </p>
            <div className="pt-2">
              <Link 
                to="/book-now"
                className="inline-flex bg-[#f06449] hover:bg-[#d94f36] text-white font-extrabold text-sm py-3.5 px-8 rounded-xl transition-all duration-200 items-center gap-2 shadow-lg shadow-orange-600/30 hover:scale-[1.02]"
              >
                Book Your Cleaning Now →
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;