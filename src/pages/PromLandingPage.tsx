import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Sparkles, CheckCircle, Star, Phone, Users, Shield, Clock, Award } from 'lucide-react';

const PromLandingPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Google Ads Conversion Tracking
    if (typeof gtag !== 'undefined') {
      gtag('event', 'conversion', {
        'send_to': 'AW-CONVERSION_ID/PROM_CONVERSION_LABEL',
        'value': 300,
        'currency': 'USD'
      });
    }
    
    try {
      const form = e.target as HTMLFormElement;
      const submitData = new FormData(form);
      submitData.append('landing_page', 'Prom Transportation');
      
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
    'Safe & reliable transportation',
    'Professional chauffeurs',
    'Party atmosphere with music & lights',
    'Group discounts available',
    'Parent peace of mind with tracking',
    'Photo opportunities',
    'No designated driver needed',
    'Fully licensed & insured'
  ];

  const testimonials = [
    {
      name: "Madison & Taylor",
      text: "OMG! Our prom night was literally like a movie! The party bus was gorgeous with mood lighting and we felt like celebrities. Best night EVER! 💕",
      rating: 5,
      image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg"
    },
    {
      name: "Jake & The Squad",
      text: "The party bus was epic! LED lights, sound system, and even a fog machine. Driver was cool and professional. Still talking about it months later!",
      rating: 5,
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-40"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/60 via-black/40 to-black/70" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Headline & Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-8 h-8 text-purple-400" />
                <span className="bg-purple-400 text-white px-3 py-1 rounded-full text-sm font-bold">
                  #1 PROM TRANSPORTATION
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Make Prom Night 
                <span className="text-purple-400 block">Legendary</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Arrive like royalty with our luxury party buses and limousines. 
                Safe, fun, and unforgettable - the perfect way to celebrate your special night!
              </p>

              {/* Key Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-purple-400" />
                  <span className="text-white font-semibold">Party Bus Fun</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-purple-400" />
                  <span className="text-white font-semibold">Safe & Reliable</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-purple-400" />
                  <span className="text-white font-semibold">Group Discounts</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-purple-400" />
                  <span className="text-white font-semibold">Parent Tracking</span>
                </div>
              </div>

              {/* Urgency & Social Proof */}
              <div className="bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-lg p-4 mb-8 border border-purple-400/30">
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  <span className="text-purple-400 font-bold">PROM SEASON ALERT</span>
                </div>
                <p className="text-white text-sm">
                  Prom dates book 3 months in advance! Only 2 party buses left for your prom date. 
                  <span className="text-purple-400 font-semibold"> Reserve now before it's too late!</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:8555511808"
                  className="bg-gradient-to-r from-purple-400 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  onClick={() => {
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'phone_call', {
                        'event_category': 'engagement',
                        'event_label': 'prom_landing_page'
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
              <div className="bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-purple-400/20">
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-4">Quote Request Sent!</h3>
                    <p className="text-gray-300 mb-6">
                      We'll text you within 10 minutes with your prom transportation quote and availability!
                    </p>
                    <div className="bg-purple-400/20 rounded-lg p-4 border border-purple-400/30">
                      <p className="text-purple-400 font-semibold">Need to talk now?</p>
                      <p className="text-white">Call (855) 551-1808</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">Get Your FREE Prom Quote</h3>
                      <p className="text-gray-300">Instant pricing for your group</p>
                    </div>

                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="text"
                            name="student_name"
                            required
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                            placeholder="Your Name *"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            name="school_name"
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                            placeholder="School Name"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="tel"
                            name="phone"
                            required
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                            placeholder="Your Phone *"
                          />
                        </div>
                        <div>
                          <input
                            type="tel"
                            name="parent_phone"
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                            placeholder="Parent Phone"
                          />
                        </div>
                      </div>

                      <div>
                        <input
                          type="email"
                          name="email"
                          required
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                          placeholder="Email Address *"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="date"
                            name="prom_date"
                            required
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                          />
                        </div>
                        <div>
                          <select
                            name="group_size"
                            required
                            className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                          >
                            <option value="">Group Size *</option>
                            <option value="2-6">2-6 People</option>
                            <option value="8-10">8-10 People</option>
                            <option value="12-16">12-16 People</option>
                            <option value="18-20">18-20 People</option>
                            <option value="20+">20+ People</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <input
                          type="text"
                          name="pickup_location"
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300"
                          placeholder="Pickup Location (City/Area)"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-purple-400 to-pink-500 text-white py-4 rounded-full text-lg font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? 'Sending...' : 'Get My FREE Prom Quote'}
                      </button>

                      <p className="text-xs text-gray-400 text-center">
                        By submitting, you agree to receive texts about prom transportation. 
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
              <div className="text-3xl font-bold text-purple-400 mb-2">1,800+</div>
              <div className="text-gray-300">Prom Nights</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400 mb-2">100%</div>
              <div className="text-gray-300">Safety Record</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400 mb-2">4.9/5</div>
              <div className="text-gray-300">Student Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400 mb-2">24/7</div>
              <div className="text-gray-300">Parent Support</div>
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
              Why Students & Parents Choose <span className="text-purple-400">Liberty Limo</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Safe, fun, and unforgettable - everything you want for prom night.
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
                <CheckCircle className="w-6 h-6 text-purple-400 flex-shrink-0" />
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
              Real <span className="text-purple-400">Prom Stories</span>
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
                    <Star key={i} className="w-5 h-5 text-purple-400 fill-current" />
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
                    <div className="text-gray-400 text-sm">Verified Prom Client</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-400 to-pink-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Don't Miss Out on the Perfect Prom Night
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Prom transportation books 3 months early. Reserve your party bus today and make prom night legendary!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:8555511808"
                className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                onClick={() => {
                  if (typeof gtag !== 'undefined') {
                    gtag('event', 'phone_call', {
                      'event_category': 'engagement',
                      'event_label': 'prom_final_cta'
                    });
                  }
                }}
              >
                <Phone className="w-5 h-5" />
                <span>Call (855) 551-1808 Now</span>
              </a>
            </div>
            
            <p className="text-white/90 mt-4 text-sm">
              ⏰ Call now - Prom specialists available 24/7
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PromLandingPage;