import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Car, 
  Users, 
  Clock, 
  DollarSign, 
  CheckCircle, 
  Star, 
  Shield, 
  Award,
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
  FileText,
  Heart
} from 'lucide-react';

const CareersPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    drivingExperience: '',
    commercialLicense: '',
    availability: '',
    previousExperience: '',
    references: '',
    additionalInfo: ''
  });
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const form = e.target as HTMLFormElement;
      const submitData = new FormData(form);
      submitData.append('application_type', 'Driver Application');
      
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
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          address: '',
          city: '',
          state: '',
          zipCode: '',
          drivingExperience: '',
          commercialLicense: '',
          availability: '',
          previousExperience: '',
          references: '',
          additionalInfo: ''
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: DollarSign,
      title: 'Competitive Pay',
      description: '$18-$25/hour plus tips and bonuses for exceptional service'
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Choose your hours - full-time, part-time, or weekend-only positions'
    },
    {
      icon: Car,
      title: 'Drive Luxury Vehicles',
      description: 'Operate premium limousines, party buses, and luxury SUVs'
    },
    {
      icon: Users,
      title: 'Professional Environment',
      description: 'Join a team of professional chauffeurs serving VIP clients'
    },
    {
      icon: Shield,
      title: 'Full Training Provided',
      description: 'Comprehensive training program and ongoing professional development'
    },
    {
      icon: Award,
      title: 'Career Growth',
      description: 'Opportunities for advancement to lead chauffeur and management roles'
    }
  ];

  const requirements = [
    'Valid driver\'s license with clean driving record (3+ years)',
    'Commercial Driver\'s License (CDL) preferred but not required',
    'Professional appearance and excellent customer service skills',
    'Ability to work flexible hours including evenings and weekends',
    'Background check and drug screening required',
    'Minimum 2 years professional driving experience',
    'Excellent knowledge of local area and navigation',
    'Professional communication skills and reliability'
  ];

  const positions = [
    {
      title: 'Professional Chauffeur',
      type: 'Full-Time / Part-Time',
      pay: '$18-$22/hour + Tips',
      description: 'Drive luxury limousines and SUVs for weddings, corporate events, and special occasions.',
      requirements: ['Clean driving record', 'Professional appearance', 'Customer service experience']
    },
    {
      title: 'Party Bus Driver',
      type: 'Part-Time / Weekends',
      pay: '$20-$25/hour + Tips',
      description: 'Operate party buses for proms, bachelor parties, and group celebrations.',
      requirements: ['CDL preferred', 'Experience with large vehicles', 'Patience with groups']
    },
    {
      title: 'Corporate Driver',
      type: 'Full-Time',
      pay: '$22-$25/hour + Benefits',
      description: 'Provide executive transportation for business clients and airport transfers.',
      requirements: ['Professional demeanor', 'Punctuality', 'Discretion and confidentiality']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-32">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 px-4"
          >
            Join Our Team of <span className="text-amber-400">Professional Chauffeurs</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8 px-4"
          >
            Drive luxury vehicles, serve VIP clients, and build a rewarding career with America's premier luxury transportation company. We're actively hiring professional chauffeurs nationwide.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#application"
              className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Apply Now
            </a>
            <a
              href="tel:8555511808"
              className="border-2 border-amber-400 text-amber-400 px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300"
            >
              Call HR: (855) 551-1808
            </a>
          </motion.div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Work With <span className="text-amber-400">Liberty Limo</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Join a growing company that values professionalism, provides excellent benefits, and offers real career advancement opportunities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-700 rounded-2xl p-8 text-center hover:bg-gray-600 transition-colors duration-300"
              >
                <div className="bg-amber-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
                <p className="text-gray-300">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Current <span className="text-amber-400">Openings</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're actively hiring professional drivers for multiple positions across our service areas.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {positions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-800 rounded-2xl p-8 border border-amber-400/20 hover:border-amber-400/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">{position.title}</h3>
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    HIRING
                  </span>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-2 text-gray-300">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>{position.type}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-300">
                    <DollarSign className="w-4 h-4 text-amber-400" />
                    <span className="font-semibold text-amber-400">
                      {position.pay}
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-6">{position.description}</p>
                
                <div className="space-y-2">
                  <h4 className="text-white font-semibold">Requirements:</h4>
                  <ul className="space-y-1">
                    {position.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-center space-x-2 text-gray-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              General <span className="text-amber-400">Requirements</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We maintain high standards to ensure the safety and satisfaction of our clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {requirements.map((requirement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 bg-gray-700 rounded-xl p-6"
              >
                <CheckCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <span className="text-gray-300">{requirement}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application" className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Apply <span className="text-amber-400">Today</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ready to start your career with Liberty Limo? Fill out our application form and we'll get back to you within 24 hours.
            </p>
          </motion.div>

          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="bg-green-500/10 border border-green-500/30 rounded-2xl p-12 text-center"
            >
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Application Submitted Successfully!</h3>
              <p className="text-gray-300 mb-6">
                Thank you for your interest in joining Liberty Limo. Our HR team will review your application and contact you within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:8555511808"
                  className="bg-amber-400 text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-amber-500 transition-colors duration-300"
                >
                  Call HR: (855) 551-1808
                </a>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="border border-amber-400 text-amber-400 px-6 py-3 rounded-full font-semibold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300"
                >
                  Submit Another Application
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              onSubmit={handleFormSubmit}
              className="bg-gray-800 rounded-2xl p-8 border border-amber-400/20"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="firstName" className="block text-white font-semibold mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-white font-semibold mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="email" className="block text-white font-semibold mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-white font-semibold mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="address" className="block text-white font-semibold mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Street Address *
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <label htmlFor="city" className="block text-white font-semibold mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="state" className="block text-white font-semibold mb-2">
                    State *
                  </label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="zipCode" className="block text-white font-semibold mb-2">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="drivingExperience" className="block text-white font-semibold mb-2">
                    <Car className="w-4 h-4 inline mr-2" />
                    Years of Driving Experience *
                  </label>
                  <select
                    id="drivingExperience"
                    name="drivingExperience"
                    value={formData.drivingExperience}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  >
                    <option value="">Select experience</option>
                    <option value="2-5">2-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10-15">10-15 years</option>
                    <option value="15+">15+ years</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="commercialLicense" className="block text-white font-semibold mb-2">
                    <FileText className="w-4 h-4 inline mr-2" />
                    Commercial Driver's License (CDL) *
                  </label>
                  <select
                    id="commercialLicense"
                    name="commercialLicense"
                    value={formData.commercialLicense}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  >
                    <option value="">Select option</option>
                    <option value="yes">Yes, I have a CDL</option>
                    <option value="no">No, but willing to obtain</option>
                    <option value="in-progress">Currently obtaining CDL</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="availability" className="block text-white font-semibold mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Availability *
                </label>
                <select
                  id="availability"
                  name="availability"
                  value={formData.availability}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                >
                  <option value="">Select availability</option>
                  <option value="full-time">Full-time (40+ hours/week)</option>
                  <option value="part-time">Part-time (20-39 hours/week)</option>
                  <option value="weekends">Weekends only</option>
                  <option value="evenings">Evenings and weekends</option>
                  <option value="flexible">Flexible schedule</option>
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="previousExperience" className="block text-white font-semibold mb-2">
                  Previous Transportation/Customer Service Experience
                </label>
                <textarea
                  id="previousExperience"
                  name="previousExperience"
                  value={formData.previousExperience}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  placeholder="Please describe any relevant experience in transportation, customer service, or hospitality..."
                />
              </div>

              <div className="mb-6">
                <label htmlFor="references" className="block text-white font-semibold mb-2">
                  Professional References
                </label>
                <textarea
                  id="references"
                  name="references"
                  value={formData.references}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  placeholder="Please provide 2-3 professional references with contact information..."
                />
              </div>

              <div className="mb-8">
                <label htmlFor="additionalInfo" className="block text-white font-semibold mb-2">
                  Additional Information
                </label>
                <textarea
                  id="additionalInfo"
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  placeholder="Tell us why you'd be a great addition to our team..."
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-12 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
                </button>
                <p className="text-gray-400 mt-4 text-sm">
                  By submitting this application, you agree to our terms and conditions and consent to background checks as required by law.
                </p>
              </div>
            </motion.form>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Questions About <span className="text-amber-400">Joining Our Team</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our HR team is here to help. Contact us directly to learn more about career opportunities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-700 rounded-2xl p-8 text-center"
            >
              <div className="bg-amber-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Call HR Department</h3>
              <p className="text-gray-300 mb-4">Speak directly with our hiring team</p>
              <a
                href="tel:8555511808"
                className="text-amber-400 font-semibold hover:text-amber-300 transition-colors duration-300"
              >
                (855) 551-1808
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-700 rounded-2xl p-8 text-center"
            >
              <div className="bg-amber-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Email Us</h3>
              <p className="text-gray-300 mb-4">Send us your questions or resume</p>
              <a
                href="mailto:careers@libertylimo.com"
                className="text-amber-400 font-semibold hover:text-amber-300 transition-colors duration-300"
              >
                careers@libertylimo.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gray-700 rounded-2xl p-8 text-center"
            >
              <div className="bg-amber-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Join Our Family</h3>
              <p className="text-gray-300 mb-4">Become part of America's premier luxury transportation team</p>
              <span className="text-amber-400 font-semibold">We're Hiring Now!</span>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;