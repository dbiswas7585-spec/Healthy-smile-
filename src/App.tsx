import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Calendar, ChevronUp, Sparkles, AlertCircle } from 'lucide-react';

import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [notification, setNotification] = useState<string | null>(
    'Summer Smile Promotion: Receive 15% off Teeth Whitening sessions booked this week!'
  );

  // Monitor screen scrolls to trigger frosted-navbar and back-to-top highlights
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Utility to scroll smoothly to a designated DOM node
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Callback when a user clicks a Book buttons in Hero or Navigation
  const handleBookNow = () => {
    setPreselectedService('');
    scrollToSection('contact');
  };

  // Callback when a user books a specific service from the Services grid
  const handleBookSpecificService = (serviceName: string) => {
    setPreselectedService(serviceName);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen text-slate-850 font-sans antialiased relative">
      
      {/* Top Promotional Info Bar */}
      {notification && (
        <div className="bg-medical-600 text-white text-xs py-2 px-4 text-center font-semibold relative flex items-center justify-center gap-2 z-50">
          <Sparkles className="w-4 h-4 shrink-0 animate-pulse text-amber-300" />
          <span className="line-clamp-1">{notification}</span>
          <button 
            onClick={() => setNotification(null)}
            className="absolute right-3 hover:text-red-200 transition cursor-pointer p-0.5"
            aria-label="Close Announcement Banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Branded Navigation Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          notification ? 'mt-0' : ''
        } ${
          scrolled 
            ? 'bg-white/90 backdrop-blur-md shadow-xs border-b border-slate-100 py-3' 
            : 'bg-transparent py-5'
        }`}
        style={{ top: notification ? '32px' : '0px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Left Branded Logo Emblem */}
            <button 
              onClick={() => scrollToSection('hero')} 
              className="flex items-center gap-2.5 cursor-pointer text-left focus:outline-none"
              id="header-nav-logo"
            >
              <div className="w-10 h-10 rounded-full bg-medical-600 flex items-center justify-center font-display font-black text-white text-sm shadow-xs transition-transform duration-200 hover:scale-105">
                HS
              </div>
              <div>
                <span className="font-display font-black text-slate-900 tracking-tight text-lg block leading-none">
                  Healthy Smiles
                </span>
                <span className="text-[10px] text-slate-400 font-bold block tracking-widest uppercase mt-0.5">
                  Dental Clinic
                </span>
              </div>
            </button>

            {/* Desktop Navigation Link Nodes */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">
              <button 
                onClick={() => scrollToSection('about')} 
                className="text-slate-600 hover:text-medical-600 transition duration-150 cursor-pointer"
              >
                About Us
              </button>
              <button 
                onClick={() => scrollToSection('services')} 
                className="text-slate-600 hover:text-medical-600 transition duration-150 cursor-pointer"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('why-choose-us')} 
                className="text-slate-600 hover:text-medical-600 transition duration-150 cursor-pointer"
              >
                Why Us
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')} 
                className="text-slate-600 hover:text-medical-600 transition duration-150 cursor-pointer"
              >
                Testimonials
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-slate-600 hover:text-medical-600 transition duration-150 cursor-pointer"
              >
                Contact
              </button>
            </nav>

            {/* Desktop Navigation Action Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <a 
                href="tel:5551234567"
                className="text-slate-700 hover:text-medical-600 text-sm font-bold flex items-center gap-1.5 transition"
              >
                <Phone className="w-4 h-4 text-medical-600" />
                <span>(555) 123-4567</span>
              </a>
              <button
                id="nav-cta-book-appointment"
                onClick={handleBookNow}
                className="bg-medical-600 hover:bg-medical-700 active:bg-medical-800 text-white font-semibold text-xs py-3 px-5 rounded-xl shadow-xs transition duration-150 cursor-pointer flex items-center gap-1.5"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* Mobile Navigation Drawer Trigger */}
            <div className="md:hidden flex items-center gap-3">
              <a 
                href="tel:5551234567"
                className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-slate-700 active:bg-slate-100"
                aria-label="Call Clinic Telephone"
              >
                <Phone className="w-4 h-4 text-medical-600" />
              </a>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-600 hover:text-medical-600 focus:outline-none shrink-0"
                aria-label="Open Navigation List"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu Overlays */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 z-30 bg-white border-b border-slate-200 shadow-xl py-6 px-4 md:hidden flex flex-col gap-4 text-left font-medium text-sm text-slate-800"
            style={{ top: scrolled ? '64px' : '78px' }}
          >
            <button 
              onClick={() => scrollToSection('about')} 
              className="py-2.5 px-4 rounded-xl hover:bg-medical-50 hover:text-medical-700 transition font-semibold text-left cursor-pointer"
            >
              About Clinic & Team
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="py-2.5 px-4 rounded-xl hover:bg-medical-50 hover:text-medical-700 transition font-semibold text-left cursor-pointer"
            >
              Our Treatments
            </button>
            <button 
              onClick={() => scrollToSection('why-choose-us')} 
              className="py-2.5 px-4 rounded-xl hover:bg-medical-50 hover:text-medical-700 transition font-semibold text-left cursor-pointer"
            >
              Why Patients Choose Us
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')} 
              className="py-2.5 px-4 rounded-xl hover:bg-medical-50 hover:text-medical-700 transition font-semibold text-left cursor-pointer"
            >
              Patient Testimonials
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="py-2.5 px-4 rounded-xl hover:bg-medical-50 hover:text-medical-700 transition font-semibold text-left cursor-pointer"
            >
              Find Clinic Location
            </button>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <button 
                onClick={handleBookNow}
                className="w-full bg-medical-600 text-white font-bold py-3.5 px-4 rounded-xl text-center flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Core Page Content sections */}
      <main className="relative">
        <Hero onBookNow={handleBookNow} />
        <About />
        <Services onBookService={handleBookSpecificService} />
        <WhyChooseUs />
        <Testimonials />
        <Contact 
          preselectedService={preselectedService} 
          onClearPreselected={() => setPreselectedService('')} 
        />
      </main>

      {/* Copyright Footer */}
      <Footer onScrollToBook={handleBookNow} />

      {/* Back to top float button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-slate-900 border border-slate-800 text-white flex items-center justify-center hover:bg-medical-600 transition-all shadow-md active:scale-95 cursor-pointer"
            aria-label="Back to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
