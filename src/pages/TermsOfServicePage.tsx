import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, AlertTriangle, CreditCard, Shield, Clock, Users, Mail, Phone } from 'lucide-react';

const TermsOfServicePage: React.FC = () => {
  const sections = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      icon: FileText,
      content: [
        {
          text: 'By accessing and using Liberty Limo Rentals services, you accept and agree to be bound by the terms and provision of this agreement. These Terms of Service govern your use of our website and transportation services.'
        },
        {
          text: 'If you do not agree to abide by the above, please do not use our services. We reserve the right to modify these terms at any time, and such modifications will be effective immediately upon posting.'
        }
      ]
    },
    {
      id: 'services',
      title: 'Description of Services',
      icon: Users,
      content: [
        {
          text: 'Liberty Limo Rentals provides luxury ground transportation services including:'
        },
        {
          list: [
            'Limousine and luxury vehicle rentals',
            'Party bus transportation',
            'Corporate transportation services',
            'Airport transfer services',
            'Wedding and special event transportation',
            'Prom and homecoming transportation'
          ]
        },
        {
          text: 'All services are provided by licensed, insured, and professional chauffeurs. Vehicle availability is subject to demand and advance booking requirements.'
        }
      ]
    },
    {
      id: 'booking-payment',
      title: 'Booking and Payment Terms',
      icon: CreditCard,
      content: [
        {
          subtitle: 'Reservations',
          text: 'All reservations must be confirmed with a deposit. Booking confirmation will be sent via email within 24 hours of reservation.'
        },
        {
          subtitle: 'Payment Schedule',
          list: [
            'Deposit: 50% due at time of booking',
            'Balance: Due 48 hours before service date',
            'Corporate accounts: Net 30 terms available with approved credit'
          ]
        },
        {
          subtitle: 'Accepted Payment Methods',
          list: [
            'Cash payments',
            'Bank transfers for corporate accounts',
            'Certified checks (with advance approval)',
            'Money orders'
          ]
        },
        {
          subtitle: 'Additional Charges',
          text: 'Additional charges may apply for:'
        },
        {
          list: [
            'Overtime beyond contracted hours',
            'Cleaning fees for excessive mess',
            'Damage to vehicle interior',
            'Tolls and parking fees',
            'Fuel surcharges for long-distance trips'
          ]
        }
      ]
    },
    {
      id: 'cancellation',
      title: 'Cancellation and Refund Policy',
      icon: Clock,
      content: [
        {
          subtitle: 'Cancellation by Customer',
          list: [
            '72+ hours before service: Full refund minus 10% processing fee',
            '48-72 hours before service: 50% refund',
            '24-48 hours before service: 25% refund',
            'Less than 24 hours: No refund'
          ]
        },
        {
          subtitle: 'Cancellation by Company',
          text: 'In the rare event we must cancel your reservation due to mechanical issues or unforeseen circumstances, you will receive a full refund or alternative vehicle at no additional cost.'
        },
        {
          subtitle: 'Weather Conditions',
          text: 'Services may be cancelled due to severe weather conditions for safety reasons. In such cases, we will work with you to reschedule or provide a full refund.'
        },
        {
          subtitle: 'No-Show Policy',
          text: 'If you fail to appear at the designated pickup location within 15 minutes of scheduled time, the reservation may be considered a no-show and no refund will be provided.'
        }
      ]
    },
    {
      id: 'customer-responsibilities',
      title: 'Customer Responsibilities',
      icon: Users,
      content: [
        {
          subtitle: 'Passenger Conduct',
          text: 'Customers are responsible for the conduct of all passengers. The following are prohibited:'
        },
        {
          list: [
            'Smoking in vehicles',
            'Illegal drug use',
            'Excessive alcohol consumption',
            'Damage to vehicle property',
            'Inappropriate behavior toward chauffeur',
            'Exceeding vehicle capacity limits'
          ]
        },
        {
          subtitle: 'Age Requirements',
          list: [
            'Primary renter must be 21 years or older',
            'Valid government-issued ID required',
            'Parental consent required for prom/youth events',
            'Adult supervision required for passengers under 18'
          ]
        },
        {
          subtitle: 'Accurate Information',
          text: 'Customers must provide accurate pickup/drop-off locations, contact information, and passenger counts. Changes to reservations must be made at least 24 hours in advance when possible.'
        }
      ]
    },
    {
      id: 'liability',
      title: 'Liability and Insurance',
      icon: Shield,
      content: [
        {
          subtitle: 'Our Insurance Coverage',
          list: [
            '$2 million commercial liability insurance',
            'Comprehensive vehicle coverage',
            'Professional chauffeur licensing',
            'DOT and PUC compliance'
          ]
        },
        {
          subtitle: 'Limitation of Liability',
          text: 'Liberty Limo Rentals liability is limited to the cost of transportation services provided. We are not liable for:'
        },
        {
          list: [
            'Delays due to traffic, weather, or road conditions',
            'Personal property left in vehicles',
            'Indirect or consequential damages',
            'Acts of third parties',
            'Force majeure events'
          ]
        },
        {
          subtitle: 'Customer Liability',
          text: 'Customers are liable for any damage to vehicles caused by passengers, including but not limited to:'
        },
        {
          list: [
            'Interior damage or staining',
            'Broken equipment or fixtures',
            'Excessive cleaning requirements',
            'Missing or damaged amenities'
          ]
        }
      ]
    },
    {
      id: 'safety-compliance',
      title: 'Safety and Compliance',
      icon: Shield,
      content: [
        {
          subtitle: 'Safety Standards',
          text: 'All vehicles undergo regular safety inspections and maintenance. Our chauffeurs are:'
        },
        {
          list: [
            'Professionally licensed and trained',
            'Background checked and drug tested',
            'Experienced in defensive driving',
            'Knowledgeable about local traffic laws'
          ]
        },
        {
          subtitle: 'Regulatory Compliance',
          text: 'We maintain all required licenses and permits including:'
        },
        {
          list: [
            'Department of Transportation certification',
            'Public Utilities Commission permits',
            'Commercial driver licenses',
            'Vehicle registration and inspection certificates'
          ]
        },
        {
          subtitle: 'Emergency Procedures',
          text: 'In case of emergency, passengers should follow chauffeur instructions. All vehicles are equipped with emergency communication devices and first aid supplies.'
        }
      ]
    },
    {
      id: 'privacy',
      title: 'Privacy and Data Protection',
      icon: Shield,
      content: [
        {
          text: 'Your privacy is important to us. Please review our Privacy Policy for detailed information about how we collect, use, and protect your personal information.'
        },
        {
          text: 'By using our services, you consent to the collection and use of information as outlined in our Privacy Policy.'
        }
      ]
    },
    {
      id: 'dispute-resolution',
      title: 'Dispute Resolution',
      icon: AlertTriangle,
      content: [
        {
          subtitle: 'Customer Service',
          text: 'We strive to resolve all issues promptly and fairly. Please contact our customer service team first for any concerns or complaints.'
        },
        {
          subtitle: 'Mediation',
          text: 'If a dispute cannot be resolved through customer service, both parties agree to attempt resolution through mediation before pursuing legal action.'
        },
        {
          subtitle: 'Governing Law',
          text: 'These terms are governed by the laws of the state in which services are provided. Any legal proceedings will be conducted in the appropriate state courts.'
        }
      ]
    },
    {
      id: 'modifications',
      title: 'Modifications to Terms',
      icon: FileText,
      content: [
        {
          text: 'Liberty Limo Rentals reserves the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting on our website.'
        },
        {
          text: 'Continued use of our services after any modifications constitutes acceptance of the updated terms. We recommend reviewing these terms periodically.'
        },
        {
          text: 'For significant changes, we will provide notice via email to registered customers when possible.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-32">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center space-x-3 mb-6"
          >
            <FileText className="w-12 h-12 text-amber-400" />
            <h1 className="text-4xl lg:text-5xl font-bold text-white">
              Terms of Service
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Please read these terms carefully before using Liberty Limo Rentals services. These terms govern your use of our transportation services.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-gray-400"
          >
            <p>Last Updated: January 15, 2025</p>
          </motion.div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-8 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Quick Navigation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-center space-x-2 text-amber-400 hover:text-amber-300 transition-colors text-sm"
                >
                  <section.icon className="w-4 h-4" />
                  <span>{section.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="bg-gray-800 rounded-2xl p-8 shadow-xl">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-amber-400 p-3 rounded-full">
                    <section.icon className="w-6 h-6 text-gray-900" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">{section.title}</h2>
                </div>
                
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      {item.subtitle && (
                        <h3 className="text-lg font-semibold text-white mb-2 mt-6">
                          {item.subtitle}
                        </h3>
                      )}
                      {item.text && <p>{item.text}</p>}
                      {item.list && (
                        <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                          {item.list.map((listItem, listIndex) => (
                            <li key={listIndex}>{listItem}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-16 bg-amber-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <AlertTriangle className="w-12 h-12 text-gray-900 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Important Notice
            </h2>
            <p className="text-xl text-gray-800 mb-6 max-w-3xl mx-auto">
              By booking our services, you acknowledge that you have read, understood, and agree to these Terms of Service. Please contact us if you have any questions before making a reservation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Questions About These Terms?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              If you have any questions about these Terms of Service, please don't hesitate to contact us.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="bg-gray-700 rounded-xl p-6">
                <Mail className="w-8 h-8 text-amber-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Email Us</h3>
                <a 
                  href="mailto:info@libertylimorentals.com"
                  className="text-amber-400 hover:text-amber-300 transition-colors"
                >
                  info@libertylimorentals.com
                </a>
              </div>
              
              <div className="bg-gray-700 rounded-xl p-6">
                <Phone className="w-8 h-8 text-amber-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Call Us</h3>
                <a 
                  href="tel:8555511808"
                  className="text-amber-400 hover:text-amber-300 transition-colors"
                >
                  (855) 551-1808
                </a>
              </div>
            </div>
            
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfServicePage;