export interface Vehicle {
  id: string;
  name: string;
  type: 'Party Bus' | 'Stretch Limousine' | 'SUV Limousine' | 'Coach Bus';
  capacity: number;
  hourlyRate: number;
  image: string;
  gallery: string[];
  features: string[];
  description: string;
  amenities: string[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
  event: string;
}

export interface QuoteForm {
  name: string;
  phone: string;
  email: string;
  pickupLocation: string;
  dropoffLocation: string;
  eventType: string;
  date: string;
  time: string;
  vehicleId: string;
  passengers: number;
  additionalNotes: string;
}