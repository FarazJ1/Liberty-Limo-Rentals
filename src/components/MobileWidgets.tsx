import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, X, Send } from 'lucide-react';

const MobileWidgets: React.FC = () => {
  return (
    <>
      {/* Floating Action Buttons */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999] flex flex-col space-y-3 sm:space-y-4" style={{ position: 'fixed' }}>
        {/* WhatsApp Button */}
        <motion.a
          href="https://wa.me/17868225815?text=Hi%2C%20I%27m%20interested%20in%20your%20luxury%20transportation%20services.%20Can%20you%20help%20me%20with%20a%20quote%3F"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white p-3 sm:p-4 rounded-full shadow-2xl hover:bg-green-600 hover:shadow-green-500/50 transition-all duration-300 flex items-center justify-center group will-change-transform"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          style={{ position: 'relative', zIndex: 9999 }}
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-12 transition-transform" />
        </motion.a>

        {/* Call Button */}
        <motion.a
          href="tel:8555511808"
          className="bg-blue-600 text-white p-3 sm:p-4 rounded-full shadow-2xl hover:bg-blue-700 hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center group will-change-transform"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          style={{ position: 'relative', zIndex: 9999 }}
        >
          <Phone className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-12 transition-transform" />
        </motion.a>
      </div>
    </>
  );
};

export default MobileWidgets;