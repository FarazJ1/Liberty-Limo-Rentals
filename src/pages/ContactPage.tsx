import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('email', formData.email);
      submitData.append('phone', formData.phone);
      submitData.append('subject', formData.subject);
      submitData.append('message', formData.message);
      
      const response = await fetch('https://formspree.io/f/mgvzgyrn', {
        method: 'POST',
        body: submitData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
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

  const contactInfo = [
    {
      icon: Phone,
      title: '24/7 Booking Hotline',
      content: '(855) 551-1808',
      subtitle: 'Available 24/7',
      link: 'tel:8555511808'
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'libertylimorental@gmail.com',
      subtitle: 'Quick Response Guaranteed',
      link: 'mailto:libertylimorental@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Professional Service',
      content: 'Licensed & Insured',
      subtitle: 'DOT Certified',
      link: null
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: '24/7 Service Available',
      subtitle: 'Office: Mon-Fri 9AM-6PM',
      link: null
    }
  ];

  const subjects = [
    'General Inquiry',
    'Wedding Transportation',
    'Prom/Homecoming',
    'Corporate Events',
    'Airport Transfer',
    'Birthday Party',
    'Bachelor/Bachelorette Party',
    'Quote Request',
    'Other'
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-32">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 px-4"
          >
            Contact <span className="text-amber-400">Professional Luxury Transportation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto px-4"
          >
            Ready to book luxury limousine or party bus rental services? Have questions about wedding transportation, prom packages, corporate services, or airport transfers? Our professional team is available 24/7 to help with quotes and reservations.
          </motion.p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="bg-gradient-to-r from-amber-400 to-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                {item.link ? (
                  <a
                    href={item.link}
                    className="text-amber-400 hover:text-amber-300 transition-colors block mb-1"
                  >
                    {item.content}
                  </a>
                ) : (
                  <div className="text-amber-400 mb-1">{item.content}</div>
                )}
                <div className="text-gray-400 text-sm">{item.subtitle}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section ref={ref} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl">
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <MessageSquare className="w-8 h-8 mr-3 text-amber-400" />
                  Send us a Message
                </h2>
                
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-12"
                  >
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-4">Message Sent Successfully!</h3>
                    <p className="text-gray-300 mb-6">
                      Thank you for contacting us. We'll get back to you within 24 hours.
                    </p>
                    <div className="bg-gray-700 rounded-lg p-4">
                      <p className="text-amber-400 font-semibold">Need immediate assistance?</p>
                      <p className="text-gray-300">Call us at (855) 551-1808</p>
                    </div>
                  </motion.div>
                ) : (
                  <form 
                    onSubmit={onSubmit} 
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="Your full name"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="(404) 555-0123"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                      >
                        <option value="">Select a subject</option>
                        {subjects.map(subject => (
                          <option key={subject} value={subject}>{subject}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                        placeholder="Tell us about your event, questions, or how we can help..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 ${
                        isSubmitting 
                          ? 'bg-gray-600 text-gray-300 cursor-not-allowed' 
                          : 'bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 hover:shadow-xl'
                      }`}
                    >
                      <Send className="w-5 h-5" />
                      <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Map & Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="h-64 bg-gradient-to-r from-amber-400/20 to-yellow-500/20 flex items-center justify-center">
                  <div className="text-center">
                    <Phone className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Contact Us</h3>
                    <p className="text-gray-300">Available Nationwide</p>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold text-white mb-2">Contact Methods:</h4>
                  <div className="space-y-2 text-sm text-gray-300">
                    <div>• Phone: (770) 270-3358</div>
                    <div>• WhatsApp: (786) 822-5815</div>
                    <div>• Email: libertylimorental@gmail.com</div>
                    <div>• Available 24/7 for bookings</div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-2xl font-bold text-white mb-6">Need Immediate Assistance?</h3>
                <div className="space-y-4">
                  <a
                    href="tel:8555511808"
                    className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now - (855) 551-1808</span>
                  </a>
                  
                  <a
                    href="/quote"
                    className="w-full border-2 border-amber-400 text-amber-400 py-3 rounded-full font-semibold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300 text-center block"
                  >
                    Get Instant Quote
                  </a>
                  
                  <a
                    href="https://wa.me/17868225815?text=Hi%2C%20I%27m%20interested%20in%20your%20luxury%20transportation%20services.%20Can%20you%20help%20me%20with%20a%20quote%3F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green-600 text-white py-3 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 text-center block flex items-center justify-center space-x-2"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Frequently Asked <span className="text-amber-400">Questions</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-3">How far in advance should I book?</h3>
              <p className="text-gray-300">We recommend booking at least 2-4 weeks in advance, especially for peak seasons like prom and wedding season.</p>
            </div>
            <div className="bg-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-3">What's included in the rental?</h3>
              <p className="text-gray-300">All rentals include professional chauffeur, fuel, standard amenities, and complimentary champagne for special occasions.</p>
            </div>
            <div className="bg-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-3">Do you provide decorations?</h3>
              <p className="text-gray-300">We can arrange special decorations for weddings and special events. Contact us to discuss your specific needs.</p>
            </div>
            <div className="bg-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-3">What's your cancellation policy?</h3>
              <p className="text-gray-300">Cancellations made 72+ hours in advance receive a full refund. See our terms for complete policy details.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;