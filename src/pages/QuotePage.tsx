import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, Calendar, Clock, Users, MapPin, Mail, Phone, User } from 'lucide-react';
import { vehicles } from '../data/vehicles';
import { QuoteForm } from '../types';

const QuotePage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<QuoteForm>({
    name: '',
    phone: '',
    email: '',
    pickupLocation: '',
    dropoffLocation: '',
    eventType: '',
    date: '',
    time: '',
    vehicleId: '',
    passengers: 1,
    additionalNotes: ''
  });
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  const totalSteps = 4;

  const eventTypes = [
    'Wedding', 'Prom/Homecoming', 'Corporate Event', 'Airport Transfer', 
    'Bachelor/Bachelorette Party', 'Birthday Party', 'Anniversary', 
    'Wine Tour', 'Concert/Show', 'Other'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('email', formData.email);
      submitData.append('phone', formData.phone);
      submitData.append('pickupLocation', formData.pickupLocation);
      submitData.append('dropoffLocation', formData.dropoffLocation);
      submitData.append('eventType', formData.eventType);
      submitData.append('eventDate', formData.date);
      submitData.append('eventTime', formData.time);
      submitData.append('passengerCount', formData.passengers.toString());
      submitData.append('vehiclePreference', formData.vehicleId);
      submitData.append('additionalNotes', formData.additionalNotes);
      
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
          phone: '',
          email: '',
          pickupLocation: '',
          dropoffLocation: '',
          eventType: '',
          date: '',
          time: '',
          vehicleId: '',
          passengers: 1,
          additionalNotes: ''
        });
        setCurrentStep(1);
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
    <div className="min-h-screen bg-gray-900 pt-32">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 px-4"
          >
            Get Your Free <span className="text-amber-400">Luxury Transportation Quote</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto px-4"
          >
            Get instant pricing for luxury limousine rentals, party bus services, wedding transportation, prom packages, corporate events, and airport transfers. Professional chauffeurs and premium vehicles available nationwide.
          </motion.p>
        </div>
      </section>

      {/* Quote Form */}
      <section ref={ref} className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Progress Bar */}
            <div className="bg-gray-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Step {currentStep} of {totalSteps}</h2>
                <span className="text-amber-400 font-semibold">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
              </div>
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-amber-400 to-yellow-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                />
              </div>
            </div>

            <form 
              onSubmit={onSubmit} 
              className="p-8"
            >
              
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <User className="w-6 h-6 mr-3 text-amber-400" />
                    Personal Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Phone Number *</label>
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
                    <label className="block text-gray-300 font-semibold mb-2">Email Address *</label>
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
                </motion.div>
              )}

              {/* Step 2: Event Details */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <Calendar className="w-6 h-6 mr-3 text-amber-400" />
                    Event Details
                  </h3>
                  
                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Event Type *</label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                    >
                      <option value="">Select event type</option>
                      {eventTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Event Date *</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Event Time *</label>
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Number of Passengers *</label>
                    <input
                      type="number"
                      name="passengers"
                      value={formData.passengers}
                      onChange={handleInputChange}
                      min="1"
                      max="60"
                      required
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                      placeholder="Enter number of passengers"
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 3: Locations */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <MapPin className="w-6 h-6 mr-3 text-amber-400" />
                    Pickup & Destination
                  </h3>
                  
                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Pickup Location *</label>
                    <input
                      type="text"
                      name="pickupLocation"
                      value={formData.pickupLocation}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                      placeholder="Enter pickup address"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Drop-off Location</label>
                    <input
                      type="text"
                      name="dropoffLocation"
                      value={formData.dropoffLocation}
                      onChange={handleInputChange}
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                      placeholder="Enter destination (optional for round trips)"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Vehicle Preference</label>
                    <select
                      name="vehicleId"
                      value={formData.vehicleId}
                      onChange={handleInputChange}
                      className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                    >
                      <option value="">Let us recommend based on your needs</option>
                      <option value="lincoln-stretch-limousine">Lincoln Stretch Limousine - 8-10 passengers</option>
                      <option value="hummer-limousine">Hummer Limousine - 20 passengers</option>
                      <option value="suv-escalade-limousine">SUV Escalade Limousine - 16 passengers</option>
                      <option value="party-bus-14-16">Party Bus 14-16 Passengers</option>
                      <option value="party-bus-18-20">Party Bus 18-20 Passengers</option>
                      <option value="party-bus-24-26">Party Bus 24-26 Passengers</option>
                      <option value="party-bus-28-30">Party Bus 28-30 Passengers</option>
                      <option value="party-bus-40">Party Bus 40 Passengers</option>
                      <option value="mercedes-party-van">Mercedes Party Van - 10-14 passengers</option>
                      <option value="mercedes-corporate-van">Mercedes Corporate Van - 10-14 passengers</option>
                      <option value="luxury-sedan">Luxury Sedan - 1-4 passengers</option>
                      <option value="luxury-suv">Luxury SUV - 1-7 passengers</option>
                      <option value="coach-bus-57">Coach Bus - 57 passengers</option>
                    </select>
                    <input type="hidden" name="vehiclePreference" value={
                      formData.vehicleId === 'lincoln-stretch-limousine' ? 'Lincoln Stretch Limousine - 8-10 passengers' :
                      formData.vehicleId === 'hummer-limousine' ? 'Hummer Limousine - 20 passengers' :
                      formData.vehicleId === 'suv-escalade-limousine' ? 'SUV Escalade Limousine - 16 passengers' :
                      formData.vehicleId === 'party-bus-14-16' ? 'Party Bus 14-16 Passengers' :
                      formData.vehicleId === 'party-bus-18-20' ? 'Party Bus 18-20 Passengers' :
                      formData.vehicleId === 'party-bus-24-26' ? 'Party Bus 24-26 Passengers' :
                      formData.vehicleId === 'party-bus-28-30' ? 'Party Bus 28-30 Passengers' :
                      formData.vehicleId === 'party-bus-40' ? 'Party Bus 40 Passengers' :
                      formData.vehicleId === 'mercedes-party-van' ? 'Mercedes Party Van - 10-14 passengers' :
                      formData.vehicleId === 'mercedes-corporate-van' ? 'Mercedes Corporate Van - 10-14 passengers' :
                      formData.vehicleId === 'luxury-sedan' ? 'Luxury Sedan - 1-4 passengers' :
                      formData.vehicleId === 'luxury-suv' ? 'Luxury SUV - 1-7 passengers' :
                      formData.vehicleId === 'coach-bus-57' ? 'Coach Bus - 57 passengers' :
                      'Let us recommend'
                    } />
                  </div>
                </motion.div>
              )}

              {/* Step 4: Additional Details */}
              {currentStep === 4 && (
                <>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <Check className="w-16 h-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-4">Quote Request Sent Successfully!</h3>
                      <p className="text-gray-300 mb-6">
                        Thank you for your quote request. We'll get back to you within 24 hours with a detailed quote and availability.
                      </p>
                      <div className="bg-gray-700 rounded-lg p-4">
                        <p className="text-amber-400 font-semibold">Need immediate assistance?</p>
                        <p className="text-gray-300">Call us at (855) 551-1808</p>
                      </div>
                    </motion.div>
                  )}
                  
                  {!isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="space-y-6"
                    >
                      <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                        <Check className="w-6 h-6 mr-3 text-amber-400" />
                        Final Details
                      </h3>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Additional Notes or Special Requests</label>
                        <textarea
                          name="additionalNotes"
                          value={formData.additionalNotes}
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="Tell us about any special requirements, decorations, or other details..."
                        />
                      </div>

                      <div className="bg-gray-700 rounded-lg p-6">
                        <h4 className="text-xl font-bold text-white mb-4">Quote Summary</h4>
                        <div className="space-y-3 text-gray-300">
                          <div className="flex justify-between">
                            <span>Event Type:</span>
                            <span className="text-amber-400">{formData.eventType || 'Not specified'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Date & Time:</span>
                            <span className="text-amber-400">{formData.date} at {formData.time}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Passengers:</span>
                            <span className="text-amber-400">{formData.passengers}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Pickup:</span>
                            <span className="text-amber-400 text-right max-w-xs truncate">{formData.pickupLocation}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </>
              )}

              {/* Navigation Buttons */}
              {!isSubmitted && (
                <div className="flex justify-between pt-8 border-t border-gray-700">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                      currentStep === 1
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        : 'bg-gray-700 text-white hover:bg-gray-600'
                    }`}
                  >
                    Previous
                  </button>

                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                        isSubmitting 
                          ? 'bg-gray-600 text-gray-300 cursor-not-allowed' 
                          : 'bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 hover:shadow-lg'
                      }`}
                    >
                      {isSubmitting ? 'Sending...' : 'Submit Quote Request'}
                    </button>
                  )}
                </div>
              )}
            </form>
          </motion.div>

        </div>

        {/* Contact Alternative */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Prefer to Speak Directly?</h3>
              <p className="text-gray-300 mb-6">
                Our luxury transportation experts are available 24/7 to help you plan the perfect experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:8555511808"
                  className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call (855) 551-1808</span>
                </a>
                <a
                  href="mailto:libertylimorental@gmail.com"
                  className="border-2 border-amber-400 text-amber-400 px-6 py-3 rounded-full font-semibold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Mail className="w-5 h-5" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default QuotePage;