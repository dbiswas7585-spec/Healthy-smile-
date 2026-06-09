import { motion } from 'motion/react';
import { Heart, Smile, Sparkles, Star, CheckCircle } from 'lucide-react';
import { DENTISTS_DATA } from '../data';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-20">
          
          {/* Left Column: Stats & Flat Visual Blocks */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 relative">
            <div className="absolute -inset-4 bg-medical-200/20 blur-3xl rounded-3xl -z-10" />
            
            {/* Stat Block 1 */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-xl bg-medical-50 flex items-center justify-center mb-4">
                <Smile className="w-6 h-6 text-medical-600" />
              </div>
              <div>
                <div className="text-3xl font-display font-extrabold text-slate-900 tracking-tight">12,000+</div>
                <div className="text-xs font-medium text-slate-500 mt-1">Happy Smiles Restored</div>
              </div>
            </motion.div>

            {/* Stat Block 2 */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-medical-600 p-6 rounded-2xl text-white shadow-xs flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-display font-extrabold tracking-tight">99.8%</div>
                <div className="text-xs font-semibold text-medical-100 mt-1">Patient Satisfaction</div>
              </div>
            </motion.div>

            {/* Stat Block 3 */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs col-span-2 flex items-center gap-6"
            >
              <div className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                <Star className="w-7 h-7 fill-amber-400 text-amber-400" />
              </div>
              <div>
                <div className="text-lg font-bold text-slate-800">Relaxing Treatment Suites</div>
                <p className="text-xs text-slate-500 mt-1">Noise-canceling headphones, custom aromatherapy, and cozy blankets in every suite.</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Detailed Story */}
          <div className="lg:col-span-7">
            <span className="text-medical-600 text-sm font-semibold tracking-wider uppercase block mb-3">WHO WE ARE</span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-6">
              A Gentle Touch for Everyone in Your Family
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              At Healthy Smiles Dental Clinic, we understand that a visit to the dentist can feel intimidating. That is why we constructed our entire practice design around the safety, comfort, and state-of-the-art relief of our clients.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              We employ minimally-invasive procedures, advanced light-activated disinfection, and computerized diagnostic tech to provide painless cleaning, precision crowns, and dental care of unparalleled quality.
            </p>

            {/* Core comfort pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div id="comfort-pillar-1" className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-medical-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Ultra-Cozy Comfort</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Complimentary refreshments, premium blankets, and ambient background music.</p>
                </div>
              </div>
              <div id="comfort-pillar-2" className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-medical-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">Anxiety-Free Sedation</h4>
                  <p className="text-xs text-slate-500 mt-0.5">State-of-the-art safe laughing gas options for optimal calming reassurance.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Our Dental Specialists */}
        <div className="pt-16 border-t border-slate-200/80">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-medical-600 text-xs font-semibold px-2.5 py-1 rounded-full bg-medical-50 border border-medical-100">
              <Sparkles className="w-3.5 h-3.5" />
              Specialists Meet
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tracking-tight mt-3">
              Meet Our Expert Doctors
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Our clinicians actively lecture, write textbooks, and pioneer safer, cleaner restorative methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DENTISTS_DATA.map((dentist, ind) => (
              <motion.div 
                key={ind}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: ind * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-medical-200/80 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  {/* Clean 2D Flat Medical Avatar Icon with Dentist initials */}
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-lg border ${dentist.color}`}>
                    {dentist.name.split(' ')[1][0] + dentist.name.split(' ')[2][0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 font-display text-base leading-tight">{dentist.name}</h4>
                    <p className="text-xs font-semibold text-medical-600 mt-0.5">{dentist.role}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-2 pt-2 border-t border-slate-100">
                  {dentist.spec}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
