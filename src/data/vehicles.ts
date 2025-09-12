import { Vehicle } from '../types';

export const vehicles: Vehicle[] = [
  {
    id: 'lincoln-stretch-limo',
    name: 'Lincoln Stretch Limousine',
    type: 'Stretch Limousine',
    capacity: 10,
    hourlyRate: 95,
    image: '/mkt.jpg',
    gallery: [
      '/mkt.jpg',
      '/limo-mkt-interior.jpg'
    ],
    features: ['8-10 Passengers', 'Luxury Interior', 'Mini Bar', 'Privacy Partition'],
    description: 'Classic Lincoln stretch limousine perfect for weddings and special occasions.',
    amenities: ['Premium leather seating', 'Mini bar setup', 'Privacy partition', 'Premium sound system', 'Mood lighting', 'Climate control']
  },
  {
    id: 'hummer-limousine',
    name: 'Hummer Limousine',
    type: 'Stretch Limousine',
    capacity: 20,
    hourlyRate: 145,
    image: '/Your-Ride-Is-Here-Hummer-H2-Stretch-Limo.jpg',
    gallery: [
      '/Your-Ride-Is-Here-Hummer-H2-Stretch-Limo.jpg',
      '/limo-hummer-interior.jpg'
    ],
    features: ['20 Passengers', 'Bold Design', 'Premium Sound', 'Party Atmosphere'],
    description: 'Eye-catching Hummer limousine that makes a statement for any celebration.',
    amenities: ['Spacious interior', 'Premium sound system', 'LED lighting', 'Bar area', 'Climate control', 'Tinted windows']
  },
  {
    id: 'suv-escalade-limo',
    name: 'SUV Escalade Limousine',
    type: 'SUV Limousine',
    capacity: 16,
    hourlyRate: 125,
    image: '/SUV Limo.jpg',
    gallery: [
      '/SUV Limo.jpg',
      '/IMG_0517.jpg'
    ],
    features: ['16 Passengers', 'SUV Comfort', 'Luxury Appointments', 'Spacious Interior'],
    description: 'Cadillac Escalade limousine combining luxury with commanding presence.',
    amenities: ['Premium SUV comfort', 'Leather seating', 'High-end audio system', 'Climate zones', 'Privacy glass', 'Beverage area']
  },
  {
    id: 'party-bus-14-16',
    name: 'Party Bus 14-16 Passengers',
    type: 'Party Bus',
    capacity: 16,
    hourlyRate: 115,
    image: '/pb20.jpg',
    gallery: [
      '/pb20.jpg',
      '/pb2.jpg'
    ],
    features: ['14-16 Passengers', 'Party Atmosphere', 'Sound System', 'LED Lighting'],
    description: 'Premium party bus rental for 14-16 passengers. Ideal for birthday parties, bachelorette parties, and small group celebrations with LED lighting and sound system.',
    amenities: ['Comfortable party seating', 'Premium sound system', 'LED lighting', 'Dance area', 'Refreshment space', 'Climate control']
  },
  {
    id: 'party-bus-18-20',
    name: 'Party Bus 18-20 Passengers',
    type: 'Party Bus',
    capacity: 20,
    hourlyRate: 135,
    image: '/a6b49ea6a58946649d30405e812deacd.jpeg',
    gallery: [
      '/a6b49ea6a58946649d30405e812deacd.jpeg',
      '/pb3.jpeg'
    ],
    features: ['18-20 Passengers', 'Premium Interior', 'Dance Floor', 'Bar Area'],
    description: 'Mid-size party bus rental perfect for birthday parties, prom groups, and celebrations. Features dance floor, bar area, and premium entertainment system for 18-20 passengers.',
    amenities: ['Party seating layout', 'Dance floor space', 'Premium audio', 'LED strip lighting', 'Bar setup', 'Air conditioning']
  },
  {
    id: 'party-bus-24-26',
    name: 'Party Bus 24-26 Passengers',
    type: 'Party Bus',
    capacity: 26,
    hourlyRate: 155,
    image: '/limo_party_20.jpg',
    gallery: [
      '/limo_party_20.jpg',
      '/20-passenger-party-bus-interior-2-900x675.jpg'
    ],
    features: ['24-26 Passengers', 'Spacious Interior', 'Premium Sound', 'Party Lighting'],
    description: 'Large party bus perfect for bigger celebrations and group events.',
    amenities: ['Spacious party layout', 'Premium sound system', 'Colorful LED lighting', 'Dance area', 'Multiple seating zones', 'Climate control']
  },
  {
    id: 'party-bus-28-30',
    name: 'Party Bus 28-30 Passengers',
    type: 'Party Bus',
    capacity: 30,
    hourlyRate: 195,
    image: '/outside.jpg',
    gallery: [
      '/outside.jpg',
      '/30 passenger bus.jpg'
    ],
    features: ['28-30 Passengers', 'Premium Features', 'Entertainment System', 'Full Bar'],
    description: 'Luxury party bus for large groups with premium amenities and entertainment.',
    amenities: ['Premium party seating', 'Full entertainment system', 'Professional lighting', 'Full bar setup', 'Dance floor', 'Premium climate control']
  },
  {
    id: 'party-bus-40',
    name: 'Party Bus 40 Passengers',
    type: 'Party Bus',
    capacity: 40,
    hourlyRate: 195,
    image: '/baaaa31869b4432c9d7afce3709e4f24 - Copy.jpeg',
    gallery: [
      '/baaaa31869b4432c9d7afce3709e4f24 - Copy.jpeg',
      '/40-Passenger-Maximus.jpg'
    ],
    features: ['40 Passengers', 'Maximum Capacity', 'Club Atmosphere', 'Premium Entertainment'],
    description: 'Our largest party bus perfect for major celebrations and large group events.',
    amenities: ['Maximum seating capacity', 'Club-style interior', 'State-of-the-art sound', 'Professional lighting system', 'Multiple bar areas', 'Dance floor with pole']
  },
  {
    id: 'mercedes-party-van',
    name: 'Mercedes Party Van',
    type: 'Party Bus',
    capacity: 14,
    hourlyRate: 105,
    image: '/1043ec77-50bd-440e-b758-9c57456e3caf.jpeg',
    gallery: [
      '/1043ec77-50bd-440e-b758-9c57456e3caf.jpeg',
      '/b7565e1e-0766-403a-ac75-fd3e7598c708.jpeg'
    ],
    features: ['10-14 Passengers', 'Mercedes Quality', 'Compact Party Space', 'Premium Comfort'],
    description: 'Mercedes Sprinter party van combining luxury with intimate party atmosphere.',
    amenities: ['Mercedes premium interior', 'Party lighting', 'Sound system', 'Comfortable seating', 'Climate control', 'Beverage area']
  },
  {
    id: 'mercedes-corporate-van',
    name: 'Mercedes Corporate Van',
    type: 'SUV Limousine',
    capacity: 14,
    hourlyRate: 85,
    image: '/van1.jpg',
    gallery: [
      '/van1.jpg',
      '/van2.jpg'
    ],
    features: ['10-14 Passengers', 'Executive Comfort', 'Business Amenities', 'Professional Interior'],
    description: 'Mercedes Sprinter van designed for corporate transportation and executive travel.',
    amenities: ['Executive seating', 'Business-class interior', 'WiFi connectivity', 'Power outlets', 'Climate control', 'Privacy windows']
  },
  {
    id: 'sedan-car',
    name: 'Luxury Sedan',
    type: 'SUV Limousine',
    capacity: 4,
    hourlyRate: 65,
    image: '/sedan1.jpg',
    gallery: [
      '/sedan1.jpg',
      '/sedan2.jpg'
    ],
    features: ['1-4 Passengers', 'Executive Comfort', 'Professional Service', 'Airport Ready'],
    description: 'Premium sedan perfect for executive transportation and airport transfers.',
    amenities: ['Luxury leather seating', 'Climate control', 'Premium sound system', 'Professional chauffeur', 'Luggage space', 'Phone charging']
  },
  {
    id: 'suv-car',
    name: 'Luxury SUV',
    type: 'SUV Limousine',
    capacity: 7,
    hourlyRate: 75,
    image: '/suvcar1.jpg',
    gallery: [
      '/suvcar1.jpg',
      '/suv2.jpg'
    ],
    features: ['1-7 Passengers', 'SUV Comfort', 'Spacious Interior', 'All-Weather'],
    description: 'Luxury SUV providing comfort and space for small groups and families.',
    amenities: ['Premium SUV interior', 'Spacious seating', 'Climate zones', 'Entertainment system', 'Cargo space', 'All-weather capability']
  },
  {
    id: 'coach-bus-57',
    name: 'Coach Bus 57 Passengers',
    type: 'Coach Bus',
    capacity: 57,
    hourlyRate: 165,
    image: '/charter1.jpg',
    gallery: [
      '/charter1.jpg',
      '/charter2.jpg'
    ],
    features: ['57 Passengers', 'Long Distance Comfort', 'Restroom', 'Entertainment System'],
    description: 'Full-size coach bus perfect for large group transportation and long-distance travel.',
    amenities: ['Comfortable reclining seats', 'Onboard restroom', 'Entertainment system', 'Climate control', 'Luggage storage', 'WiFi connectivity']
  },
  {
    id: 'classic-rolls-royce',
    name: 'Classic Rolls Royce',
    type: 'Stretch Limousine',
    capacity: 4,
    hourlyRate: 185,
    image: '/Vintage 1957.jpg',
    gallery: [
      '/Vintage 1957.jpg',
      '/Rolls-Royce-Silver-Cloud-Interior.png'
    ],
    features: ['4 Passengers', 'Classic Elegance', 'Vintage Luxury', 'Premium Chauffeur'],
    description: 'Timeless elegance meets modern luxury in our meticulously maintained classic Rolls Royce.',
    amenities: ['Hand-crafted leather interior', 'Classic wood trim', 'Premium sound system', 'Climate control', 'Champagne service', 'Red carpet service']
  },
  {
    id: 'vintage-bentley',
    name: 'Vintage Bentley',
    type: 'Stretch Limousine',
    capacity: 6,
    hourlyRate: 185,
    image: '/Vintage car.jpg',
    gallery: [
      '/Vintage car.jpg',
      '/Rolls-Royce-Silver-Cloud-1.jpg'
    ],
    features: ['6 Passengers', 'Vintage Style', 'Classic British Luxury', 'Distinguished Service'],
    description: 'Experience the distinguished elegance of our vintage Bentley, perfect for sophisticated occasions.',
    amenities: ['Vintage leather seating', 'Classic British styling', 'Premium audio system', 'Climate control', 'Beverage service', 'Professional chauffeur']
  }
];