import { motion } from 'motion/react';
import { Calendar, Phone, ArrowRight, Shield, Award, Sparkles } from 'lucide-react';
import DentalIllustration from './DentalIllustration';

interface HeroProps {
  onBookNow: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center bg-white pt-24 pb-16 overflow-hidden">
      {/* Background design elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-medical-50/40 rounded-l-3xl -z-20 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Soft Blue Tagline Accent */}
            <motion.div 
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 self-start bg-medical-50 border border-medical-200 px-4 py-2 rounded-full text-medical-700 text-sm font-semibold mb-6 shadow-xs"
            >
              <Sparkles className="w-4 h-4 text-medical-500 animate-pulse" />
              <span>Welcoming New Patients & Emergency Care</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900 leading-none mb-6"
            >
              Healthy Smiles <br />
              <span className="text-medical-600">Start Here</span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed"
            >
              Experience dental care designed around your comfort. Our team blends state-of-the-art modern non-invasive treatment with a warm, friendly environment to ensure a pain-free, stellar visit.
            </motion.p>

            {/* Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10"
            >
              <button
                id="hero-book-btn"
                onClick={onBookNow}
                className="inline-flex items-center justify-center gap-2 bg-medical-600 hover:bg-medical-700 active:bg-medical-800 text-white font-semibold px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <a
                href="tel:5551234567"
                id="hero-phone-link"
                className="inline-flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold px-8 py-4 rounded-xl transition duration-200"
              >
                <Phone className="w-5 h-5 text-medical-600" />
                <span>(555) 123-4567</span>
              </a>
            </motion.div>

            {/* Trusted indicators */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100 max-w-lg"
            >
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-medical-500 shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-500">ADA Accredited</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-medical-500 shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-500">Sterile Space Certified</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-medical-600 font-extrabold text-sm sm:text-base">★ 4.9/5</span>
                <span className="text-[10px] sm:text-xs text-slate-400">Google Rating</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Illustration */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="w-full max-w-md lg:max-w-none"
            >
              <DentalIllustration />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
