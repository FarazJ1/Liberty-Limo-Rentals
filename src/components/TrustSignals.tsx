import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, Clock, Star, CheckCircle } from 'lucide-react';

const TrustSignals: React.FC = () => {
  const trustIndicators = [
    {
      icon: Shield,
      title: 'Fully Licensed & Insured',
      description: '$2M Commercial Liability Coverage',
      color: 'text-green-400'
    },
    {
      icon: Award,
      title: 'DOT Certified',
      description: 'Department of Transportation Approved',
      color: 'text-blue-400'
    },
    {
      icon: Users,
      title: '10,000+ Happy Clients',
      description: 'Trusted by thousands nationwide',
      color: 'text-purple-400'
    },
    {
      icon: Clock,
      title: '24/7 Customer Support',
      description: 'Always here when you need us',
      color: 'text-amber-400'
    },
    {
      icon: Star,
      title: '4.9/5 Average Rating',
      description: 'Consistently excellent service',
      color: 'text-yellow-400'
    },
    {
      icon: CheckCircle,
      title: '10+ Years Experience',
      description: 'Established and reliable since 2015',
      color: 'text-emerald-400'
    }
  ];

  const certifications = [
    'Better Business Bureau A+ Rating',
    'National Limousine Association Member',
    'Professional Chauffeur Certification',
    'Background Checked Drivers',
    'Regular Vehicle Safety Inspections',
    'Comprehensive Insurance Coverage'
  ];

  return (
    <section className="py-16 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Indicators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {trustIndicators.map((indicator, index) => (
            <motion.div
              key={indicator.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-gray-700 group-hover:scale-110 transition-transform duration-300`}>
                <indicator.icon className={`w-8 h-8 ${indicator.color}`} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{indicator.title}</h3>
              <p className="text-gray-400 text-sm">{indicator.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Certifications List */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-700 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Our <span className="text-amber-400">Certifications</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div key={cert} className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">{cert}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="bg-gradient-to-r from-green-400/20 to-emerald-500/20 rounded-2xl p-8 border border-green-400/30">
            <Shield className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">100% Luxury Transportation Satisfaction Guarantee</h3>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              We're so confident in our luxury limousine and party bus rental service quality that we offer a complete satisfaction guarantee. 
              If you're not completely happy with your transportation experience, we'll make it right or provide a full refund.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustSignals;