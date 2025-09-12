import React from 'react';
import { motion } from 'framer-motion';
import { Star, Check, Shield } from 'lucide-react';

const AccreditationBanner: React.FC = () => {
  const certifications = [
    {
      name: 'National Limousine Association',
      subtitle: 'Certified member of the National Limousine Association',
      certNumber: 'NLA-2024-ATL-001',
      logo: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop'
    },
    {
      name: 'Department of Transportation',
      subtitle: 'DOT Certified Commercial Transportation',
      certNumber: 'DOT-US-2024-5567',
      logo: '/headquarts-of-u-s-department-of-transportation-washington-dc-photo.jpeg'
    },
    {
      name: 'Public Utilities Commission',
      subtitle: 'Licensed Transportation Provider',
      certNumber: '',
      logo: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop'
    },
    {
      name: 'Commercial Insurance Certified',
      subtitle: '$2M Liability Insurance Coverage',
      certNumber: '',
      logo: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop'
    }
  ];

  const trustedPartners = [
    {
      name: 'Four Seasons Hotels',
      logo: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop'
    },
    {
      name: 'Ritz-Carlton',
      logo: 'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop'
    },
    {
      name: 'Mercedes-Benz Stadium',
      logo: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop'
    },
    {
      name: 'Fortune 500 Executives',
      logo: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop'
    }
  ];

  const industryPlatforms = [
    {
      name: 'WeddingWire',
      subtitle: "Couples' Choice",
      rating: 5,
      color: 'text-purple-600'
    },
    {
      name: 'The Knot',
      subtitle: 'Best of Weddings',
      rating: 5,
      color: 'text-pink-600'
    },
    {
      name: 'Yelp',
      subtitle: 'Top Rated',
      rating: 5,
      color: 'text-red-600'
    },
    {
      name: 'Google',
      subtitle: '5.0 Rating',
      rating: 5,
      color: 'text-blue-600'
    },
    {
      name: 'Bark',
      subtitle: 'Top Pro',
      rating: 5,
      color: 'text-green-600'
    },
    {
      name: 'Thumbtack',
      subtitle: 'Top Pro',
      rating: 5,
      color: 'text-blue-500'
    }
  ];

  const achievements = [
    { icon: Star, text: '4.9/5 Average Rating' },
    { icon: Check, text: '500+ Five-Star Reviews' },
    { icon: Check, text: 'Featured in 50+ Venues' }
  ];

  return (
    <section className="py-8 sm:py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Licensed & Certified Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500" />
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
              Licensed & <span className="text-amber-500">Certified</span>
            </h2>
          </div>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8">
            Fully licensed, insured, and certified by leading transportation authorities
          </p>

          {/* Certifications Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-3 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
              >
                <div className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  <img
                    src={cert.logo}
                    alt={cert.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-gray-900 mb-1 sm:mb-2">
                  {cert.name}
                </h3>
                <p className="text-xs text-gray-600 mb-2 leading-tight">
                  {cert.subtitle}
                </p>
                {cert.certNumber && (
                  <div className="text-xs font-mono text-amber-600 bg-amber-50 px-1 py-0.5 rounded text-center">
                    {cert.certNumber}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trusted Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Trusted <span className="text-amber-500">Partners</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8">
            Trusted by luxury hotels, major venues, and Fortune 500 companies for their executive transportation needs
          </p>

          {/* Partners Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12 max-w-2xl mx-auto">
            {trustedPartners.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-3 sm:p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="w-full h-8 sm:h-10 mb-2 sm:mb-3 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-gray-900 text-center">
                  {partner.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Industry Leaders Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Trusted by <span className="text-amber-500">Industry Leaders</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8">
            Featured on leading platforms and trusted by top venues nationwide
          </p>

          {/* Platform Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {industryPlatforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-3 sm:p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className={`text-lg sm:text-xl font-bold mb-2 ${platform.color}`}>
                  {platform.name}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                  {platform.subtitle}
                </div>
                <div className="flex justify-center space-x-1">
                  {[...Array(platform.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 fill-current" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievement Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-6 lg:space-x-12 text-sm sm:text-base lg:text-lg font-semibold text-gray-700"
          >
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-2">
                <achievement.icon className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
                <span>{achievement.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AccreditationBanner;