import React from 'react';

interface ServiceIconProps {
  id: string;
  className?: string;
}

export default function ServiceIcon({ id, className = 'w-16 h-16' }: ServiceIconProps) {
  switch (id) {
    case 'teeth-cleaning':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Flat 2D blue circle background */}
          <circle cx="50" cy="50" r="46" fill="#F0F9FF" />
          {/* Interactive Tooth silhouette with Sparkles */}
          <path d="M38 35C45 35 48 40 50 44C52 40 55 35 62 35C72 35 76 42 76 52C76 64 68 76 64 78C61 80 58 72 56 68C54 64 50 64 50 64C50 64 46 64 44 68C42 72 39 80 36 78C32 76 24 64 24 52C24 42 28 35 38 35Z" fill="#E2E8F0" />
          <path d="M50 44C52 40 55 35 62 35C72 35 76 42 76 52C76 64 68 76 64 78C61 80 58 72 56 68C54 64 50 64V44Z" fill="#FFFFFF" />
          {/* Sparkles (2D golden stars) */}
          <path d="M72 30L74 34L78 35L74 36L72 40L70 36L66 35L70 34L72 30Z" fill="#FBBF24" />
          <path d="M28 26L29 29L32 30L29 31L28 34L27 31L24 30L27 29L28 26Z" fill="#FBBF24" />
          {/* Water droplets/freshness representation */}
          <ellipse cx="40" cy="48" rx="4" ry="4" fill="#38BDF8" />
          <ellipse cx="60" cy="52" rx="3" ry="3" fill="#38BDF8" />
          <path d="M50 64C50 64 50 56 46 56" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'dental-implants':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="50" cy="50" r="46" fill="#F0F9FF" />
          {/* Crown */}
          <path d="M36 32C42 32 46 36 50 40C54 36 58 32 64 32C72 32 76 38 76 46C76 54 72 58 66 60L64 56H36L34 60C28 58 24 54 24 46C24 38 28 32 36 32Z" fill="#FFFFFF" />
          {/* Implant Titanium screw (2D grey/blue flat style) */}
          <rect x="46" y="58" width="8" height="24" rx="2" fill="#94A3B8" />
          {/* Screw threads */}
          <rect x="42" y="64" width="16" height="3" fill="#0284c7" rx="1.5" />
          <rect x="42" y="70" width="16" height="3" fill="#0284c7" rx="1.5" />
          <rect x="42" y="76" width="16" height="3" fill="#0284c7" rx="1.5" />
          {/* Supportive Shield outline back of implant */}
          <path d="M50 14V24" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
          <circle cx="50" cy="14" r="3" fill="#0ea5e9" />
        </svg>
      );

    case 'teeth-whitening':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="50" cy="50" r="46" fill="#F0F9FF" />
          {/* Glowing bright white tooth with soft gradient shine */}
          <path d="M38 32C45 32 48 37 50 41C52 37 55 32 62 32C72 32 76 39 76 49C76 61 68 73 64 75C61 77 58 69 56 65C54 61 50 61 50 61C50 61 46 61 44 65C42 69 39 77 36 75C32 73 24 61 24 49C24 39 28 32 38 32Z" fill="#FFFFFF" />
          {/* Bright yellow aesthetic stars */}
          <path d="M50 16L53 23L60 25L53 27L50 34L47 27L40 25L47 23L50 16Z" fill="#FBBF24" />
          <path d="M74 46L76 50L80 51L76 52L74 56L72 52L68 51L72 50L74 46Z" fill="#FBBF24" />
          <path d="M26 44L28 48L32 49L28 50L26 54L24 50L20 49L24 48L26 44Z" fill="#FBBF24" />
          {/* Shine lines */}
          <path d="M34 50C34 50 38 52 42 50" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
          <path d="M58 52C58 52 62 54 66 52" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'root-canal':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="50" cy="50" r="46" fill="#F0F9FF" />
          {/* Transparent cross-section of tooth */}
          <path d="M38 30C45 30 48 35 50 39C52 35 55 30 62 30C72 30 76 37 76 47C76 59 68 71 64 73C61 75 58 67 56 63C54 59 50 59 50 59C50 59 46 59 44 63C42 67 39 75 36 73C32 71 24 59 24 47C24 37 28 30 38 30Z" fill="#FFFFFF" />
          {/* Inner root canal pulp (red/pink/yellow nerve to show therapy, represented beautifully as a glowing protective core) */}
          <path d="M48 44C48 44 50 48 50 52C50 56 46 62 46 66M52 44C52 44 50 48 50 52C50 56 54 62 54 66" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          {/* Shield protecting the tooth */}
          <path d="M32 50C32 50 50 58 68 50" stroke="#0084c7" strokeWidth="4" strokeLinecap="round" />
          {/* Laser ray or light of gentle/precise care */}
          <path d="M50 16V28" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 3" />
        </svg>
      );

    case 'orthodontics':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="50" cy="50" r="46" fill="#F0F9FF" />
          {/* Dental Row arch */}
          <path d="M26 62C26 40 34 26 50 26C66 26 74 40 74 62" stroke="#CBD5E1" strokeWidth="12" strokeLinecap="round" />
          {/* Pure orthodontic brackets (small flat blocks with cross braces wires) */}
          {/* Central wire */}
          <path d="M22 61C22 41 32 30 50 30C68 30 78 41 78 61" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
          {/* Left bracket */}
          <rect x="28" y="44" width="8" height="8" rx="1.5" fill="#475569" />
          <path d="M26 48H38" stroke="#94A3B8" strokeWidth="2" />
          {/* Center bracket */}
          <rect x="46" y="26" width="8" height="8" rx="1.5" fill="#475569" />
          <path d="M44 30H56" stroke="#94A3B8" strokeWidth="2" />
          {/* Right bracket */}
          <rect x="64" y="44" width="8" height="8" rx="1.5" fill="#475569" />
          <path d="M62 48H74" stroke="#94A3B8" strokeWidth="2" />
          {/* Bright sparkles on alignment brackets */}
          <circle cx="50" cy="22" r="3" fill="#FBBF24" />
          <circle cx="32" cy="40" r="2.5" fill="#FBBF24" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="50" cy="50" r="46" fill="#F0F9FF" />
          <circle cx="50" cy="50" r="15" fill="#0ea5e9" />
        </svg>
      );
  }
}
