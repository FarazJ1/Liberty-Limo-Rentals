import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const FAQSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Booking');
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'How far in advance should I book my limousine?',
      answer: 'We recommend booking at least 2-4 weeks in advance, especially during peak seasons like prom and wedding season (April-June). For major holidays and special events, booking 6-8 weeks ahead ensures the best vehicle selection.',
      category: 'Booking'
    },
    {
      id: '2',
      question: 'What is included in the rental price?',
      answer: 'All rentals include a professional chauffeur, fuel, standard amenities (sound system, climate control, lighting), complimentary champagne for special occasions, and basic decorations upon request. Additional services like red carpet, special decorations, or extended hours may incur extra charges.',
      category: 'Pricing'
    },
    {
      id: '3',
      question: 'Do you provide decorations for weddings?',
      answer: 'Yes! We offer complimentary basic decorations including ribbons and bows in your wedding colors. For premium decorations like floral arrangements, custom signage, or themed decorations, additional charges may apply. Please discuss your vision with our team.',
      category: 'Weddings'
    },
    {
      id: '4',
      question: 'What is your cancellation policy?',
      answer: 'Cancellations made 72+ hours in advance receive a full refund minus a 10% processing fee. 48-72 hours: 50% refund. 24-48 hours: 25% refund. Less than 24 hours: No refund. Weather-related cancellations are handled case-by-case with full refunds or rescheduling options.',
      category: 'Policies'
    },
    {
      id: '5',
      question: 'Are your vehicles and drivers licensed and insured?',
      answer: 'Absolutely! We carry $2 million commercial liability insurance and are fully DOT certified. All chauffeurs are professionally licensed, background-checked, drug-tested, and undergo regular training. Our vehicles undergo rigorous safety inspections and maintenance.',
      category: 'Safety'
    },
    {
      id: '6',
      question: 'Can we bring our own alcohol?',
      answer: 'Passengers 21+ may bring their own alcohol in most vehicles. We provide ice, glasses, and mixers. However, we have a zero-tolerance policy for excessive drinking or inappropriate behavior. Some vehicles may have restrictions, so please confirm when booking.',
      category: 'Policies'
    },
    {
      id: '7',
      question: 'What happens if our event runs longer than expected?',
      answer: 'We understand events can run over schedule. Overtime is charged in 30-minute increments at the hourly rate. We recommend booking extra time for important events. Our chauffeurs will communicate with you about timing and any additional charges.',
      category: 'Booking'
    },
    {
      id: '8',
      question: 'Do you offer airport pickup and drop-off services?',
      answer: 'Yes! We provide professional airport transfer services with flight monitoring, meet-and-greet service, and luggage assistance. We track your flight status and adjust pickup times for delays. Available 24/7 for all major airports.',
      category: 'Services'
    },
    {
      id: '9',
      question: 'What is the minimum rental time?',
      answer: 'Most vehicles have a 3-hour minimum rental for events and celebrations. Airport transfers and point-to-point service may have different minimums. Corporate accounts and regular customers may have flexible arrangements.',
      category: 'Booking'
    },
    {
      id: '10',
      question: 'How do I get a quote for my event?',
      answer: 'You can get an instant quote through our website, call us at (855) 551-1808, or WhatsApp us at (786) 822-5815. We need your event date, time, pickup/drop-off locations, passenger count, and vehicle preference to provide accurate pricing.',
      category: 'Pricing'
    },
    {
      id: '11',
      question: 'What safety measures do you have in place?',
      answer: 'All vehicles are equipped with GPS tracking, emergency communication devices, and first aid supplies. Chauffeurs undergo defensive driving training and regular safety updates. We maintain comprehensive insurance and follow all DOT safety regulations.',
      category: 'Safety'
    },
    {
      id: '12',
      question: 'Can you accommodate special dietary restrictions or requests?',
      answer: 'While we don\'t provide catering, we can accommodate special requests like non-alcoholic beverages, specific music playlists, route preferences, and accessibility needs. Please inform us of any special requirements when booking.',
      category: 'Services'
    }
  ];

  const categories = ['All', 'Booking', 'Pricing', 'Weddings', 'Policies', 'Safety', 'Services'];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section className="py-20 bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <HelpCircle className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-bold text-white">
              Luxury Transportation <span className="text-amber-400">FAQ</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300">
            Find answers to common questions about limousine rentals, party bus services, wedding transportation, prom packages, pricing, booking, and our professional chauffeur services.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-full pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-amber-400 text-gray-900'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No FAQs Found</h3>
              <p className="text-gray-500">Try adjusting your search terms or category filter.</p>
            </div>
          ) : (
            filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-700 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-600 transition-colors duration-300"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-1">
                      <span className="bg-amber-400 text-gray-900 px-2 py-1 rounded-full text-xs font-semibold">
                        {faq.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                  </div>
                  <div className="ml-4">
                    {openFAQ === faq.id ? (
                      <ChevronUp className="w-5 h-5 text-amber-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </button>
                
                <AnimatePresence>
                  {openFAQ === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 border-t border-gray-600">
                        <p className="text-gray-300 leading-relaxed pt-4">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12 bg-gray-700 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Still Have Questions?</h3>
          <p className="text-gray-300 mb-6">
            Our customer service team is available 24/7 to help with any questions about our luxury transportation services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:8555511808"
              className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Call (855) 551-1808
            </a>
            <a
              href="/contact"
              className="border-2 border-amber-400 text-amber-400 px-6 py-3 rounded-full font-semibold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;