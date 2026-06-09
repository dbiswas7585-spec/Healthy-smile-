import { Heart, Facebook, Twitter, Instagram, Linkedin, Calendar, MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onScrollToBook: () => void;
}

export default function Footer({ onScrollToBook }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Sitemap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-medical-500 flex items-center justify-center font-display font-black text-white text-base">
                HS
              </div>
              <span className="font-display font-black text-white text-lg tracking-tight">
                Healthy Smiles
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Providing modern, patient-first dental care from experienced DDS & DMD clinicians. Experience comforting, pain-free diagnostics with beautiful transparent rates.
            </p>

            {/* Social media icons flat circle buttons */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-medical-600 hover:text-white text-slate-400 flex items-center justify-center transition-all duration-150"
                aria-label="Facebook Link"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-medical-600 hover:text-white text-slate-400 flex items-center justify-center transition-all duration-150"
                aria-label="Twitter Link"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-medical-600 hover:text-white text-slate-400 flex items-center justify-center transition-all duration-150"
                aria-label="Instagram Link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-medical-600 hover:text-white text-slate-400 flex items-center justify-center transition-all duration-150"
                aria-label="LinkedIn Link"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quicklinks Column */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              SITEMAP
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#hero" className="hover:text-medical-400 transition-colors">Home Portal</a>
              </li>
              <li>
                <a href="#about" className="hover:text-medical-400 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#services" className="hover:text-medical-400 transition-colors">Our Services</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-medical-400 transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-medical-400 transition-colors">Patient Reviews</a>
              </li>
              <li>
                <button onClick={onScrollToBook} className="hover:text-medical-400 text-left transition-colors cursor-pointer">
                  Book Slot
                </button>
              </li>
            </ul>
          </div>

          {/* Opening Hours Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              OPENING HOURS
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="font-semibold text-slate-200">8:00 AM - 5:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="font-semibold text-slate-200">9:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="font-semibold text-red-400">Closed (Emergencies)</span>
              </li>
              <li className="pt-2 text-[11px] text-medical-400 italic font-mono leading-normal">
                ∗ Standard holidays observe customized treatment regimes.
              </li>
            </ul>
          </div>

          {/* Clinic Contact info shortcuts Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              CONTACT INFO
            </h4>
            
            <ul className="space-y-3.5 text-xs text-slate-400">
              <li className="flex gap-2.5">
                <MapPin className="w-4 h-4 text-medical-500 shrink-0 mt-0.5" />
                <span>120 Healthcare Parkway, Suite 400 SF, CA 94107</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="w-4 h-4 text-medical-500 shrink-0 mt-0.5" />
                <a href="tel:5551234567" className="hover:text-white transition-colors">(555) 123-4567</a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="w-4 h-4 text-medical-500 shrink-0 mt-0.5" />
                <a href="mailto:appointments@healthysmiles.com" className="hover:text-white transition-colors">appointments@healthysmiles.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright and compliance */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {currentYear} Healthy Smiles Dental Clinic. All Rights Reserved.</p>
          
          <div className="flex items-center gap-1.5">
            <span>Made with Care for Sparkling Smiles</span>
            <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500 animate-pulse" />
          </div>

          <div className="flex gap-4">
            <a href="#privacy" className="hover:underline">Privacy Policy</a>
            <a href="#terms" className="hover:underline">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
