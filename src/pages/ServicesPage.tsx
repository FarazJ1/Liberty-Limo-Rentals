import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Sparkles, Plane, Building, Gift, Moon, ArrowRight, Users, Clock, Star, CheckCircle, DollarSign, Calendar, MapPin, Phone } from 'lucide-react';
import { services } from '../data/services';

const iconMap = {
  Heart,
  Sparkles,
  Plane,
  Building,
  Gift,
  Moon
};

const ServicesPage: React.FC = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [activeService, setActiveService] = useState<string | null>(null);
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  const serviceStats = [
    { number: '2,500+', label: 'Weddings Served', icon: Heart },
    { number: '1,800+', label: 'Prom Nights', icon: Sparkles },
    { number: '950+', label: 'Corporate Events', icon: Building },
    { number: '3,200+', label: 'Airport Transfers', icon: Plane }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Choose Your Service',
      description: 'Select the perfect service for your occasion from our comprehensive offerings.',
      icon: Star
    },
    {
      step: '02',
      title: 'Get Instant Quote',
      description: 'Receive transparent pricing instantly with our smart calculator system.',
      icon: DollarSign
    },
    {
      step: '03',
      title: 'Book & Confirm',
      description: 'Secure your reservation with flexible booking and confirmation process.',
      icon: Calendar
    },
    {
      step: '04',
      title: 'Enjoy the Ride',
      description: 'Experience luxury transportation with our professional chauffeur service.',
      icon: CheckCircle
    }
  ];

  const testimonialsByService = {
    'weddings': {
      quote: "Liberty Limo made our wedding day absolutely perfect! The attention to detail was incredible.",
      author: "Sarah & Michael",
      rating: 5
    },
    'proms': {
      quote: "Best prom night ever! The party bus was amazing and the driver was so professional.",
      author: "Madison & Friends",
      rating: 5
    },
    'corporate': {
      quote: "Impressed our international clients. Professional service that reflects our company values.",
      author: "Robert Chen, CEO",
      rating: 5
    },
    'airport': {
      quote: "Reliable, punctual, and comfortable. Perfect for business travel needs.",
      author: "Dr. Patricia Johnson",
      rating: 5
    },
    'birthdays': {
      quote: "The party bus made my 30th birthday unforgettable! Everyone had an amazing time.",
      author: "Alexandra Thompson",
      rating: 5
    },
    'nightlife': {
      quote: "Safe, fun, and luxurious. The perfect way to experience the nightlife scene.",
      author: "Marcus & David",
      rating: 5
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-32">
      {/* Hero Section with Interactive Background */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="w-full h-full bg-cover bg-center bg-fixed"
            style={{
              backgroundImage: 'linear-gradient(135deg, rgba(13,13,13,0.8), rgba(201,166,70,0.3)), url(https://images.pexels.com/photos/2533092/pexels-photo-2533092.jpeg)'
            }}
          />
          {/* Animated particles */}
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-amber-400 rounded-full opacity-20"
                animate={{
                  x: [0, 100, 0],
                  y: [0, -100, 0],
                  opacity: [0.2, 0.8, 0.2]
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`
                }}
              />
            ))}
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 px-4"
          >
            Professional Luxury Transportation <span className="text-amber-400 relative">
              Services
              <motion.div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-amber-400"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8 px-4"
          >
            Professional limousine and party bus rental services for every special occasion. From elegant wedding transportation to exciting prom party buses, corporate executive services to reliable airport transfers - we provide luxury vehicles and professional chauffeurs nationwide.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/quote"
              className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Get Instant Quote
            </Link>
            <a
              href="tel:8555511808"
              className="border-2 border-amber-400 text-amber-400 px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300"
            >
              Call (855) 551-1808
            </a>
          </motion.div>
        </div>
      </section>

      {/* Service Stats */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Trusted by <span className="text-amber-400">Thousands</span>
            </h2>
            <p className="text-gray-300 text-lg">Our experience speaks for itself</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {serviceStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="bg-amber-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-gray-900" />
                </div>
                <div className="text-3xl font-bold text-amber-400 mb-2">{stat.number}</div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Services Grid */}
      <section ref={ref} className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Our Premium <span className="text-amber-400">Services</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Click on any service to explore detailed information and see what makes each experience special.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon as keyof typeof iconMap];
              const isActive = activeService === service.id;
              const isHovered = hoveredService === service.id;
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="group cursor-pointer"
                  onMouseEnter={() => setHoveredService(service.id)}
                  href="tel:7702703358"
                  onClick={() => setActiveService(isActive ? null : service.id)}
                >
                  <div className={`bg-gray-800 rounded-2xl p-8 transition-all duration-500 transform ${
                    isHovered || isActive 
                      ? 'bg-gradient-to-br from-gray-800 to-amber-900/20 -translate-y-4 shadow-2xl shadow-amber-400/20' 
                      : 'hover:bg-gray-750 hover:-translate-y-2 hover:shadow-2xl'
                  }`}>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-300 ${
                      isHovered || isActive
                        ? 'bg-gradient-to-r from-amber-400 to-yellow-500 scale-110'
                        : 'bg-gradient-to-r from-amber-400 to-yellow-500 group-hover:scale-110'
                    }`}>
                      <IconComponent className="w-8 h-8 text-gray-900" />
                    </div>
                    
                    <h3 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
                      isHovered || isActive ? 'text-amber-400' : 'text-white'
                    }`}>
                      {service.name}
                    </h3>
                    
                    <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                    
                    <AnimatePresence>
                      {(isActive || isHovered) && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-gray-700 pt-6 mb-6">
                            <h4 className="text-lg font-semibold text-amber-400 mb-3">What's Included:</h4>
                            <div className="space-y-2">
                              {service.features.map((feature) => (
                                <div key={feature} className="flex items-center space-x-3">
                                  <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                                  <span className="text-gray-300 text-sm">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Service-specific testimonial */}
                          {testimonialsByService[service.id as keyof typeof testimonialsByService] && (
                            <div className="bg-gray-700/50 rounded-lg p-4 mb-4">
                              <div className="flex items-center mb-2">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                                ))}
                              </div>
                              <p className="text-gray-300 text-sm italic mb-2">
                                "{testimonialsByService[service.id as keyof typeof testimonialsByService].quote}"
                              </p>
                              <p className="text-amber-400 text-xs font-semibold">
                                - {testimonialsByService[service.id as keyof typeof testimonialsByService].author}
                              </p>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Link
                      to="/quote"
                      className={`inline-flex items-center space-x-2 font-semibold transition-all duration-300 ${
                        isHovered || isActive
                          ? 'text-amber-300 hover:text-amber-200'
                          : 'text-amber-400 hover:text-amber-300'
                      }`}
                    >
                      <span>Get Quote for This Service</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Process */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              How It <span className="text-amber-400">Works</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our simple 4-step process makes booking luxury transportation effortless.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group relative"
              >
                {/* Connection line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-amber-400 to-transparent transform -translate-x-1/2 z-0" />
                )}
                
                <div className="relative z-10">
                  <div className="bg-gradient-to-r from-amber-400 to-yellow-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 relative">
                    <step.icon className="w-10 h-10 text-gray-900" />
                    <div className="absolute -top-2 -right-2 bg-gray-900 text-amber-400 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Service Comparison */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Choose <span className="text-amber-400">Liberty Limo</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See how we compare to other transportation options.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full bg-gray-800 rounded-2xl overflow-hidden">
              <thead className="bg-gradient-to-r from-amber-400 to-yellow-500">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-900 font-bold">Features</th>
                  <th className="px-6 py-4 text-center text-gray-900 font-bold">Liberty Limo</th>
                  <th className="px-6 py-4 text-center text-gray-900 font-bold">Rideshare</th>
                  <th className="px-6 py-4 text-center text-gray-900 font-bold">Taxi</th>
                  <th className="px-6 py-4 text-center text-gray-900 font-bold">Rental Car</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                {[
                  ['Professional Chauffeur', '✓', '✗', '△', '✗'],
                  ['Luxury Vehicles', '✓', '△', '✗', '△'],
                  ['Fixed Pricing', '✓', '✗', '△', '✓'],
                  ['24/7 Availability', '✓', '✓', '△', '✓'],
                  ['Group Transportation', '✓', '✗', '✗', '△'],
                  ['Premium Amenities', '✓', '✗', '✗', '✗'],
                  ['No Parking Hassles', '✓', '✓', '✓', '✗'],
                  ['Fully Licensed & Insured', '✓', '△', '✓', '△']
                ].map((row, index) => (
                  <motion.tr
                    key={row[0]}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold">{row[0]}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-green-400 text-xl font-bold">{row[1]}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-xl font-bold ${
                        row[2] === '✓' ? 'text-green-400' : 
                        row[2] === '△' ? 'text-yellow-400' : 'text-red-400'
                      }`}>{row[2]}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-xl font-bold ${
                        row[3] === '✓' ? 'text-green-400' : 
                        row[3] === '△' ? 'text-yellow-400' : 'text-red-400'
                      }`}>{row[3]}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-xl font-bold ${
                        row[4] === '✓' ? 'text-green-400' : 
                        row[4] === '△' ? 'text-yellow-400' : 'text-red-400'
                      }`}>{row[4]}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Ready to Experience Luxury?
            </h2>
            <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Liberty Limo Rentals for their special occasions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
              <div className="flex items-center space-x-2 text-gray-800">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Instant Quotes</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-800">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">24/7 Service</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-800">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Professional Chauffeurs</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/quote"
                className="bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Your Service Now</span>
              </Link>
              <a
                href="tel:8555511808"
                className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call (855) 551-1808</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;