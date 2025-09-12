import { Service } from '../types';

export const services: Service[] = [
  {
    id: 'weddings',
    name: 'Weddings',
    description: 'Make your special day unforgettable with our luxury wedding transportation services.',
    icon: 'Heart',
    features: ['Bridal party transportation', 'Decorated vehicles', 'Professional chauffeurs', 'Red carpet service', 'Champagne service', 'Photo opportunities']
  },
  {
    id: 'proms',
    name: 'Proms & Homecoming',
    description: 'Arrive in style at your prom or homecoming with our premium party buses and limousines.',
    icon: 'Sparkles',
    features: ['Group discounts', 'Safe transportation', 'Music and entertainment', 'Photo sessions', 'Parent peace of mind', 'Memorable experience']
  },
  {
    id: 'airport',
    name: 'Airport Transfers',
    description: 'Reliable and luxurious airport transportation for individuals and groups.',
    icon: 'Plane',
    features: ['Flight monitoring', 'Meet and greet service', 'Luggage assistance', 'On-time guarantee', 'Corporate accounts', 'Group transportation']
  },
  {
    id: 'corporate',
    name: 'Corporate Events',
    description: 'Professional transportation solutions for your business events and client entertainment.',
    icon: 'Building',
    features: ['Executive transportation', 'Corporate accounts', 'Professional chauffeurs', 'Wi-Fi connectivity', 'Business amenities', 'Flexible scheduling']
  },
  {
    id: 'birthdays',
    name: 'Birthday Parties',
    description: 'Celebrate in style with our party buses and limousines designed for birthday fun.',
    icon: 'Gift',
    features: ['Party atmosphere', 'Music and lighting', 'Beverage service', 'Photo opportunities', 'Age-appropriate options', 'Memorable celebrations']
  },
  {
    id: 'nightlife',
    name: 'Night Out',
    description: 'Experience nightlife safely and in luxury with our premium party transportation.',
    icon: 'Moon',
    features: ['Club transportation', 'Bar hopping tours', 'Safe designated driver', 'VIP treatment', 'Group packages', 'Late night service']
  }
];