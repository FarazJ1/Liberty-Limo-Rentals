import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, CheckCircle, Star, Phone, Calendar, Users, Clock, Shield, Award } from 'lucide-react';

const WeddingLandingPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Google Ads Conversion Tracking
    if (typeof gtag !== 'undefined') {
      gtag('event', 'conversion', {
        'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
        'value': 500,
        'currency': 'USD'
      });
    }
    
    try {
      const form = e.target as HTMLFormElement;
      const submitData = new FormData(form);
      submitData.append('landing_page', 'Wedding Transportation');
      
      const response = await fetch('https://formspree.io/f/mgvzgyrn', {
        method: 'POST',
        body: submitData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    'Professional chauffeurs in formal attire',
    'Red carpet service for grand entrance',
    'Complimentary champagne for celebration',
    'Decorated vehicle in your wedding colors',
    'Flexible scheduling for photos',
    'Coordination with wedding planner',
    'Backup vehicle guarantee',
    '$2M insurance coverage'
  ];

  const testimonials = [
    {
      name: "Sarah & Michael Rodriguez",
      text: "Liberty Limo made our wedding day absolutely perfect! The attention to detail was incredible and our photographer got amazing shots.",
      rating: 5,
      image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg"
    },
    {
      name: "Jennifer & David Chen", 
      text: "Professional service from start to finish. The limousine was pristine and our families felt like royalty. Worth every penny!",
      rating: 5,
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-40"
          style={{
            backgroundImage: 'url(/Wedding-Limo.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Headline & Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-8 h-8 text-amber-400" />
                <span className="bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-sm font-bold">
                  #1 WEDDING TRANSPORTATION
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Make Your Wedding Day 
                <span className="text-amber-400 block">Unforgettable</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Arrive in luxury and style with America's premier wedding transportation service. 
                Professional chauffeurs, pristine vehicles, and unforgettable memories guaranteed.
              </p>

              {/* Key Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  <span className="text-white font-semibold">Red Carpet Service</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  <span className="text-white font-semibold">Complimentary Champagne</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  <span className="text-white font-semibold">Professional Chauffeurs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  <span className="text-white font-semibold">$2M Insurance</span>
                </div>
              </div>

              {/* Urgency & Social Proof */}
              <div className="bg-gradient-to-r from-amber-400/20 to-yellow-500/20 rounded-lg p-4 mb-8 border border-amber-400/30">
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-amber-400 font-bold">LIMITED AVAILABILITY</span>
                </div>
                <p className="text-white text-sm">
                  Wedding season books fast! Only 3 premium vehicles available for your date. 
                  <span className="text-amber-400 font-semibold"> Book now to secure your luxury transportation.</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:8555511808"
                  className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-8 py-4 rounded-full text-lg font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  onClick={() => {
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'phone_call', {
                        'event_category': 'engagement',
                        'event_label': 'wedding_landing_page'
                      });
                    }
                  }}
                >
                  <Phone className="w-5 h-5" />
                  <span>Call (855) 551-1808</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column - Quote Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-amber-400/20">
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-4">Quote Request Sent!</h3>
                    <p className="text-gray-300 mb-6">
                      We'll call you within 15 minutes with your personalized wedding transportation quote.
                    </p>
                    <div className="bg-amber-400/20 rounded-lg p-4 border border-amber-400/30">
                      <p className="text-amber-400 font-semibold">Immediate assistance needed?</p>
                      <p className="text-white">Call (855) 551-1808 now</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">Get Your FREE Quote</h3>
                      <p className="text-gray-300">Instant pricing for your wedding day</p>
                    </div>

                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="text"
                            name="bride_name"
                            required
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                            placeholder="Bride's Name *"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            name="groom_name"
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                            placeholder="Groom's Name"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="tel"
                            name="phone"
                            required
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                            placeholder="Phone Number *"
                          />
                        </div>
                        <div>
                          <input
                            type="email"
                            name="email"
                            required
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                            placeholder="Email Address *"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="date"
                            name="wedding_date"
                            required
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          />
                        </div>
                        <div>
                          <select
                            name="guest_count"
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          >
                            <option value="">Guest Count</option>
                            <option value="2-6">2-6 Guests</option>
                            <option value="8-10">8-10 Guests</option>
                            <option value="12-16">12-16 Guests</option>
                            <option value="18-20">18-20 Guests</option>
                            <option value="20+">20+ Guests</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <input
                          type="text"
                          name="venue_location"
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="Wedding Venue Location"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 py-4 rounded-full text-lg font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? 'Sending...' : 'Get My FREE Wedding Quote'}
                      </button>

                      <p className="text-xs text-gray-400 text-center">
                        By submitting, you agree to receive calls/texts about our wedding services. 
                        Message rates may apply. Reply STOP to opt out.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-2">2,500+</div>
              <div className="text-gray-300">Weddings Served</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-2">4.9/5</div>
              <div className="text-gray-300">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-2">10+</div>
              <div className="text-gray-300">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400 mb-2">$2M</div>
              <div className="text-gray-300">Insurance Coverage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section ref={ref} className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Why Couples Choose <span className="text-amber-400">Liberty Limo</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Your wedding day deserves nothing less than perfection. Here's what makes us different.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="flex items-center space-x-4 bg-gray-800 p-6 rounded-xl"
              >
                <CheckCircle className="w-6 h-6 text-amber-400 flex-shrink-0" />
                <span className="text-white text-lg">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Real <span className="text-amber-400">Wedding Stories</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-700 rounded-2xl p-8"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 text-lg italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">Verified Wedding Client</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-400 to-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Don't Let Your Dream Wedding Transportation Get Booked
            </h2>
            <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
              Wedding season fills up fast. Secure your luxury transportation today with America's #1 wedding limo service.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:8555511808"
                className="bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                onClick={() => {
                  if (typeof gtag !== 'undefined') {
                    gtag('event', 'phone_call', {
                      'event_category': 'engagement',
                      'event_label': 'wedding_final_cta'
                    });
                  }
                }}
              >
                <Phone className="w-5 h-5" />
                <span>Call (855) 551-1808 Now</span>
              </a>
            </div>
            
            <p className="text-gray-800 mt-4 text-sm">
              ⏰ Call now - Our wedding specialists are standing by
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default WeddingLandingPage;