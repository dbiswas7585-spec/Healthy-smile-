import { TESTIMONIALS_DATA } from '../data';
import { Star, MessageSquareQuote } from 'lucide-react';
import { motion } from 'motion/react';

// Custom 2D Flat Avatar SVG helper based on profile gender
function FlatFaceAvatar({ gender, index }: { gender: 'm' | 'f' | 'nb'; index: number }) {
  const bgStyles = [
    'bg-sky-100 text-sky-700',
    'bg-emerald-100 text-emerald-700',
    'bg-amber-100 text-amber-700'
  ];

  const bg = bgStyles[index % bgStyles.length];

  // Different geometric hairs and faces in pure 2D flat style
  if (gender === 'f') {
    return (
      <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border border-slate-100 font-bold overflow-hidden ${bg}`}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[85%] h-[85%]">
          {/* Hair back */}
          <circle cx="50" cy="50" r="38" fill="#EC4899" />
          {/* Face skin */}
          <circle cx="50" cy="53" r="26" fill="#FED7AA" />
          {/* Eyes */}
          <circle cx="42" cy="50" r="3" fill="#1E293B" />
          <circle cx="58" cy="50" r="3" fill="#1E293B" />
          {/* Smile */}
          <path d="M46 62C46 62 48 66 50 66C52 66 54 62 54 62" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          {/* Hair front/bangs */}
          <path d="M24 50C24 35 35 24 50 24C65 24 76 35 76 50C76 50 68 38 50 38C32 38 24 50 24 50Z" fill="#DB2777" />
          {/* Cheeks */}
          <circle cx="37" cy="55" r="3" fill="#F43F5E" opacity="0.4" />
          <circle cx="63" cy="55" r="3" fill="#F43F5E" opacity="0.4" />
        </svg>
      </div>
    );
  }

  // Male flat 2D style avatar
  return (
    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border border-slate-100 font-bold overflow-hidden ${bg}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[85%] h-[85%]">
        {/* Short geometric hair */}
        <path d="M22 40C22 25 35 18 50 18C65 18 78 25 78 40" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
        {/* Face skin */}
        <circle cx="50" cy="54" r="26" fill="#FDBA74" />
        {/* Eyebrows */}
        <path d="M36 45H44" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M56 45H64" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Eyes */}
        <circle cx="40" cy="50" r="3" fill="#1E293B" />
        <circle cx="60" cy="50" r="3" fill="#1E293B" />
        {/* Joyful Smile */}
        <path d="M44 62C44 62 47 67 50 67C53 67 56 62 56 62" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
        {/* Trendy glasses outline */}
        <rect x="34" y="47" width="12" height="8" rx="1" stroke="#1E293B" strokeWidth="2" />
        <rect x="54" y="47" width="12" height="8" rx="1" stroke="#1E293B" strokeWidth="2" />
        <line x1="46" y1="51" x2="54" y2="51" stroke="#1E293B" strokeWidth="2" />
      </svg>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-medical-600 text-sm font-semibold uppercase tracking-wider block mb-2">
            PATIENT REVIEWS
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 tracking-tight">
            Loved By Our Patients
          </h2>
          <p className="text-slate-500 mt-2 text-sm">
            Read transparent, third-party verified reviews from community families who trust Healthy Smiles.
          </p>
        </div>

        {/* 3 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item, key) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: key * 0.1 }}
              className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200/50 flex flex-col justify-between relative"
            >
              <MessageSquareQuote className="absolute top-6 right-6 w-8 h-8 text-slate-200 pointer-events-none" />

              <div>
                {/* Visual rating stars */}
                <div className="flex gap-1 mb-5" aria-label={`Rating: ${item.rating} stars`}>
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic mb-6">
                  {item.review}
                </p>
              </div>

              {/* Patient Profile */}
              <div className="flex items-center gap-3.5 pt-5 border-t border-slate-200/50">
                <FlatFaceAvatar gender={item.gender} index={key} />
                <div>
                  <h4 className="font-display font-bold text-slate-950 text-sm sm:text-base leading-tight">
                    {item.name}
                  </h4>
                  <p className="text-slate-400 text-[11px] sm:text-xs">
                    {item.role}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
