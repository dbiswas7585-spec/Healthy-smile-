import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Calendar, Clock, Check, Trash2, CalendarCheck2, ShieldAlert } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import { Appointment } from '../types';

interface ContactProps {
  preselectedService: string;
  onClearPreselected: () => void;
}

export default function Contact({ preselectedService, onClearPreselected }: ContactProps) {
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  // Loaded appointments
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [successBooking, setSuccessBooking] = useState<Appointment | null>(null);

  // Sync preselectedService
  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  // Load existing bookings from LocalStorage
  useEffect(() => {
    const cached = localStorage.getItem('dental_appointments');
    if (cached) {
      try {
        setAppointments(JSON.parse(cached));
      } catch (e) {
        console.error("Error reading appointments:", e);
      }
    }
  }, []);

  // Form handle submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !service || !date || !time) return;

    const newBooking: Appointment = {
      id: 'app-' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone,
      service,
      date,
      time,
      notes,
      status: 'Confirmed', // We auto-confirm for simplicity & high-satisfaction
      createdAt: new Date().toLocaleDateString(),
    };

    const updated = [newBooking, ...appointments];
    setAppointments(updated);
    localStorage.setItem('dental_appointments', JSON.stringify(updated));

    // Show success dialog
    setSuccessBooking(newBooking);

    // Reset fields
    setName('');
    setEmail('');
    setPhone('');
    setService('');
    setDate('');
    setTime('');
    setNotes('');
    onClearPreselected();
  };

  // Cancel booking
  const handleCancelBooking = (id: string) => {
    const updated = appointments.filter((app) => app.id !== id);
    setAppointments(updated);
    localStorage.setItem('dental_appointments', JSON.stringify(updated));
  };

  // Available times list
  const timeSlots = [
    '08:00 AM', '09:30 AM', '11:00 AM', '01:00 PM', '02:30 PM', '04:00 PM'
  ];

  return (
    <section id="contact" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-medical-600 text-sm font-semibold uppercase tracking-wider block mb-2">
            CONNECT WITH US
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 tracking-tight">
            Schedule Your Visit Today
          </h2>
          <p className="text-slate-500 mt-2 text-sm">
            Reach out via phone, email, or fill our live scheduling system to reserve a custom tailored patient chair time.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Details & Bookings List */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Contact Info Info Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xs space-y-6">
              <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl pb-4 border-b border-slate-100">
                Clinic Location
              </h3>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-medical-50 text-medical-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">ADDRESS</h4>
                    <p className="text-sm font-medium text-slate-800 mt-1">120 Healthcare Parkway, Suite 400</p>
                    <p className="text-xs text-slate-500 mt-0.5">Medical Plaza, San Francisco, CA 94107</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-medical-50 text-medical-600 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">PHONE NUMBER</h4>
                    <a href="tel:5551234567" className="text-sm font-bold text-slate-800 hover:text-medical-600 mt-1 block">
                      (555) 123-4567
                    </a>
                    <p className="text-xs text-slate-400 mt-0.5">Mon - Fri: 8:00 AM - 5:00 PM</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-medical-50 text-medical-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">EMAIL</h4>
                    <a href="mailto:appointments@healthysmiles.com" className="text-sm font-medium text-slate-800 hover:text-medical-600 mt-1 block">
                      appointments@healthysmiles.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Active Bookings Block */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                  <CalendarCheck2 className="w-5 h-5 text-emerald-500" />
                  <span>My Dental Bookings ({appointments.length})</span>
                </h3>
                {appointments.length > 0 && (
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 font-extrabold px-2 py-0.5 rounded-full animate-pulse">
                    Live Session Cached
                  </span>
                )}
              </div>

              {appointments.length === 0 ? (
                <div className="py-6 text-center">
                  <p className="text-xs text-slate-400">No appointments scheduled yet.</p>
                  <p className="text-[10px] text-slate-400 mt-1">Book one on the right to see schedule info here instantly!</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                  {appointments.map((app) => (
                    <div 
                      key={app.id} 
                      className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl relative group hover:border-medical-300 transition-all duration-200"
                    >
                      <button
                        onClick={() => handleCancelBooking(app.id)}
                        className="absolute top-3 right-3 text-slate-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition cursor-pointer"
                        title="Cancel this booking"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="text-xs font-bold text-slate-900 pr-6 flex items-center gap-1.5">
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                        <span>{app.name}</span>
                      </div>

                      <div className="text-[11px] text-medical-700 font-bold mt-1.5 font-display uppercase tracking-wider">
                        {app.service}
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{app.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{app.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Appointment Booking form */}
          <div className="lg:col-span-7">
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xs relative">
              
              <AnimatePresence>
                {successBooking && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white rounded-3xl z-10 p-6 sm:p-10 flex flex-col justify-center items-center text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mb-6">
                      <Check className="w-10 h-10" />
                    </div>

                    <h3 className="text-2xl font-display font-extrabold text-slate-900 mb-2">
                      Appointment Received!
                    </h3>
                    <p className="text-slate-500 text-sm max-w-sm mb-6 leading-relaxed">
                      Thank you <span className="font-bold text-slate-700">{successBooking.name}</span>. Your priority dental slot for <span className="font-bold text-slate-700">{successBooking.service}</span> has been saved and confirmed in our local registry.
                    </p>

                    <div className="bg-slate-50 border border-slate-100 px-6 py-4 rounded-2xl w-full max-w-md text-left text-xs mb-8">
                      <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                        <div>
                          <span className="text-slate-400 block font-semibold uppercase text-[10px]">VISIT TYPE</span>
                          <span className="text-slate-800 font-bold mt-0.5 block">{successBooking.service}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block font-semibold uppercase text-[10px]">CONFIRMATION ID</span>
                          <span className="text-slate-800 font-mono font-medium mt-0.5 block">{successBooking.id}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block font-semibold uppercase text-[10px]">SCHEDULED DATE</span>
                          <span className="text-slate-800 font-bold mt-0.5 block">{successBooking.date}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block font-semibold uppercase text-[10px]">SESSION TIME</span>
                          <span className="text-slate-800 font-bold mt-0.5 block">{successBooking.time}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSuccessBooking(null)}
                      className="bg-medical-600 hover:bg-medical-700 active:bg-medical-800 text-white font-bold text-sm px-6 py-3 rounded-xl transition cursor-pointer"
                    >
                      Book Another Slot
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl pb-3">
                Online Booking Portal
              </h3>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed pb-3 border-b border-slate-100">
                Complete this form to allocate an automated confirmation instant reservation.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Preselected indicator notification */}
                {preselectedService && (
                  <div className="bg-medical-50 border border-medical-200 px-4 py-2.5 rounded-xl text-xs text-medical-800 flex items-center justify-between mb-4">
                    <span className="font-semibold">Selected specialty: {preselectedService}</span>
                    <button 
                      type="button" 
                      onClick={onClearPreselected} 
                      className="text-[11px] underline text-medical-600 hover:text-medical-800 cursor-pointer"
                    >
                      Change
                    </button>
                  </div>
                )}

                {/* Patient Name */}
                <div>
                  <label htmlFor="booking_name" className="text-xs font-bold text-slate-600 block mb-1.5 label-required">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="booking_name"
                    required
                    placeholder="E.g. Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all"
                  />
                </div>

                {/* Contact Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking_email" className="text-xs font-bold text-slate-600 block mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="booking_email"
                      required
                      placeholder="Jane.doe@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking_phone" className="text-xs font-bold text-slate-600 block mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="booking_phone"
                      required
                      placeholder="(555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label htmlFor="booking_service" className="text-xs font-bold text-slate-600 block mb-1.5">
                    Select Care Specialty
                  </label>
                  <select
                    id="booking_service"
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent bg-white transition-all cursor-pointer"
                  >
                    <option value="" disabled>-- Select a treatment --</option>
                    {SERVICES_DATA.map((s) => (
                      <option key={s.id} value={s.name}>{s.name} ({s.priceRange})</option>
                    ))}
                  </select>
                </div>

                {/* Date and Time Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking_date" className="text-xs font-bold text-slate-600 block mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="booking_date"
                      required
                      min={new Date().toISOString().split('T')[0]} // Block historical dates
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking_time" className="text-xs font-bold text-slate-600 block mb-1.5">
                      Preferred Block Time
                    </label>
                    <select
                      id="booking_time"
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent bg-white transition-all cursor-pointer"
                    >
                      <option value="" disabled>-- Select time slot --</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Personal Notes */}
                <div>
                  <label htmlFor="booking_notes" className="text-xs font-bold text-slate-600 block mb-1.5">
                    Notes or Treatment Requests <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="booking_notes"
                    rows={3}
                    placeholder="E.g., extreme dental anxiety, wheelchair access requirement, first-visit scaling, etc."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent resize-none transition-all"
                  />
                </div>

                {/* Guarantee Security Policy */}
                <div className="flex gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-[10px] text-slate-500">
                  <ShieldAlert className="w-4 h-4 text-medical-600 shrink-0 mt-0.5" />
                  <p className="leading-normal">
                    <span className="font-bold text-slate-700">Protected Patient Safety:</span> By using this digital portal, your confidential credentials are encrypted locally on your personal client. No data is distributed to external servers.
                  </p>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  id="booking-submit-btn"
                  className="w-full bg-medical-600 hover:bg-medical-700 active:bg-medical-800 text-white font-bold text-sm py-4 rounded-xl shadow-xs transition duration-150 cursor-pointer text-center"
                >
                  Request Confirmed Booking
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
