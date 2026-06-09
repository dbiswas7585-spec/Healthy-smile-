import { ServiceItem, ValueItem, TestimonialItem, DentistItem } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'teeth-cleaning',
    name: 'Teeth Cleaning',
    description: 'Professional plaque removal, polishing, and comprehensive scaling for sparkling hygiene and fresh breath.',
    priceRange: '$90 - $180',
    iconName: 'Sparkles',
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    description: 'Permanent, naturally looking prosthetic teeth replacement restoring full bite force and cosmetic confidence.',
    priceRange: '$1,500 - $3,200',
    iconName: 'ShieldCheck',
  },
  {
    id: 'teeth-whitening',
    name: 'Teeth Whitening',
    description: 'Advanced safe whitening treatment brightening your smile up to eight shades in an hour.',
    priceRange: '$250 - $450',
    iconName: 'Smile',
  },
  {
    id: 'root-canal',
    name: 'Root Canal Treatment',
    description: 'Virtually pain-free, state-of-the-art gentle therapy to rescue and preserve infected tooth structures.',
    priceRange: '$600 - $1,100',
    iconName: 'HeartPulse',
  },
  {
    id: 'orthodontics',
    name: 'Orthodontics',
    description: 'Modern aligners and structural braces engineered to adjust teeth placement into a majestic alignment.',
    priceRange: '$2,800 - $5,500',
    iconName: 'Activity',
  },
];

export const VALUES_DATA: ValueItem[] = [
  {
    title: 'Experienced Dentists',
    description: 'Our licensed, award-winning specialists bring over 45 combined years of care across multiple dental disciplines.',
    iconName: 'GraduationCap',
  },
  {
    title: 'Modern Equipment',
    description: 'Utilizing low-radiation digital imaging, ultra-quiet handpieces, and 3D intraoral digital scanners.',
    iconName: 'Cpu',
  },
  {
    title: 'Affordable Care',
    description: 'Transparent flat rates, active network insurance coverage, and flexible interest-free payment solutions.',
    iconName: 'DollarSign',
  },
  {
    title: 'Friendly Staff',
    description: 'Comfort-oriented customer care team. Enjoy complimentary warm blankets, eye masks, and soft music.',
    iconName: 'Heart',
  },
];

export const DENTISTS_DATA: DentistItem[] = [
  {
    name: 'Dr. Sarah Mitchell, DDS',
    role: 'Lead Cosmetic Dentist',
    spec: 'Specializes in teeth whitening, implants, and veneers. 15+ years experience.',
    color: 'bg-medical-100 text-medical-700',
  },
  {
    name: 'Dr. James Lim, DMD',
    role: 'Orthodontics Director',
    spec: 'Expert in pediatric & adult modern braces and clear aligner therapies.',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  },
  {
    name: 'Dr. Elena Rostova, DDS',
    role: 'Endodontics Specialist',
    spec: 'Expert in pain-free, specialized microscopic root canal treatments.',
    color: 'bg-sky-50 text-sky-700 border-sky-100',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't1',
    name: 'David Reynolds',
    review: '"I used to dread going to the dentist, but this clinic completely changed my mind. The root canal treatment was completely pain-free, and they walked me through every step. Highly professional staff!"',
    rating: 5,
    role: 'Patient since 2024',
    gender: 'm',
  },
  {
    id: 't2',
    name: 'Sophia Chen',
    review: '"The teeth whitening treatment here is amazing! In just one visit, my teeth got visibly brighter. They gave me complimentary headphones, and the chairs are super comfortable. Definitely recommending to everyone."',
    rating: 5,
    role: 'Cosmetic Patient',
    gender: 'f',
  },
  {
    id: 't3',
    name: 'Marcus Brody',
    review: '"From booking my appointment online to getting fitted with modern braces, their entire procedure is incredibly seamless. Affordable pricing options and no hidden costs. A truly modern experience!"',
    rating: 5,
    role: 'Orthodontic Patient',
    gender: 'm',
  },
];
