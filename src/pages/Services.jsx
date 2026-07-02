import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. IMPORT YOUR PICTURE ASSETS HERE
import standardImg from '../assets/standard-clean.jpg';
import deepImg from '../assets/deep-clean.jpg';
import officeImg from '../assets/office-clean.jpg';
import moveOutImg from '../assets/move-out.jpg';
import dryCleaningImg from '../assets/dry-cleaning.jpg';
import bgImg from '../assets/services-bg.jpg';

function Services() {
  const navigate = useNavigate();
  
  // State to manage the Dry Cleaning Location Pop-up modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [locationInput, setLocationInput] = useState('');

  // Service list linking directly to your imported assets
  const servicesList = [
    {
      id: 'standard',
      name: 'Standard Clean',
      description: 'Routine cleaning for a fresh and tidy home.',
      image: standardImg, 
      type: 'regular'
    },
    {
      id: 'Deep Cleaning',
      name: 'Deep Cleaning',
      description: 'Thorough cleaning for a deeper, healthier home.',
      image: deepImg, 
      type: 'regular'
    },
    {
      id: 'Office Cleaning',
      name: 'Office Cleaning',
      description: 'Professional cleaning for your workplace.',
      image: officeImg, 
      type: 'regular'
    },
    {
      id: 'Move-Out',
      name: 'Move-Out Cleaning',
      description: 'Perfect for moving out or preparing a new space.',
      image: moveOutImg, 
      type: 'regular'
    },
    {
      id: 'dry-cleaning',
      name: 'Dry Cleaning Pick Up',
      description: 'Professional dry cleaning with effortless door-to-door garment care.',
      image: dryCleaningImg, 
      type: 'special' 
    }
  ];

  // Logic when a user clicks the select button
  const handleAction = (service) => {
    if (service.type === 'special') {
      setIsModalOpen(true);
    } else {
      navigate('/book-now', { state: { selectedService: service.name } });
    }
  };

  // Submitting the Dry Cleaning location directly to WhatsApp DM
  const handleDryCleaningSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `✨ *GKLEEN Dry Cleaning Pick Up* ✨\n\n📍 *Pick-up Location:* ${locationInput}\n📦 *Service:* Dry Cleaning Pick Up Request`;
    const whatsappNumber = "2348103133944"; // Replace with your exact WhatsApp phone number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.open(whatsappUrl, '_blank');
    setIsModalOpen(false);
    setLocationInput('');
  };

  return (
    /* The outer wrapper handles your background image across the entire screen with raw, unaltered colors */
    <div 
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      {/* NOTE: The blurring overlay div has been completely removed from here.
        Your background image will now display its sharp details and true colors. 
      */}

      {/* Main Content Wrapper */}
      <div className="relative z-10 pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
        
        {/* Page Heading - Added a subtle drop shadow to text so it stays readable regardless of your background colors */}
        <div className="text-center mb-16 drop-shadow-xs">
          <h1 className="text-4xl md:text-6xl font-black text-gray-100 tracking-tight">
            Choose Your Service
          </h1>
          <p className="text-slate-800 mt-3 text-base md:text-lg text-white font-bold">
            Pick the right cleaning plan for your home, office.
          </p>
        </div>

        {/* ========================================== */}
        {/* 1. LAPTOP / DESKTOP VIEW (5-Column Grid Setup) */}
        {/* ========================================== */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-20">
          {servicesList.map((service) => (
            <div 
              key={service.id} 
              className="bg-white/95 backdrop-blur-md rounded-3xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                {/* Picture Area */}
                <div className="w-full h-36 bg-slate-100 rounded-2xl overflow-hidden mb-4 border border-gray-100">
                  <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                </div>
                {/* Headings */}
                <h3 className="text-lg font-bold text-slate-900 mb-1.5 line-clamp-1">{service.name}</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-6 line-clamp-3">{service.description}</p>
              </div>
              {/* Action Button at Bottom */}
              <button
                onClick={() => handleAction(service)}
                className="w-full bg-[#f06449] hover:bg-[#d94f36] text-white text-sm font-bold py-3 px-4 rounded-xl transition"
              >
                Select Plan
              </button>
            </div>
          ))}
        </div>

        {/* ========================================== */}
        {/* 2. MOBILE PHONE VIEW (Row-by-Row List)    */}
        {/* ========================================== */}
        <div className="block md:hidden space-y-4 mb-16">
          {servicesList.map((service) => (
            <div 
              key={service.id} 
              className="flex items-center justify-between bg-white/95 backdrop-blur-xs p-3.5 rounded-2xl border border-gray-100 shadow-xs gap-3"
            >
              {/* Left Side: Picture & Text grouped */}
              <div className="flex items-center gap-4">
                {/* Picture */}
                <div className="w-16 h-16 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                  <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                </div>
                {/* Text info */}
                <div>
                  <h3 className="font-bold text-slate-900 text-base leading-tight">{service.name}</h3>
                  <p className="text-gray-400 text-xs mt-0.5">Premium Service</p>
                </div>
              </div>

              {/* Right Side: Select Button */}
              <button
                onClick={() => handleAction(service)}
                className="bg-[#f06449] hover:bg-[#d94f36] text-white text-xs font-black py-2 px-5 rounded-full flex-shrink-0"
              >
                Select
              </button>
            </div>
          ))}
        </div>

        {/* ========================================== */}
        {/* 3. TRUST & GUARANTEE BANNER BAR           */}
        {/* ========================================== */}
        <div className="border-t border-slate-300 pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 px-2">
          {/* Item 1 */}
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3">
            <div className="text-2xl p-2.5 bg-white/90 rounded-xl shadow-xs text-indigo-500">🛡️</div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm text-white md:text-base">Trusted Cleaners</h4>
              <p className="text-slate-700 text-xs text-white mt-0.5 leading-tight font-medium">Background-checked & highly rated pros.</p>
            </div>
          </div>
          {/* Item 2 */}
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3">
            <div className="text-2xl p-2.5 bg-white/90 rounded-xl shadow-xs text-purple-500">✨</div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm text-white md:text-base">Satisfaction Guaranteed</h4>
              <p className="text-slate-700 text-xs mt-0.5 leading-tight text-white font-medium">We're not happy until you are.</p>
            </div>
          </div>
          {/* Item 3 */}
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3">
            <div className="text-2xl p-2.5 bg-white/90 rounded-xl shadow-xs text-pink-500">📅</div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base text-white">Flexible Scheduling</h4>
              <p className="text-slate-700 text-xs mt-0.5 leading-tight font-medium text-white">Book on your time, we're here for you.</p>
            </div>
          </div>
          {/* Item 4 */}
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3">
            <div className="text-2xl p-2.5 bg-white/90 rounded-xl shadow-xs text-cyan-500">🔒</div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base text-white">Secure Payments</h4>
              <p className="text-slate-700 text-xs mt-0.5 leading-tight font-medium text-white">Safe, fast, and encrypted.</p>
            </div>
          </div>
        </div>

      </div>

      {/* ========================================== */}
      {/* 4. DRY CLEANING POP-UP MODAL               */}
      {/* ========================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl relative animate-scaleUp">
            <h3 className="text-xl font-black text-slate-900 mb-2">Where should we pick up?</h3>
            <p className="text-gray-500 text-sm mb-4">Please enter your complete address below to schedule your dry cleaning dispatch.</p>
            
            <form onSubmit={handleDryCleaningSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Your Address</label>
                <textarea
                  required
                  rows="3"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  placeholder="Street name, house number, apartment details..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#00a8b5] focus:border-[#00a8b5] outline-none transition text-sm resize-none"
                />
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-500 font-semibold text-sm rounded-lg hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#00a8b5] hover:bg-[#00c9a7] text-white font-bold text-sm rounded-lg transition"
                >
                  Submit Request →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Services;