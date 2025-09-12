import React from 'react';
import { memo, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Car, Users, Clock, Shield, Star, ArrowRight, CheckCircle, Smartphone, Award, Phone, MessageCircle } from 'lucide-react';
import { DollarSign } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import AccreditationBanner from '../components/AccreditationBanner';
import LiveSocialProof from '../components/LiveSocialProof';
import FAQSection from '../components/FAQSection';
import TrustSignals from '../components/TrustSignals';

// Memoize static data to prevent re-creation
const features = [
  {
    icon: Car,
    title: 'Luxury Fleet',
    description: 'Premium vehicles with latest amenities and technology'
  },
  {
    icon: Users,
    title: 'Professional Chauffeurs',
    description: 'Licensed, uniformed, and background-checked drivers'
  },
  {
    icon: Smartphone,
    title: 'Easy Booking',
    description: 'Easy online booking with real-time availability'
  },
  {
    icon: Shield,
    title: 'Fully Licensed',
    description: '$2M insurance coverage and DOT certified'
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'America\'s #1 rated luxury transportation service'
  }
];

const services = [
  'Weddings & Special Events',
  'Corporate Transportation',
  'Airport Transfers',
  'Proms & Homecoming',
  'Bachelor & Bachelorette Parties',
  'Wine Tours & Sightseeing'
];

const vehicles = [
  {
    id: 1,
    name: 'Chrysler 300 Stretch',
    type: 'Stretch Limo',
    capacity: 10,
    hourlyRate: 95,
    description: 'Classic elegance with modern amenities'
  },
  {
    id: 2,
    name: 'Hummer H2 Stretch',
    type: 'Stretch Limo',
    capacity: 20,
    hourlyRate: 145,
    description: 'Bold and spacious for larger groups'
  },
  {
    id: 3,
    name: 'Cadillac Escalade',
    type: 'SUV',
    capacity: 6,
    hourlyRate: 125,
    description: 'Luxury SUV perfect for executive travel'
  },
  {
    id: 4,
    name: 'Mercedes Sprinter',
    type: 'Party Bus',
    capacity: 14,
    hourlyRate: 105,
    description: 'Premium party bus with full amenities'
  },
  {
    id: 5,
    name: 'Lincoln Navigator',
    type: 'SUV',
    capacity: 8,
    hourlyRate: 75,
    description: 'Spacious luxury for small groups'
  }
];

// Memoized components for better performance
const HeroSection = memo(() => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3 });
  
  return (
    <section ref={heroRef} className="relative flex items-center justify-center overflow-hidden h-screen pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/wmremove-transformed.jpeg"
          alt="Liberty Limo Luxury Transportation"
          className="w-full h-full object-cover object-center"
          loading="eager"
          decoding="sync"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 text-center text-theme-primary px-4">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight px-2 drop-shadow-2xl"
          style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)' }}
        >
          <span className="text-luxury-gold font-display drop-shadow-2xl">Premium Luxury</span>
          <br />
          <span className="text-white font-display drop-shadow-2xl">Limousine & Party Bus Rentals</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 text-white max-w-3xl mx-auto leading-relaxed px-4 font-body drop-shadow-lg"
          style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8)' }}
        >
          Professional Luxury Transportation Services Nationwide | Weddings, Proms, Corporate Events & Airport Transfers | Licensed & Insured Since 2015
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 px-4"
        >
          <a
            href="tel:8555511808"
            className="flex items-center space-x-2 text-luxury-gold hover:text-yellow-300 transition-colors text-base sm:text-lg font-semibold drop-shadow-lg"
            style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}
          >
            <Phone className="w-5 h-5" />
            <span>(855) 551-1808</span>
          </a>
          <span className="hidden sm:block text-white drop-shadow-lg">|</span>
          <a
            href="https://wa.me/17868225815"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-luxury-gold hover:text-yellow-300 transition-colors text-base sm:text-lg font-semibold drop-shadow-lg"
            style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}
          >
            <MessageCircle className="w-5 h-5" />
            <span>WhatsApp: (786) 822-5815</span>
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4"
        >
          <Link
            to="/quote"
            className="btn-theme-primary px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-center font-body will-change-transform"
          >
            Get Instant Quote
          </Link>
          <Link
            to="/fleet"
            className="btn-theme-secondary px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 text-center font-body will-change-transform"
          >
            View Our Fleet
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={heroInView ? { opacity: 1 } : {}}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        style={{ willChange: 'transform' }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-luxury-gold rounded-full flex justify-center"
          style={{ willChange: 'transform' }}
        >
          <div className="w-1 h-3 bg-luxury-gold rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';

const HomePage: React.FC = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3 });
  const [statsRef, statsInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [featuresRef, featuresInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [testimonialsRef, testimonialsInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [quickFormRef, quickFormInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Memoize vehicle images to prevent re-computation
  const vehicleImages = useMemo(() => ({
    1: '/price4limo-black-chrysler-300-limousine.jpg',
    2: '/hummer-limousine-banner.jpg',
    3: '/new_york-banner_xxl.jpg',
    4: '/WhatsApp Image 2024-05-08 at 7.32.29 PM.jpeg',
    5: '/lincoln-stretch-limo-rental-orlando-5-600x450-1.jpg'
  }), []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const form = e.target as HTMLFormElement;
      const formData = new FormData(form);
      
      const response = await fetch('https://formspree.io/f/mgvzgyrn', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
        // Auto-hide after 5 seconds
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      } else {
        const data = await response.json();
        console.error('Form submission error:', data);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="bg-theme-primary" style={{ contain: 'layout' }}>
        <HeroSection />

        {/* Stats Section */}
        <section ref={statsRef} className="py-12 bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center max-w-4xl mx-auto"
            >
              <div>
                <AnimatedCounter end={8500} suffix="+" />
                <p className="text-white text-base mt-1">Happy Clients</p>
              </div>
              <div>
                <AnimatedCounter end={500000} suffix="+" />
                <p className="text-white text-base mt-1">Miles Driven</p>
              </div>
              <div>
                <AnimatedCounter end={15000} suffix="+" />
                <p className="text-white text-base mt-1">Events Served</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Quick Quote Form Section */}
        <section ref={quickFormRef} className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={quickFormInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Get Your <span className="text-amber-400">Quick Quote</span>
              </h2>
              <p className="text-xl text-gray-700 max-w-2xl mx-auto">
                Fill out this quick form and we'll get back to you within 1 minute with pricing and availability.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={quickFormInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-gray-900/90 via-gray-800/95 to-gray-900/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-amber-400/20"
            >
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-4">Quote Request Sent Successfully!</h3>
                  <p className="text-gray-300 mb-6">
                    Thank you for your interest! We'll get back to you within 1 minute with personalized pricing and availability.
                  </p>
                  <div className="bg-gray-700 rounded-lg p-4 mb-6">
                    <p className="text-amber-400 font-semibold">Need immediate assistance?</p>
                    <p className="text-gray-300">Call us at (855) 551-1808</p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
                  >
                    Submit Another Quote
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleFormSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div>
                    <label className="block text-white font-semibold mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 focus:outline-none transition-all duration-300"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white font-semibold mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 focus:outline-none transition-all duration-300"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 focus:outline-none transition-all duration-300"
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white font-semibold mb-2">Event Date</label>
                    <input
                      type="date"
                      name="eventDate"
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 focus:outline-none transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white font-semibold mb-2">Event Type</label>
                    <select
                      name="eventType"
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 focus:outline-none transition-all duration-300"
                    >
                      <option value="">Select event type</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Prom">Prom/Homecoming</option>
                      <option value="Corporate">Corporate Event</option>
                      <option value="Airport">Airport Transfer</option>
                      <option value="Birthday">Birthday Party</option>
                      <option value="Bachelor">Bachelor/Bachelorette</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-white font-semibold mb-2">Number of Passengers</label>
                    <input
                      type="number"
                      name="passengers"
                      min="1"
                      max="60"
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 focus:outline-none transition-all duration-300"
                      placeholder="How many passengers?"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-white font-semibold mb-2">Additional Details</label>
                    <textarea
                      name="message"
                      rows={3}
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 focus:outline-none transition-all duration-300"
                      placeholder="Tell us about your event, pickup location, or any special requests..."
                    />
                  </div>
                  
                  <div className="md:col-span-2 text-center">
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-amber-400/30 transition-all duration-300 transform hover:scale-105"
                    >
                      Get My Quote Now
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section ref={featuresRef} className="py-20 bg-theme-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-theme-primary mb-6">
                Why Choose <span className="text-luxury-gold">Liberty Limo Rentals</span> for Premium Transportation Services?
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Experience America's most trusted luxury limousine and party bus rental service. Professional chauffeurs, premium fleet, wedding transportation, prom limos, corporate events, and airport transfers available nationwide with 24/7 booking.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="text-center group"
                >
                  <div className="bg-luxury-gold w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-luxury-gold/50 transition-all duration-300">
                    <feature.icon className="w-8 h-8 text-luxury-black" />
                  </div>
                  <h3 className="text-xl font-semibold text-theme-primary mb-3">{feature.title}</h3>
                  <p className="text-theme-primary opacity-80">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-theme-primary mb-6">
                  <span className="text-gray-900">Premium</span> <span className="text-amber-500">Transportation Services</span> We Offer
                </h2>
                <p className="text-xl text-gray-700 max-w-2xl mx-auto">
                  From luxury wedding limousines to party bus rentals, corporate transportation to airport transfers - we provide professional chauffeur services for every special occasion across the United States.
                </p>
                
                <div className="space-y-4 mb-8">
                  {services.map((service, index) => (
                    <motion.div
                      key={service}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle className="w-5 h-5 text-amber-500" />
                      <span className="text-gray-800">{service}</span>
                    </motion.div>
                  ))}
                </div>

                <Link
                  to="/services"
                  className="inline-flex items-center space-x-2 bg-amber-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-amber-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src="/Wedding-Limo.jpg"
                  alt="Luxury limousine service"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/50 to-transparent rounded-2xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Fleet Preview Section */}
        <section className="py-20 bg-theme-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-theme-primary mb-6">
                Luxury Limousine & <span className="text-luxury-gold">Party Bus Fleet</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Choose from our premium collection of luxury limousines, party buses, SUVs, and executive vehicles. Each vehicle features professional chauffeurs, luxury amenities, and is perfect for weddings, proms, corporate events, airport transfers, and special celebrations nationwide.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 mb-12">
              {vehicles.slice(0, 5).map((vehicle, index) => (
                <motion.div
                  key={vehicle.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="bg-theme-card rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-luxury-gold/20 transition-all duration-300 transform hover:-translate-y-2">
                    <div className="relative overflow-hidden">
                      <img
                        src={vehicleImages[vehicle.id as keyof typeof vehicleImages]}
                        alt={vehicle.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 will-change-transform"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/50 to-transparent" />
                      <div className="absolute top-4 right-4 bg-luxury-gold text-luxury-black px-3 py-1 rounded-full text-sm font-semibold">
                        {vehicle.type}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2">{vehicle.name}</h3>
                      <p className="text-gray-300 mb-4 text-sm">{vehicle.description}</p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2 text-gray-300 text-sm">
                          <Users className="w-4 h-4" />
                          <span>{vehicle.capacity} Passengers</span>
                        </div>
                      </div>

                      {/* Pricing Section */}
                      <div className="bg-gradient-to-r from-amber-400/10 to-yellow-500/10 rounded-lg p-3 mb-4 border border-amber-400/20">
                        <div className="text-center">
                          <div className="text-xs text-amber-400 font-medium mb-1">Starting From</div>
                          <div className="flex items-center justify-center space-x-1">
                            <DollarSign className="w-5 h-5 text-amber-400" />
                            <span className="text-2xl font-bold text-amber-400">{vehicle.hourlyRate}</span>
                            <span className="text-sm text-gray-300 self-end mb-1">/hour</span>
                          </div>
                          <div className="text-xs text-gray-400 mt-1">*Base rate, final pricing may vary</div>
                        </div>
                      </div>

                      <Link
                        to="/fleet"
                        className="w-full btn-theme-primary py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-sm will-change-transform"
                      >
                        <span>View Fleet</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Link
                to="/fleet"
                className="inline-flex items-center space-x-2 btn-theme-primary px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 will-change-transform"
              >
                <span>Discover Our Complete Fleet</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section ref={testimonialsRef} className="py-20 relative overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-16 relative z-10"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-theme-primary mb-6">
                What Our <span className="text-amber-400">Clients Say</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Don't just take our word for it - hear from our satisfied customers.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative z-10"
            >
              <TestimonialsCarousel />
            </motion.div>
          </div>
        </section>

        {/* Accreditation Banner */}
        <AccreditationBanner />

        {/* Trust Signals */}
        <TrustSignals />

        {/* FAQ Section */}
        <FAQSection />

        {/* Driver Hiring Section */}
        <section className="py-16 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                    NOW HIRING
                  </div>
                  <Car className="w-6 h-6 text-blue-300" />
                </div>
                
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  Join Our Team of <span className="text-blue-300">Professional Chauffeurs</span>
                </h2>
                
                <p className="text-lg text-blue-100 mb-6 leading-relaxed">
                  We're actively hiring experienced drivers to join America's premier luxury transportation team. 
                  Drive luxury vehicles, serve VIP clients, and build a rewarding career with competitive pay and flexible schedules.
                </p>

                {/* Benefits */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-white">$18-$25/hour + Tips & Bonuses</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-white">Flexible Full-Time & Part-Time Positions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-white">Drive Premium Luxury Vehicles</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-white">Full Training & Career Growth</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/driver-hiring"
                    className="bg-white text-blue-900 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <Users className="w-5 h-5" />
                    <span>Apply Now</span>
                  </Link>
                  <a
                    href="tel:8555511808"
                    className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call HR</span>
                  </a>
                </div>
              </motion.div>

              {/* Right Column - Image */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src="/b4c2db87f6e424885aad8cae71c89dfc.jpg"
                  alt="Professional chauffeur with luxury vehicle"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent rounded-2xl" />
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;