import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Gift, 
  Clock, 
  Users, 
  Star, 
  Calendar, 
  Phone, 
  ArrowRight, 
  CheckCircle, 
  Percent,
  Heart,
  Sparkles,
  Crown,
  Tag,
  Timer
} from 'lucide-react';

const DealsPage: React.FC = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [selectedDeal, setSelectedDeal] = useState<string | null>(null);

  const deals = [
    {
      id: 'book-6-get-1-free',
      title: 'Book 6 Hours, Get 1 Hour FREE',
      subtitle: 'Perfect for Weddings & Events',
      discount: '15% Value',
      originalPrice: '$665',
      dealPrice: '$650',
      savings: '$115',
      icon: Clock,
      color: 'from-blue-500 to-blue-600',
      features: [
        '7 total hours of luxury service',
        'Professional chauffeur included',
        'Complimentary champagne service',
        'Red carpet treatment',
        'Valid for all vehicle types'
      ],
      terms: 'Valid for bookings of 6+ hours. Cannot be combined with other offers.',
      popular: true,
    },
    {
      id: 'early-bird-prom',
      title: 'Early Bird Prom Special',
      subtitle: 'Book 60 Days Early & Save',
      discount: '20% OFF',
      originalPrice: '$500',
      dealPrice: '$400',
      savings: '$100',
      icon: Sparkles,
      color: 'from-purple-500 to-pink-500',
      features: [
        '20% off all prom packages',
        'Free decorations in school colors',
        'Complimentary photo session',
        'Safe & reliable service',
        'Parent tracking available'
      ],
      terms: 'Must book 60+ days in advance. Valid for prom season 2025.',
      popular: false,
    },
    {
      id: 'wedding-package',
      title: 'Complete Wedding Package',
      subtitle: 'Ceremony + Reception Transport',
      discount: '25% OFF',
      originalPrice: '$900',
      dealPrice: '$675',
      savings: '$225',
      icon: Heart,
      color: 'from-rose-500 to-pink-500',
      features: [
        'Bridal party transportation',
        'Ceremony to reception transfer',
        'Decorated vehicle with flowers',
        'Champagne & red carpet service',
        'Professional wedding photos'
      ],
      terms: 'Includes both ceremony and reception transport. 2025 bookings only.',
      popular: true,
    },
    {
      id: 'corporate-monthly',
      title: 'Corporate Monthly Plan',
      subtitle: 'Executive Transportation',
      discount: '30% OFF',
      originalPrice: '$1,400',
      dealPrice: '$980',
      savings: '$420',
      icon: Crown,
      color: 'from-amber-500 to-yellow-500',
      features: [
        '10 hours monthly executive service',
        'Priority booking & scheduling',
        'Dedicated account manager',
        'Airport transfer included',
        'Monthly billing & reporting'
      ],
      terms: 'Minimum 6-month commitment. Executive vehicles only.',
      popular: false,
    },
    {
      id: 'group-discount',
      title: 'Large Group Discount',
      subtitle: '15+ Passengers Save Big',
      discount: '18% OFF',
      originalPrice: '$650',
      dealPrice: '$533',
      savings: '$117',
      icon: Users,
      color: 'from-green-500 to-emerald-500',
      features: [
        'Party buses & large vehicles',
        'Group coordination service',
        'Multiple pickup locations',
        'Professional group photos',
        'Flexible scheduling'
      ],
      terms: 'Valid for groups of 15+ passengers. Party buses and coach buses only.',
      popular: false,
    },
    {
      id: 'last-minute',
      title: 'Last Minute Special',
      subtitle: 'Book Within 48 Hours',
      discount: '12% OFF',
      originalPrice: '$475',
      dealPrice: '$418',
      savings: '$57',
      icon: Timer,
      color: 'from-red-500 to-orange-500',
      features: [
        'Quick booking confirmation',
        'Subject to vehicle availability',
        'Same premium service',
        'Professional chauffeur',
        'All standard amenities'
      ],
      terms: 'Must book within 48 hours of event. Subject to availability.',
      popular: false,
    }
  ];

  const handleBookDeal = (dealId: string) => {
    setSelectedDeal(dealId);
    // In a real app, this would redirect to booking with the deal pre-selected
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-32">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20 sm:opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/2533092/pexels-photo-2533092.jpeg)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-3 mb-4 sm:mb-6"
          >
            <Gift className="w-8 h-8 sm:w-12 sm:h-12 text-amber-400" />
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white text-center">
              Exclusive <span className="text-amber-400">Deals</span>
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-6 sm:mb-8 px-2"
          >
            Save big on luxury transportation with our limited-time offers and special packages designed for every occasion.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2"
          >
            <a
              href="tel:8555511808"
              className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Call to Book Deal</span>
            </a>
            <Link
              to="/quote"
              className="border-2 border-amber-400 text-amber-400 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Tag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Get Custom Quote</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Limited Time Banner */}
      <section className="py-4 sm:py-6 bg-gradient-to-r from-red-600 via-red-700 to-red-600 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
        </div>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white relative z-10"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-3 mb-2">
              <Timer className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
              <span className="font-bold text-base sm:text-xl tracking-wider text-center">🚨 EXCLUSIVE DEALS ALERT 🚨</span>
              <Timer className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse hidden sm:block" />
            </div>
            <p className="text-base sm:text-lg font-semibold px-2">Save Up to $420 on Luxury Transportation!</p>
            <p className="text-xs sm:text-sm mt-1 opacity-90 px-2">These deals won't last forever - Book now to secure your savings!</p>
          </motion.div>
        </div>
      </section>

      {/* Deals Grid */}
      <section ref={ref} className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 px-2">
              Current <span className="text-amber-400">Offers</span>
            </h2>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto px-2">
              Choose from our exclusive deals and save on luxury transportation for any occasion.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            {deals.map((deal, index) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative"
              >
                <div className={`bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  deal.popular ? 'ring-1 sm:ring-2 ring-amber-400' : ''
                }`}>
                  {/* Popular Badge */}
                  {deal.popular && (
                    <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-amber-400 text-gray-900 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold z-10">
                      POPULAR
                    </div>
                  )}

                  {/* Header */}
                  <div className={`bg-gradient-to-r ${deal.color} p-4 sm:p-6 text-white relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                    <div className="relative z-10">
                      <deal.icon className="w-8 h-8 sm:w-12 sm:h-12 mb-2 sm:mb-4" />
                      <h3 className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2 leading-tight">{deal.title}</h3>
                      <p className="text-white/90 text-sm sm:text-base">{deal.subtitle}</p>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="p-4 sm:p-6 border-b border-gray-700 relative">
                    {/* Savings Badge */}
                    <div className="absolute -top-2 sm:-top-3 left-1/2 transform -translate-x-1/2">
                      <div className="bg-green-500 text-white px-2 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-bold shadow-lg">
                        💰 SAVE {deal.savings}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3 sm:mb-4 pt-2">
                      <div className="text-center">
                        <div className="text-2xl sm:text-4xl font-bold text-amber-400 animate-pulse">{deal.discount}</div>
                        <div className="text-xs sm:text-sm text-gray-400">Discount</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg sm:text-xl text-gray-400 line-through relative">
                          {deal.originalPrice}
                          <div className="absolute inset-0 bg-red-500 h-0.5 top-1/2 transform -translate-y-1/2 rotate-12"></div>
                        </div>
                        <div className="text-2xl sm:text-3xl font-bold text-white">{deal.dealPrice}</div>
                        <div className="text-xs sm:text-xs text-green-400 font-semibold">Best Price!</div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-100 to-green-200 text-green-800 px-2 sm:px-4 py-2 sm:py-3 rounded-lg text-center font-bold border-2 border-green-300 shadow-inner">
                      🎉 You Save {deal.savings} with this deal! 🎉
                    </div>
                  </div>

                  {/* Features */}
                  <div className="p-4 sm:p-6">
                    <h4 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">What's Included:</h4>
                    <ul className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
                      {deal.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-gray-300">
                          <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 flex-shrink-0" />
                          <span className="text-xs sm:text-sm leading-tight">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Terms */}
                    <div className="bg-gray-700/50 rounded-lg p-2 sm:p-3 mb-3 sm:mb-4">
                      <p className="text-xs text-gray-400 leading-tight">{deal.terms}</p>
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={() => handleBookDeal(deal.id)}
                      className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 py-3 sm:py-4 rounded-full text-sm sm:text-base font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 mb-3 sm:mb-4"
                    >
                      <span>Book This Deal</span>
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>

                    {/* Urgency Message */}
                    <div className="text-center">
                      <div className="bg-red-100 text-red-800 px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs font-semibold animate-pulse">
                        🔥 Limited Time Offer - Book Now!
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Redeem */}
      <section className="py-12 sm:py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 px-2">
              How to <span className="text-amber-400">Redeem</span>
            </h2>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto px-2">
              Simple steps to claim your exclusive deal and save on luxury transportation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                step: '01',
                title: 'Choose Your Deal',
                description: 'Select the perfect offer from our current deals above.',
                icon: Tag
              },
              {
                step: '02',
                title: 'Call or Quote',
                description: 'Contact us by phone or request a quote mentioning the deal.',
                icon: Phone
              },
              {
                step: '03',
                title: 'Book & Save',
                description: 'Complete your booking and enjoy the discounted luxury service.',
                icon: CheckCircle
              }
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-amber-400 to-yellow-500 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 relative">
                  <step.icon className="w-6 h-6 sm:w-8 sm:h-8 text-gray-900" />
                  <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-gray-900 text-amber-400 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-lg sm:text-2xl font-bold text-white mb-2 sm:mb-4 px-2">{step.title}</h3>
                <p className="text-sm sm:text-base text-gray-400 leading-relaxed px-2">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-r from-amber-400 to-yellow-500">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-2">
              Don't Miss Out!
            </h2>
            <p className="text-base sm:text-xl text-gray-800 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              These exclusive deals won't last forever. Book now to secure your savings on luxury transportation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2">
              <a
                href="tel:8555511808"
                className="bg-gray-900 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Call (855) 551-1808</span>
              </a>
              <Link
                to="/quote"
                className="border-2 border-gray-900 text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Get Quote Now</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DealsPage;