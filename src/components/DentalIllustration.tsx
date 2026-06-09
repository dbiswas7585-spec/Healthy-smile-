import { motion } from 'motion/react';

export default function DentalIllustration({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Decorative clean 2D circle backgrounds */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-72 h-72 sm:w-[400px] sm:h-[400px] rounded-full bg-medical-50 -z-10"
      />
      <motion.div 
        animate={{ scale: [1, 0.96, 1], rotate: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-56 h-56 sm:w-[320px] sm:h-[320px] rounded-full bg-medical-100/50 -z-10"
      />

      <motion.svg 
        viewBox="0 0 500 500" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[360px] sm:max-w-[450px] drop-shadow-sm"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Soft cyan shield shape in background */}
        <path d="M250 50C160 50 120 90 120 180C120 320 250 430 250 430C250 430 380 320 380 180C380 90 340 50 250 50Z" fill="#E0F2FE" />
        
        {/* Flat geometric accent lines */}
        <circle cx="160" cy="140" r="16" fill="#F0F9FF" />
        <circle cx="340" cy="280" r="12" fill="#F0F9FF" />
        <circle cx="130" cy="300" r="8" fill="#F0F9FF" />

        {/* Outer shield frame */}
        <path d="M250 70C175 70 140 105 140 180C140 295 250 395 250 395C250 395 360 295 360 180C360 105 325 70 250 70Z" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 8" />

        {/* Sparkles/Stars representation of cleanliness (flat 2D stars) */}
        <g id="sparkle-top-right">
          <path d="M370 120L375 135L390 140L375 145L370 160L365 145L350 140L365 135L370 120Z" fill="#FBBF24" />
        </g>
        <g id="sparkle-left">
          <path d="M100 220L103 228L111 230L103 232L100 240L97 232L89 230L97 228L100 220Z" fill="#FBBF24" />
        </g>

        {/* Main 2D stylized tooth structure */}
        {/* Left main lobe */}
        <path d="M190 140C220 140 235 155 250 170C265 155 280 140 310 140C350 140 365 170 365 210C365 260 330 340 310 350C295 358 285 320 280 290C275 260 250 260 250 260C250 260 225 260 220 290C215 320 205 358 190 350C170 340 135 260 135 210C135 170 150 140 190 140Z" fill="#FFFFFF" />
        
        {/* Soft blue modern shadowing or highlights on tooth right side to make it 2D pop but remain flat */}
        <path d="M250 170C265 155 280 140 310 140C350 140 365 170 365 210C365 260 330 340 310 350C295 358 285 320 280 290C275 260 250 260 250 260V170Z" fill="#F0F9FF" />

        {/* Soft highlight/smile details on tooth */}
        <path d="M175 190C175 190 195 200 215 200" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
        <path d="M285 190C285 190 305 200 325 200" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />

        {/* A friendly smile/curve representing health */}
        <path d="M220 220C220 220 235 235 250 235C265 235 280 220 280 220" stroke="#0ea5e9" strokeWidth="8" strokeLinecap="round" />

        {/* Interactive glowing magic sparkle around the crest */}
        <circle cx="210" cy="120" r="4" fill="#38BDF8" />
        <circle cx="290" cy="115" r="5" fill="#38BDF8" />
      </motion.svg>
    </div>
  );
}
