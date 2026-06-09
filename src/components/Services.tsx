import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import ServiceIcon from './ServiceIcons';
import { Clock, DollarSign, Activity, CheckCircle2, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onBookService: (serviceName: string) => void;
}

export default function Services({ onBookService }: ServicesProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>('teeth-cleaning');

  const selectedService = SERVICES_DATA.find(s => s.id === activeServiceId) || SERVICES_DATA[0];

  // Map expectations, preparation and duration details for interactive display
  const getServiceDetails = (id: string) => {
    switch (id) {
      case 'teeth-cleaning':
        return {
          duration: '45 - 60 mins',
          suitability: 'Recommended twice a year for preventative care.',
          includes: ['Comprehensive scale & polish', 'Plaque diagnostics', 'Fluoride shielding treatment', 'Oral cancer screen'],
          preparation: 'No specific preparation needed. Perfect for lunch-breaks.',
        };
      case 'dental-implants':
        return {
          duration: '2 - 3 visits',
          suitability: 'Best for missing teeth, restoring full cosmetic structure.',
          includes: ['Low-radiation 3D CT scanner diagnostics', 'Premium biocompatible titanium root post', 'Fully custom porcelain high-shade crown', 'Local anesthesia'],
          preparation: 'Consultation required. Complete digital x-rays will be captured.',
        };
      case 'teeth-whitening':
        return {
          duration: '60 mins',
          suitability: 'Best for immediate removal of coffee, tea, or smoking stains.',
          includes: ['Pre-whitening protection coating', 'Clinical-strength safe whitening formulation', 'Interactive LED activator light exposure', 'Take-home sensitivity-shield gel'],
          preparation: 'Avoid dark foods (coffee, red wine) for 24 hours prior.',
        };
      case 'root-canal':
        return {
          duration: '60 - 90 mins',
          suitability: 'Crucial for painful infected pulps, saving tooth structure.',
          includes: ['Advanced pain-free local numbing', 'Infection clearance under continuous microscope', 'Biocompatible clean canal filling', 'Subtle composite protection'],
          preparation: 'Inform dentists of any medications or high-sensitivity histories.',
        };
      case 'orthodontics':
        return {
          duration: '12 - 24 months',
          suitability: 'Excellent for overbites, spacing, and structural symmetry designs.',
          includes: ['Full digital scan simulations', 'Custom brackets or clear orthodontic aligners', 'Periodic clinical adjustments', 'Premium structural night retainers'],
          preparation: 'Requires a comprehensive initial bite analysis session.',
        };
      default:
        return {
          duration: '30 mins',
          suitability: 'General checkups and emergency consults.',
          includes: ['Basic scaling', 'Personalized treatment roadmap'],
          preparation: 'None.',
        };
    }
  };

  const details = getServiceDetails(activeServiceId);

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-medical-600 text-sm font-semibold uppercase tracking-wider block mb-2">CLINIC CAPABILITIES</span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Our Dental Services & Care
          </h2>
          <p className="text-slate-500 mt-3 text-base">
            Discover modern, gentle treatment pathways delivered by experienced clinicians using pristine flat 2D non-invasive methodology.
          </p>
        </div>

        {/* Services Showcase Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Cards List Column */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold text-slate-400 tracking-widest uppercase mb-2">SELECT SERVICE TO EXPLORE DETAIL</p>
            {SERVICES_DATA.map((service) => {
              const isActive = service.id === activeServiceId;
              return (
                <button
                  key={service.id}
                  id={`service-tab-${service.id}`}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center gap-4 cursor-pointer relative overflow-hidden group ${
                    isActive 
                      ? 'border-medical-300 bg-medical-50/50 shadow-xs' 
                      : 'border-slate-100 hover:border-slate-300 bg-white'
                  }`}
                >
                  {/* Subtle selection block hover bar */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-medical-500" />
                  )}

                  {/* Built-in high-quality vector 2D icon */}
                  <div className="shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <ServiceIcon id={service.id} className="w-12 h-12" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                      {service.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {service.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Selected Interactive Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeServiceId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200/60"
              >
                {/* Visual Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 mb-6">
                  <div className="flex items-center gap-4">
                    <ServiceIcon id={selectedService.id} className="w-16 h-16 shrink-0" />
                    <div>
                      <h3 className="text-xl sm:text-2xl font-display font-black text-slate-900">
                        {selectedService.name}
                      </h3>
                      <p className="text-xs font-semibold text-medical-600 uppercase tracking-wider mt-1">
                        DENTAL SPECIALTY PATIENT ADVISORY
                      </p>
                    </div>
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1 text-slate-400 text-xs uppercase font-medium">
                      Est. Investment
                    </span>
                    <div className="text-lg sm:text-xl font-mono font-bold text-emerald-600 mt-0.5">
                      {selectedService.priceRange}
                    </div>
                  </div>
                </div>

                {/* Body Text */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {selectedService.description}
                </p>

                {/* Sub-details Panel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 bg-white p-4 rounded-2xl border border-slate-100">
                  <div className="flex gap-2.5">
                    <Clock className="w-5 h-5 text-medical-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">Average Duration</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{details.duration}</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <Activity className="w-5 h-5 text-medical-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">Who This Is For</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{details.suitability}</p>
                    </div>
                  </div>
                </div>

                {/* Included Procedures */}
                <div className="mb-8">
                  <h4 className="text-xs font-extrabold text-slate-400 tracking-wider uppercase mb-3">
                    WHAT IS INCLUDED IN THIS CARE PACKAGE:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {details.includes.map((item, key) => (
                      <li key={key} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action trigger */}
                <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    <span className="font-bold text-slate-750">Clinic Prep:</span> {details.preparation}
                  </p>
                  <button
                    id="service-book-action"
                    onClick={() => onBookService(selectedService.name)}
                    className="inline-flex items-center justify-center gap-1.5 bg-medical-600 hover:bg-medical-700 active:bg-medical-800 text-white font-semibold text-xs py-3 px-5 rounded-xl transition duration-150 cursor-pointer"
                  >
                    <span>Instant Booking</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
