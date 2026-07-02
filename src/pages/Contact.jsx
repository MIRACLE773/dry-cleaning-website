import { useState } from 'react';
import bgImg from '../assets/hero-bgg.jpg';

function Contact() {
  // Robust state matrix for client communication pipeline
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    // Enterprise outbox compilation strategy: Routes clean structured data straight to WhatsApp channel
    const formattedMessage = `📧 *GKLEEN Digital Portal Message* 📧\n
👤 *Sender Name:* ${formState.name}
✉️ *Email Address:* ${formState.email}
📌 *Subject Heading:* ${formState.subject}
💬 *Message Content:* ${formState.message}`;

    const targetLine = "2348103133944"; // Cleaned protocol line parsing
    const gatewayUrl = `https://wa.me/${targetLine}?text=${encodeURIComponent(formattedMessage)}`;
    
    window.open(gatewayUrl, '_blank');
  };

  return (
    <div 
      className="w-full bg-cover bg-center bg-no-repeat bg-fixed min-h-screen pt-28 pb-16 px-4 md:px-8 flex items-center justify-center"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="w-full max-w-6xl bg-white/95 rounded-3xl border border-slate-200/60 shadow-2xl p-6 md:p-10">
        
        {/* Core Grid Matrix Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* ========================================== */}
          {/* COLUMN 1: CORPORATE CHANNELS & OPERATION LABELS */}
          {/* ========================================== */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-slate-900 text-white p-8 md:p-10 rounded-2xl relative overflow-hidden shadow-xl">
            {/* Ambient Corner Vector Mask */}
            <div className="absolute bottom-0 right-0 w-36 h-36 bg-indigo-500/10 rounded-full blur-3xl"></div>
            
            <div className="space-y-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20">
                  Connect With Us
                </span>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white mt-4">
                  Get In Touch <br />CLEAN
                </h1>
                <p className="text-slate-400 text-xs md:text-sm font-medium mt-2 leading-relaxed">
                  Have questions regarding property mapping, deep sanitization metrics, or corporate service accounts? Drop a message.
                </p>
              </div>

              {/* Secure Endpoint Cards Stack */}
              <div className="space-y-4 pt-4">
                
                {/* Channel: Email Wire */}
                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-indigo-500/30 transition">
                  <span className="text-xl p-2.5 bg-indigo-600/20 rounded-lg text-indigo-400">✉️</span>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Communication</p>
                    <a href="mailto:miraclejoseph896@gmail.com" className="text-sm font-bold text-white hover:text-indigo-300 transition">
                      miraclejoseph896@gmail.com
                    </a>
                  </div>
                </div>

                {/* Channel: Voice Wire */}
                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-indigo-500/30 transition">
                  <span className="text-xl p-2.5 bg-indigo-600/20 rounded-lg text-indigo-400">📞</span>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Support Desk Hotline</p>
                    <a href="tel:+2347069349550" className="text-sm font-bold text-white hover:text-indigo-300 transition">
                      +234 810 313 3944
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Corporate Timeline Block */}
            <div className="border-t border-white/10 pt-6 mt-8 space-y-1 text-xs text-slate-400">
              <p className="font-bold text-white uppercase tracking-wider text-[10px]">Operational Availability</p>
              <p className="font-medium">Monday — Saturday: 8:00 AM — 6:00 PM</p>
              <p className="italic text-indigo-400 font-medium">✨ Responses dispatched in under 15 minutes.</p>
            </div>
          </div>

          {/* ========================================== */}
          {/* COLUMN 2: SECURE INTERACTION DISPATCH PORTAL */}
          {/* ========================================== */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Send An Instant Message</h2>
              <p className="text-slate-500 text-xs font-semibold mt-1">Fill out the encrypted transmission matrix below to ping our operations lead.</p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              {/* Row Split: Client Meta Verification */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1.5">Your Name</label>
                  <input 
                    type="text"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name" 
                    className="w-full text-xs px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1.5">Email Address</label>
                  <input 
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleInputChange}
                    placeholder="name@domain.com" 
                    className="w-full text-xs px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  />
                </div>
              </div>

              {/* Field: Classification Routing Selection */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1.5">Subject Classification</label>
                <select 
                  name="subject"
                  value={formState.subject}
                  onChange={handleInputChange}
                  className="w-full text-xs px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                >
                  <option value="General Inquiry">General Inquiry / Feedback</option>
                  <option value="Corporate Account">Corporate Space Contracting</option>
                  <option value="Custom Booking Request">Custom Cleaning Configurations</option>
                  <option value="Support Escalation">Support Escrow Pipeline</option>
                </select>
              </div>

              {/* Field: Payload Body Message Block */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-wider text-slate-700 mb-1.5">Message Body</label>
                <textarea 
                  name="message"
                  required
                  rows="4"
                  value={formState.message}
                  onChange={handleInputChange}
                  placeholder="Elaborate details regarding your property demands..." 
                  className="w-full text-xs px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none"
                ></textarea>
              </div>

              {/* Submit Dispatch Trigger */}
              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full md:w-auto bg-[#f06449] hover:bg-[#d94f36] text-white font-extrabold text-xs py-3.5 px-8 rounded-xl transition-all shadow-lg shadow-orange-600/20 hover:scale-[1.01]"
                >
                  Transmit Message Securely →
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;