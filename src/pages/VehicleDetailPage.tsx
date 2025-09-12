import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Users, Check, ArrowRight, Phone, Star, DollarSign } from 'lucide-react';
import { vehicles } from '../data/vehicles';

const VehicleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const vehicle = vehicles.find(v => v.id === id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-gray-900 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Vehicle Not Found</h1>
          <Link to="/fleet" className="text-amber-400 hover:underline">
            Return to Fleet
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % vehicle.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + vehicle.gallery.length) % vehicle.gallery.length);
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-32">
      {/* Breadcrumb */}
      <div className="bg-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-gray-400">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/fleet" className="hover:text-amber-400 transition-colors">Fleet</Link>
            <span>/</span>
            <span className="text-amber-400">{vehicle.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-3 sm:space-y-4"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={vehicle.gallery[currentImageIndex]}
                alt={vehicle.name}
                className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                loading="lazy"
              />
              
              {vehicle.gallery.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {vehicle.gallery.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {vehicle.gallery.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentImageIndex
                        ? 'border-amber-400'
                        : 'border-gray-600 hover:border-gray-500'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${vehicle.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Vehicle Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 sm:space-y-6"
          >
            <div>
              <div className="bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold inline-block mb-4">
                {vehicle.type}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-4">
                {vehicle.name}
              </h1>
              <p className="text-base sm:text-xl text-gray-300 leading-relaxed">
                {vehicle.description}
              </p>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-800 p-4 rounded-xl">
                <div className="flex items-center space-x-2 text-amber-400 mb-2">
                  <Users className="w-5 h-5" />
                  <span className="font-semibold">Capacity</span>
                </div>
                <span className="text-xl sm:text-2xl font-bold text-white">{vehicle.capacity} Passengers</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <div className="flex items-center space-x-2 text-amber-400 mb-2">
                  <DollarSign className="w-5 h-5" />
                  <span className="font-semibold">Starting Rate</span>
                </div>
                <span className="text-xl sm:text-2xl font-bold text-white">${vehicle.hourlyRate}/hour</span>
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vehicle.features.map((feature) => (
                  <div key={feature} className="flex items-center space-x-2">
                    <Check className="w-5 h-5 text-amber-400" />
                    <span className="text-gray-300 text-sm sm:text-base">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Luxury Amenities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vehicle.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-amber-400" />
                    <span className="text-gray-300 text-sm">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3 sm:space-y-4 pt-6">
              <a
                href="tel:8555511808"
                className="w-full border-2 border-amber-400 text-amber-400 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call for Availability</span>
              </a>
              
              <Link
                to="/quote"
                className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Get Quote for This Vehicle</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 sm:mt-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-800 rounded-2xl p-8"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">Why Choose This Vehicle?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-amber-400 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-gray-900" />
                </div>
                <h4 className="text-lg sm:text-xl font-semibold text-white mb-2">Premium Luxury Vehicle</h4>
                <p className="text-gray-400 text-sm sm:text-base">Meticulously maintained luxury vehicle detailed before every rental with professional chauffeur service</p>
              </div>
              <div className="text-center">
                <div className="bg-amber-400 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-gray-900" />
                </div>
                <h4 className="text-lg sm:text-xl font-semibold text-white mb-2">Perfect Group Size</h4>
                <p className="text-gray-400 text-sm sm:text-base">Comfortably accommodates {vehicle.capacity} passengers for weddings, proms, parties, and special events</p>
              </div>
              <div className="text-center">
                <div className="bg-amber-400 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6 text-gray-900" />
                </div>
                <h4 className="text-lg sm:text-xl font-semibold text-white mb-2">All-Inclusive Service</h4>
                <p className="text-gray-400 text-sm sm:text-base">Includes professional licensed chauffeur, fuel, premium amenities, and luxury transportation experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailPage;