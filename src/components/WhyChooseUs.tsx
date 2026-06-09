import { ComponentType } from 'react';
import { VALUES_DATA } from '../data';
import { GraduationCap, Cpu, DollarSign, Heart, Shield, Award } from 'lucide-react';
import { motion } from 'motion/react';

// Icon mapping dictionary
const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  GraduationCap: GraduationCap,
  Cpu: Cpu,
  DollarSign: DollarSign,
  Heart: Heart,
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Dynamic 2D geometric grid pattern backgrounds */}
      <div className="absolute inset-0 opacity-[0.03] select-none pointer-events-none -z-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5">
            <span className="text-medical-600 text-sm font-semibold tracking-wider uppercase block mb-3">
              OUR SERVICE QUALITY
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 tracking-tight mb-6">
              Why Patients Choose Our Dental Practice
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              We focus on building long-term, trustworthy relationships by guaranteeing flawless sanitation, transparent flat rates, and patient-first services that redefine medical visits.
            </p>

            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200/50 flex gap-4 items-center">
                <div className="w-10 h-10 rounded-sm bg-medical-50 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-medical-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-xs sm:text-sm">Triple-Sterilized Cleanliness</h4>
                  <p className="text-slate-500 text-[11px] sm:text-xs">Exceeding standard CDC hygienic protocols for surgical sanitation safety.</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200/50 flex gap-4 items-center">
                <div className="w-10 h-10 rounded-sm bg-medical-50 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-medical-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-xs sm:text-sm">Board-Certified Excellence</h4>
                  <p className="text-slate-500 text-[11px] sm:text-xs">Continuous educational hours ensuring absolute modern dental therapy methodologies.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Grid Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES_DATA.map((value, idx) => {
              const IconComponent = iconMap[value.iconName] || Heart;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -4, shadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' }}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-medical-300 transition-all duration-200"
                >
                  <div className="w-12 h-12 rounded-xl bg-medical-50 text-medical-600 flex items-center justify-center mb-5 font-bold">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  
                  <h3 className="font-display font-bold text-slate-950 text-base mb-1.5">
                    {value.title}
                  </h3>
                  
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
