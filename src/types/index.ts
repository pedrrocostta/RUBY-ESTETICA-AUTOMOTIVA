export interface NavLink {
  label: string;
  href: string;
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  tagline: string;
  concept: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappNumber: string;
  whatsappDefaultText: string;
  instagram: string;
  instagramHandle: string;
  googleMaps: string;
  locationShort: string;
  locationCity: string;
  locationState: string;
  email: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  services: ServiceItem[];
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface VehicleType {
  id: string;
  label: string;
}

export interface ContactPreference {
  id: string;
  label: string;
}
