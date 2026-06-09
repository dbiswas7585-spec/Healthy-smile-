export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  priceRange: string;
  iconName: string; // references lucide icon
}

export interface DentistItem {
  name: string;
  role: string;
  spec: string;
  color: string;
}

export interface ValueItem {
  title: string;
  description: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  review: string;
  rating: number;
  role: string;
  gender: 'm' | 'f' | 'nb';
}

export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
  status: 'Pending' | 'Confirmed';
  createdAt: string;
}
