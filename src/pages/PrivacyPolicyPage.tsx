import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Eye, Lock, FileText, Mail, Phone } from 'lucide-react';

const PrivacyPolicyPage: React.FC = () => {
  const sections = [
    {
      id: 'information-collection',
      title: 'Information We Collect',
      icon: Eye,
      content: [
        {
          subtitle: 'Personal Information',
          text: 'We collect personal information that you voluntarily provide when using our services, including:'
        },
        {
          list: [
            'Name, email address, and phone number',
            'Pickup and drop-off locations',
            'Event details and special requests',
            'Communication preferences'
          ]
        },
        {
          subtitle: 'Automatically Collected Information',
          text: 'We may automatically collect certain information when you visit our website:'
        },
        {
          list: [
            'IP address and browser information',
            'Device type and operating system',
            'Pages visited and time spent on our site',
            'Referring website information',
            'Cookies and similar tracking technologies'
          ]
        }
      ]
    },
    {
      id: 'information-use',
      title: 'How We Use Your Information',
      icon: FileText,
      content: [
        {
          text: 'We use the collected information for the following purposes:'
        },
        {
          list: [
            'Providing and managing transportation services',
            'Processing bookings and payments',
            'Communicating about your reservations',
            'Sending service updates and confirmations',
            'Improving our website and services',
            'Marketing communications (with your consent)',
            'Complying with legal obligations',
            'Preventing fraud and ensuring security'
          ]
        }
      ]
    },
    {
      id: 'information-sharing',
      title: 'Information Sharing and Disclosure',
      icon: Shield,
      content: [
        {
          text: 'We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:'
        },
        {
          subtitle: 'Service Providers',
          text: 'We may share information with trusted third-party service providers who assist us in:'
        },
        {
          list: [
            'Payment processing',
            'Email communications',
            'Website analytics',
            'Customer support services'
          ]
        },
        {
          subtitle: 'Legal Requirements',
          text: 'We may disclose information when required by law or to:'
        },
        {
          list: [
            'Comply with legal processes',
            'Protect our rights and property',
            'Ensure user safety',
            'Investigate potential violations'
          ]
        }
      ]
    },
    {
      id: 'data-security',
      title: 'Data Security',
      icon: Lock,
      content: [
        {
          text: 'We implement appropriate security measures to protect your personal information:'
        },
        {
          list: [
            'SSL encryption for data transmission',
            'Secure servers and databases',
            'Regular security audits and updates',
            'Limited access to personal information',
            'Employee training on data protection',
            'Incident response procedures'
          ]
        },
        {
          text: 'While we strive to protect your information, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security but continuously work to improve our protective measures.'
        }
      ]
    },
    {
      id: 'cookies',
      title: 'Cookies and Tracking Technologies',
      icon: Eye,
      content: [
        {
          text: 'We use cookies and similar technologies to enhance your experience:'
        },
        {
          subtitle: 'Essential Cookies',
          text: 'Required for basic website functionality and security.'
        },
        {
          subtitle: 'Analytics Cookies',
          text: 'Help us understand how visitors use our website to improve performance.'
        },
        {
          subtitle: 'Marketing Cookies',
          text: 'Used to deliver relevant advertisements and track campaign effectiveness.'
        },
        {
          text: 'You can control cookie preferences through your browser settings, though disabling certain cookies may affect website functionality.'
        }
      ]
    },
    {
      id: 'your-rights',
      title: 'Your Privacy Rights',
      icon: Shield,
      content: [
        {
          text: 'You have the following rights regarding your personal information:'
        },
        {
          list: [
            'Access: Request copies of your personal data',
            'Correction: Request correction of inaccurate information',
            'Deletion: Request deletion of your personal data',
            'Portability: Request transfer of your data',
            'Objection: Object to processing of your data',
            'Restriction: Request restriction of processing'
          ]
        },
        {
          text: 'To exercise these rights, please contact us using the information provided below. We will respond to your request within 30 days.'
        }
      ]
    },
    {
      id: 'data-retention',
      title: 'Data Retention',
      icon: FileText,
      content: [
        {
          text: 'We retain your personal information for as long as necessary to:'
        },
        {
          list: [
            'Provide our services to you',
            'Comply with legal obligations',
            'Resolve disputes and enforce agreements',
            'Maintain business records'
          ]
        },
        {
          text: 'Generally, we retain customer information for 7 years after the last service date, unless a longer retention period is required by law.'
        }
      ]
    },
    {
      id: 'children-privacy',
      title: 'Children\'s Privacy',
      icon: Shield,
      content: [
        {
          text: 'Our services are not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information promptly.'
        },
        {
          text: 'For prom and other youth events, we require parental consent and coordination for passengers under 18.'
        }
      ]
    },
    {
      id: 'policy-changes',
      title: 'Changes to This Privacy Policy',
      icon: FileText,
      content: [
        {
          text: 'We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will:'
        },
        {
          list: [
            'Post the updated policy on our website',
            'Update the "Last Updated" date',
            'Notify you of significant changes via email',
            'Provide notice on our website for material changes'
          ]
        },
        {
          text: 'Your continued use of our services after any changes constitutes acceptance of the updated Privacy Policy.'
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
            backgroundImage: 'url(https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center space-x-3 mb-6"
          >
            <Shield className="w-12 h-12 text-amber-400" />
            <h1 className="text-4xl lg:text-5xl font-bold text-white">
              Privacy Policy
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Your privacy is important to us. This policy explains how Liberty Limo Rentals collects, uses, and protects your personal information.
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

      {/* Privacy Policy Content */}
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
              Questions About Your Privacy?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              If you have any questions about this Privacy Policy or how we handle your personal information, please contact us.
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

export default PrivacyPolicyPage;