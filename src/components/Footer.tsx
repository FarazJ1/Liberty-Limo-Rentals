import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle, Facebook, Instagram, Twitter, Crown, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-luxury-black text-luxury-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-luxury-gold p-3 rounded-xl shadow-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-white/20 to-transparent"></div>
                <div className="relative flex items-center justify-center">
                  <Crown className="w-6 h-6 text-luxury-black" />
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-xl text-luxury-white">Liberty Limo</div>
                <div className="font-body text-sm font-medium text-luxury-gold -mt-1">RENTALS</div>
              </div>
            </div>
            <p className="text-luxury-silver mb-4 font-body">
              America's premier luxury limousine and party bus rental service. Professional chauffeurs, premium fleet, and exceptional service for weddings, proms, corporate events, and special occasions since 2015.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-luxury-gold hover:text-luxury-blue cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-luxury-gold hover:text-luxury-blue cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-luxury-gold hover:text-luxury-blue cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-luxury-gold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/fleet" className="text-luxury-white hover:text-luxury-gold transition-colors">Our Fleet</Link></li>
              <li><Link to="/services" className="text-luxury-white hover:text-luxury-gold transition-colors">Services</Link></li>
              <li><Link to="/quote" className="text-luxury-white hover:text-luxury-gold transition-colors">Get Quote</Link></li>
              <li><Link to="/about" className="text-luxury-white hover:text-luxury-gold transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-luxury-white hover:text-luxury-gold transition-colors">Contact</Link></li>
              <li><Link to="/careers" className="text-luxury-white hover:text-luxury-gold transition-colors">Driver Jobs</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-luxury-gold">Services</h3>
            <ul className="space-y-2">
              <li className="text-luxury-white">Weddings</li>
              <li className="text-luxury-white">Proms & Homecoming</li>
              <li className="text-luxury-white">Corporate Events</li>
              <li className="text-luxury-white">Airport Transfers</li>
              <li className="text-luxury-white">Birthday Parties</li>
              <li className="text-luxury-white">Night Out Tours</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-luxury-gold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-luxury-gold" />
                <span className="text-luxury-white">(855) 551-1808</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-luxury-gold" />
                <span className="text-luxury-white">info@libertylimorentals.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-luxury-gold" />
                <span className="text-luxury-white">Nationwide Service Available</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-luxury-silver/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-luxury-silver text-sm">
            © 2025 Liberty Limo Rentals. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-luxury-silver hover:text-luxury-gold text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-luxury-silver hover:text-luxury-gold text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;