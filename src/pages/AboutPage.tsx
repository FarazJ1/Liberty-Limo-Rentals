import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Shield, Users, Clock, Star, Heart, CheckCircle } from 'lucide-react';

const AboutPage: React.FC = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [timelineRef, timelineInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [teamRef, teamInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [valuesRef, valuesInView] = useInView({ threshold: 0.3, triggerOnce: true });

  const milestones = [
    {
      year: '2015',
      title: 'Company Founded',
      description: 'Started with a vision to provide the nation\'s most luxurious transportation experience.',
      icon: Star
    },
    {
      year: '2017',
      title: 'Fleet Expansion',
      description: 'Added premium party buses and stretch limousines to serve growing demand.',
      icon: Users
    },
    {
      year: '2019',
      title: 'Award Recognition',
      description: 'Recognized as America\'s Premier Luxury Transportation Service.',
      icon: Award
    },
    {
      year: '2021',
      title: 'Service Excellence',
      description: 'Achieved 99% customer satisfaction rate and expanded nationwide service.',
      icon: Heart
    },
    {
      year: '2023',
      title: '10,000+ Events',
      description: 'Celebrated milestone of serving over 10,000 successful events and celebrations.',
      icon: CheckCircle
    }
  ];

  const teamMembers = [
    {
      name: 'Marcus Johnson',
      role: 'Founder & CEO',
      image: '/CEO.jpg',
      bio: '15+ years in luxury hospitality and transportation. Passionate about creating unforgettable experiences.'
    },
    {
      name: 'Sarah Williams',
      role: 'Operations Manager',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      bio: 'Expert in fleet management and customer service excellence. Ensures every detail is perfect.'
    },
    {
      name: 'David Chen',
      role: 'Head Chauffeur',
      image: '/Chauffer.jpg',
      bio: 'Professional driver with impeccable safety record. Trained our entire chauffeur team.'
    },
    {
      name: 'Jennifer Davis',
      role: 'Event Coordinator',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
      bio: 'Specializes in weddings and corporate events. Makes every celebration seamlessly elegant.'
    }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'All vehicles undergo rigorous maintenance and safety inspections. Our chauffeurs are professionally trained and licensed.'
    },
    {
      icon: Star,
      title: 'Luxury Experience',
      description: 'Premium amenities, pristine vehicles, and attention to every detail ensure an unmatched luxury experience.'
    },
    {
      icon: Clock,
      title: 'Reliability',
      description: '24/7 availability and on-time service guarantee. We understand the importance of punctuality for your special events.'
    },
    {
      icon: Heart,
      title: 'Customer Care',
      description: 'Personalized service tailored to your needs. Every client receives VIP treatment from booking to drop-off.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-32">
      {/* Hero Section */}
      <section ref={heroRef} className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 px-4"
          >
            About <span className="text-amber-400">America's Premier Luxury Transportation Service</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4"
          >
            For over a decade, Liberty Limo Rentals has been America's premier luxury limousine and party bus rental service. We specialize in professional transportation for weddings, proms, corporate events, airport transfers, and special occasions, serving thousands of satisfied clients nationwide with our fleet of premium vehicles and professional chauffeurs.
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Our <span className="text-amber-400">Story</span>
              </h2>
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  Founded in 2015 with a simple vision: to provide the most luxurious, reliable, and memorable transportation experience possible. What started as a small family business with two vehicles has grown into the nation's most trusted luxury transportation service.
                </p>
                <p>
                  Our founder, Marcus Johnson, saw a need for truly exceptional service in the luxury transportation industry. With a background in hospitality and a passion for excellence, he set out to create a company that would set new standards for quality and customer satisfaction.
                </p>
                <p>
                  Today, we're proud to operate a fleet of over 20 meticulously maintained luxury vehicles, employ a team of professional chauffeurs, and have served more than 10,000 successful events nationwide. Every milestone has been achieved through our unwavering commitment to excellence.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg"
                alt="Luxury limousine fleet"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 text-white">
                <div className="text-3xl font-bold text-amber-400">10+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section ref={timelineRef} className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Liberty's <span className="text-amber-400">Journey</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A timeline of growth, innovation, and commitment to excellence in luxury transportation.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-amber-400 hidden lg:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 50 }}
                  animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex-col lg:gap-8`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} text-center lg:px-8`}>
                    <div className="bg-gray-800 p-6 rounded-2xl shadow-xl">
                      <div className="text-2xl font-bold text-amber-400 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-white mb-3">{milestone.title}</h3>
                      <p className="text-gray-300">{milestone.description}</p>
                    </div>
                  </div>

                  <div className="relative z-10 bg-amber-400 w-16 h-16 rounded-full flex items-center justify-center my-4 lg:my-0">
                    <milestone.icon className="w-8 h-8 text-gray-900" />
                  </div>

                  <div className="flex-1 lg:px-8" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Meet Our <span className="text-amber-400">Team</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The passionate professionals behind Atlanta's premier luxury transportation experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="group"
              >
                <div className="bg-gray-700 rounded-2xl overflow-hidden shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent" />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                    <div className="text-amber-400 font-semibold mb-3">{member.role}</div>
                    <p className="text-gray-300 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Our <span className="text-amber-400">Values</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that guide everything we do and ensure every client receives exceptional service.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="text-center group"
              >
                <div className="bg-gradient-to-r from-amber-400 to-yellow-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-10 h-10 text-gray-900" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-400 to-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Experience the Liberty Difference
            </h2>
            <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied clients who have made their special occasions unforgettable with our luxury transportation services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/quote"
                className="bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Get Your Quote Today
              </a>
              <a
                href="mailto:info@libertylimorentals.com"
                className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300"
              >
                Call (855) 551-1808
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;