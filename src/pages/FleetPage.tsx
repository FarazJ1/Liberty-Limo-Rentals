import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Users, Star, ArrowRight, CheckCircle, DollarSign } from 'lucide-react';
import { vehicles } from '../data/vehicles';

const FleetPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const vehicleTypes = ['All', 'Party Bus', 'Stretch Limousine', 'SUV Limousine', 'Coach Bus'];
  
  const filteredVehicles = filter === 'All' 
    ? vehicles 
    : vehicles.filter(vehicle => {
        // Handle special cases for vehicle type matching
        if (filter === 'SUV Limousine' && (vehicle.type === 'SUV Limousine' || vehicle.type === 'SUV' || vehicle.type === 'Sedan')) {
          return true;
        }
        return vehicle.type === filter;
      });

  // Debug logging
  React.useEffect(() => {
    console.log('Filter:', filter);
    console.log('Total vehicles:', vehicles.length);
    console.log('Filtered vehicles:', filteredVehicles.length);
    console.log('Vehicle types:', vehicles.map(v => ({ name: v.name, type: v.type })));
    console.log('Unique types:', [...new Set(vehicles.map(v => v.type))]);
  }, [filter, filteredVehicles]);

  const onBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const form = e.target as HTMLFormElement;
      const submitData = new FormData(form);
      
      const response = await fetch('https://formspree.io/f/mgvzgyrn', {
        method: 'POST',
        body: submitData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          setSelectedVehicle(null);
          setIsSubmitted(false);
        }, 3000);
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
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 px-4"
          >
            Premium <span className="text-amber-400">Limousine & Party Bus Rental Fleet</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto px-4"
          >
            Discover our premium collection of luxury limousines, party buses, SUVs, and executive vehicles available for rent nationwide. Professional chauffeur service included with every rental for weddings, proms, corporate events, airport transfers, bachelor parties, and special occasions. All vehicles are meticulously maintained and fully licensed for your safety and comfort.
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {vehicleTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  filter === type
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicles Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle, index) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent" />
                    <div className="absolute top-4 right-4 bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                      {vehicle.type}
                    </div>
                    <div className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-bold border border-amber-400/50">
                      <div className="text-center">
                        <div className="text-xs text-gray-300 leading-tight">From</div>
                        <div className="text-amber-400 font-bold">${vehicle.hourlyRate}/hr</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-3">{vehicle.name}</h3>
                    <p className="text-gray-400 mb-4">{vehicle.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {vehicle.features.slice(0, 3).map((feature) => (
                        <span
                          key={feature}
                          className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={`/fleet/${vehicle.id}`}
                      className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 group"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    
                    <button
                      onClick={() => setSelectedVehicle(vehicle.id)}
                      className="w-full mt-2 border-2 border-amber-400 text-amber-400 py-3 rounded-full font-semibold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <span>Book Now</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center p-4">
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-gray-800 rounded-2xl p-6 w-full max-w-md relative shadow-2xl"
              >
                {!isSubmitted ? (
                  <>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-white">
                        Book {vehicles.find(v => v.id === selectedVehicle)?.name}
                      </h3>
                      <button
                        onClick={() => setSelectedVehicle(null)}
                        className="text-gray-400 hover:text-white text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-700 transition-colors"
                      >
                        ✕
                      </button>
                    </div>

                    <form 
                      action="https://formspree.io/f/mgvzgyrn"
                      method="POST"
                      onSubmit={onBookingSubmit} 
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Your Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="Enter your name"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="your@email.com"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Vehicle Selected</label>
                        <input
                          type="text"
                          name="vehicle"
                          value={vehicles.find(v => v.id === selectedVehicle)?.name || 'Unknown Vehicle'}
                          readOnly
                          className="w-full bg-gray-600/80 border border-gray-500 rounded-lg px-4 py-3 text-white"
                        />
                        <input
                          type="hidden"
                          name="vehicleType"
                          value={vehicles.find(v => v.id === selectedVehicle)?.type || ''}
                        />
                        <input
                          type="hidden"
                          name="vehicleCapacity"
                          value={vehicles.find(v => v.id === selectedVehicle)?.capacity || ''}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Event Date</label>
                        <input
                          type="date"
                          name="eventDate"
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Event Time</label>
                        <input
                          type="time"
                          name="eventTime"
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Number of Passengers</label>
                        <input
                          type="number"
                          name="passengers"
                          min="1"
                          max="60"
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="How many passengers?"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Pickup Location</label>
                        <input
                          type="text"
                          name="pickupLocation"
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="Enter pickup address"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Event Type</label>
                        <select
                          name="eventType"
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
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
                        <label className="block text-gray-300 font-semibold mb-2">Additional Notes</label>
                        <textarea
                          name="additionalNotes"
                          rows={3}
                          className="w-full bg-gray-700/80 border border-gray-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:bg-gray-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 focus:outline-none transition-all duration-300"
                          placeholder="Tell us about your event..."
                        />
                      </div>
                      
                      <input type="hidden" name="_subject" value="Fleet Vehicle Booking Request" />
                      <input type="hidden" name="_next" value={window.location.href} />
                      
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                          isSubmitting 
                            ? 'bg-gray-600 text-gray-300 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 hover:shadow-lg'
                        }`}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Booking Request'}
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => setSelectedVehicle(null)}
                        className="w-full mt-2 border-2 border-gray-600 text-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-all duration-300"
                      >
                        Cancel
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-4">Booking Request Sent!</h3>
                    <p className="text-gray-300 mb-6">
                      We'll contact you within 24 hours to confirm availability and pricing.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setSelectedVehicle(null);
                      }}
                      className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      Close
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FleetPage;