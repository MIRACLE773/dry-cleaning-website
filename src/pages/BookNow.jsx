import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import bgImg from '../assets/hero-bgg.jpg';

function BookNow() {
  const location = useLocation();

  // 1. DATE & CALENDAR CONFIGURATION UTILITIES
  const monthsList = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Track the currently viewed month/year context (initialized to May 2026 baseline)
  const [viewDate, setViewDate] = useState(new Date(2026, 4, 1)); 

  // 2. STATE CONFIGURATION
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Standard Cleaning',
    homeSize: '2-3 Bedrooms',
    frequency: 'One-time',
    selectedDate: 'Wed, May 27, 2026', // Current selection baseline
    selectedTime: '9:00 AM'
  });

  // Automatically sync incoming selection from the Services page
  useEffect(() => {
    if (location.state && location.state.selectedService) {
      setFormData((prevData) => ({
        ...prevData,
        service: location.state.selectedService
      }));
    }
  }, [location.state]);

  // 3. DYNAMIC CALENDAR GENERATION ENGINE
  const currentYear = viewDate.getFullYear();
  const currentMonthIdx = viewDate.getMonth();

  // Get total days in the active month & the weekday index the month starts on
  const daysInMonth = new Date(currentYear, currentMonthIdx + 1, 0).getDate();
  const startDayOfWeek = new Date(currentYear, currentMonthIdx, 1).getDay();

  const calendarCells = [];

  // Add blank placeholders to offset grid alignment based on starting weekday
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarCells.push(null);
  }

  // Populate actual active calendar days
  for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
    const dayDateObj = new Date(currentYear, currentMonthIdx, dayNum);
    const dayName = daysOfWeek[dayDateObj.getDay()];
    const fullDateString = `${dayName}, ${monthsList[currentMonthIdx].slice(0, 3)} ${dayNum}, ${currentYear}`;
    
    calendarCells.push({
      dateNum: dayNum,
      fullDate: fullDateString
    });
  }

  // Navigation handlers
  const handlePrevMonth = () => {
    setViewDate(new Date(currentYear, currentMonthIdx - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(currentYear, currentMonthIdx + 1, 1));
  };

  // Time Slots Split by Time of Day
  const morningSlots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM'];
  const afternoonSlots = ['12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];
  const eveningSlots = ['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'];

  // Base pricing calculator matching layout mockup context
  const getPrice = () => {
    if (formData.service.includes('Deep')) return '$000.00';
    if (formData.service.includes('Move-Out')) return '$000.00';
    if (formData.service.includes('Office')) return '$000.00';
    return '$000.00';
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectDate = (fullDateString) => {
    setFormData({ ...formData, selectedDate: fullDateString });
  };

  const selectTime = (timeString) => {
    setFormData({ ...formData, selectedTime: timeString });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert('Please fill out your Name and Phone Number in the Left Panel before confirming.');
      return;
    }
    
    const message = `✨ *New GKLEEN Booking Request* ✨\n
👤 *Customer Name:* ${formData.name}
📞 *Phone Number:* ${formData.phone}
🧹 *Service Type:* ${formData.service}
🏠 *Home/Space Size:* ${formData.homeSize}
🔄 *Frequency:* ${formData.frequency}
📅 *Appointed Date:* ${formData.selectedDate}
⏰ *Selected Time:* ${formData.selectedTime}
💵 *Estimated Total:* ${getPrice()}`;

    const whatsappNumber = "234800000000"; // Replace with your actual WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section 
      className="relative min-h-screen w-full bg-cover bg-center pt-28 pb-16 px-4 md:px-8 flex items-center justify-center"
      style={{ backgroundImage: `linear-gradient(rgba(243, 232, 255, 0.85), rgba(241, 245, 249, 0.9)), url(${bgImg})` }}
    >
      <div className="w-full max-w-7xl bg-white rounded-3xl border border-slate-100 shadow-2xl p-6 md:p-8">
        
        {/* Header Block */}
        <div className="mb-10">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Find Your Perfect Time</h2>
          <p className="text-gray-500 text-sm mt-1">Choose a date and time that works best for you.</p>
        </div>

        {/* Form Layout System Split */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* COLUMN 1: LEFT CONTROLS (4 Columns Wide) */}
          <div className="lg:col-span-4 space-y-5 bg-slate-50/60 p-5 rounded-2xl border border-slate-100">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Full Name</label>
              <input 
                type="text" 
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name" 
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white shadow-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Phone Number</label>
              <input 
                type="tel" 
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter phone number" 
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white shadow-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Service Type</label>
              <select 
                name="service"
                value={formData.service}
                onChange={handleInputChange}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white shadow-xs focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="Standard Cleaning">Standard Cleaning</option>
                <option value="Deep Cleaning">Deep Cleaning</option>
                <option value="Move-Out Cleaning">Move-Out Cleaning</option>
                <option value="Office Cleaning">Office Cleaning</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Home Size</label>
              <select 
                name="homeSize"
                value={formData.homeSize}
                onChange={handleInputChange}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white shadow-xs focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="1 Bedroom">1 Bedroom</option>
                <option value="2-3 Bedrooms">2-3 Bedrooms</option>
                <option value="4+ Bedrooms">4+ Bedrooms</option>
                <option value="Commercial Space">Commercial Space (Office)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Frequency</label>
              <select 
                name="frequency"
                value={formData.frequency}
                onChange={handleInputChange}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white shadow-xs focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="One-time">One-time</option>
                <option value="Weekly">Weekly (Save 15%)</option>
                <option value="Bi-weekly">Bi-weekly (Save 10%)</option>
                <option value="Monthly">Monthly (Save 5%)</option>
              </select>
            </div>
          </div>

          {/* COLUMN 2: THE CALENDAR & TIMESLOT SCHEDULER */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Dynamic Month Header View */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-extrabold text-slate-800 text-base">
                  {monthsList[currentMonthIdx]} {currentYear}
                </span>
                <div className="flex gap-4 text-slate-500 text-lg select-none">
                  <span 
                    onClick={handlePrevMonth} 
                    className="cursor-pointer hover:text-slate-950 font-bold transition-all px-2 py-0.5 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200"
                  >
                    ‹
                  </span>
                  <span 
                    onClick={handleNextMonth} 
                    className="cursor-pointer hover:text-slate-950 font-bold transition-all px-2 py-0.5 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200"
                  >
                    ›
                  </span>
                </div>
              </div>

              {/* Day Labels Sub-Header */}
              <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
                {daysOfWeek.map((day) => (
                  <span key={day} className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    {day}
                  </span>
                ))}
              </div>

              {/* Dynamic Grid Layout */}
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {calendarCells.map((item, index) => {
                  if (item === null) {
                    return <div key={`empty-${index}`} className="w-full aspect-square" />;
                  }

                  const isSelected = formData.selectedDate === item.fullDate;
                  return (
                    <div 
                      key={`day-${item.dateNum}`}
                      onClick={() => selectDate(item.fullDate)}
                      className={`w-full aspect-square rounded-xl cursor-pointer transition flex flex-col justify-center items-center border text-sm font-bold ${
                        isSelected 
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20' 
                          : 'bg-slate-50 text-slate-800 hover:bg-slate-100 border-slate-100'
                      }`}
                    >
                      <span>{item.dateNum}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Time Slot Dividers */}
            <div className="space-y-6">
              {/* MORNING CHIPS */}
              <div>
                <span className="block text-xs font-bold tracking-wide text-slate-400 uppercase mb-2.5">Morning <span className="normal-case font-normal">(8AM - 12PM)</span></span>
                <div className="grid grid-cols-4 gap-2">
                  {morningSlots.map((time) => (
                    <button
                      type="button"
                      key={time}
                      onClick={() => selectTime(time)}
                      className={`py-2 text-center text-xs font-bold rounded-lg border transition ${
                        formData.selectedTime === time
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-600 font-extrabold'
                          : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* AFTERNOON CHIPS */}
              <div>
                <span className="block text-xs font-bold tracking-wide text-slate-400 uppercase mb-2.5">Afternoon <span className="normal-case font-normal">(12PM - 5PM)</span></span>
                <div className="grid grid-cols-4 gap-2">
                  {afternoonSlots.map((time) => (
                    <button
                      type="button"
                      key={time}
                      onClick={() => selectTime(time)}
                      className={`py-2 text-center text-xs font-bold rounded-lg border transition ${
                        formData.selectedTime === time
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-600 font-extrabold'
                          : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* EVENING CHIPS */}
              <div>
                <span className="block text-xs font-bold tracking-wide text-slate-400 uppercase mb-2.5">Evening <span className="normal-case font-normal">(5PM - 8PM)</span></span>
                <div className="grid grid-cols-4 gap-2">
                  {eveningSlots.map((time) => (
                    <button
                      type="button"
                      key={time}
                      onClick={() => selectTime(time)}
                      className={`py-2 text-center text-xs font-bold rounded-lg border transition ${
                        formData.selectedTime === time
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-600 font-extrabold'
                          : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-[11px] text-gray-400 text-center italic">
              🌐 All times are shown in your local booking time context.
            </p>
          </div>

          {/* COLUMN 3: LIVE SIDEBAR SUMMARY (3 Columns Wide) */}
          <div className="lg:col-span-3">
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 sticky top-28 flex flex-col justify-between h-full min-h-[380px]">
              <div>
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-4 pb-2 border-b border-slate-200/60">
                  Your Selected Cleaning
                </h3>

                <div className="space-y-3.5 text-xs text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="text-base text-indigo-500">🧹</span>
                    <div>
                      <p className="font-bold text-slate-400 text-[10px] uppercase">Service</p>
                      <p className="font-bold text-slate-900">{formData.service}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-base text-indigo-500">📅</span>
                    <div>
                      <p className="font-bold text-slate-400 text-[10px] uppercase">Date</p>
                      <p className="font-bold text-slate-900">{formData.selectedDate}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-base text-indigo-500">⏰</span>
                    <div>
                      <p className="font-bold text-slate-400 text-[10px] uppercase">Time</p>
                      <p className="font-bold text-slate-900">{formData.selectedTime}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-base text-indigo-500">🏠</span>
                    <div>
                      <p className="font-bold text-slate-400 text-[10px] uppercase">Space Size & Frequency</p>
                      <p className="font-bold text-slate-900">{formData.homeSize} • {formData.frequency}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-xs font-bold text-slate-500">Total</span>
                  <span className="text-2xl font-black text-indigo-600 tracking-tight">{getPrice()}</span>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#f06449] hover:bg-[#d94f36] text-white font-extrabold text-sm py-3 px-4 rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-orange-600/20"
                >
                  Confirm Booking →
                </button>
              </div>

            </div>
          </div>

        </form>
      </div>
    </section>
  );
}

export default BookNow;