import React, { Suspense, lazy } from 'react';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import MobileWidgets from './components/MobileWidgets';
import BackToTop from './components/BackToTop';
import LoadingAnimation from './components/LoadingAnimation';
import Breadcrumbs from './components/Breadcrumbs';
import HomePage from './pages/HomePage'; // Keep HomePage as direct import for faster initial load

// Lazy load other pages for better performance
const FleetPage = lazy(() => import('./pages/FleetPage'));
const VehicleDetailPage = lazy(() => import('./pages/VehicleDetailPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const QuotePage = lazy(() => import('./pages/QuotePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const DealsPage = lazy(() => import('./pages/DealsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPost = lazy(() => import('./components/BlogPost'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('./pages/TermsOfServicePage'));
const WeddingLandingPage = lazy(() => import('./pages/WeddingLandingPage'));
const PromLandingPage = lazy(() => import('./pages/PromLandingPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const DriverHiringPage = lazy(() => import('./pages/DriverHiringPage'));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen bg-gray-900 flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400 mx-auto mb-4"></div>
      <p className="text-white">Loading...</p>
    </div>
  </div>
);

// Page transition variants
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1
  },
  out: {
    opacity: 0,
    y: -20,
    scale: 1.02
  }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.4
};

// Animated page wrapper component
const AnimatedPage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
};
// Component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingAnimation />;
  }

  return (
      <div className="min-h-screen bg-gray-900">
        <ScrollToTop />
        <Navigation />
        <Breadcrumbs />
        <AnimatePresence mode="wait" initial={false}>
          <Suspense fallback={<PageLoader />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<AnimatedPage><HomePage /></AnimatedPage>} />
              <Route path="/fleet" element={<AnimatedPage><FleetPage /></AnimatedPage>} />
              <Route path="/fleet/:id" element={<AnimatedPage><VehicleDetailPage /></AnimatedPage>} />
              <Route path="/services" element={<AnimatedPage><ServicesPage /></AnimatedPage>} />
              <Route path="/quote" element={<AnimatedPage><QuotePage /></AnimatedPage>} />
              <Route path="/deals" element={<AnimatedPage><DealsPage /></AnimatedPage>} />
              <Route path="/about" element={<AnimatedPage><AboutPage /></AnimatedPage>} />
              <Route path="/contact" element={<AnimatedPage><ContactPage /></AnimatedPage>} />
              <Route path="/blog" element={<AnimatedPage><BlogPage /></AnimatedPage>} />
              <Route path="/blog/:id" element={<AnimatedPage><BlogPost /></AnimatedPage>} />
              <Route path="/privacy" element={<AnimatedPage><PrivacyPolicyPage /></AnimatedPage>} />
              <Route path="/terms" element={<AnimatedPage><TermsOfServicePage /></AnimatedPage>} />
              <Route path="/wedding-transportation" element={<AnimatedPage><WeddingLandingPage /></AnimatedPage>} />
              <Route path="/prom-transportation" element={<AnimatedPage><PromLandingPage /></AnimatedPage>} />
              <Route path="/careers" element={<AnimatedPage><CareersPage /></AnimatedPage>} />
              <Route path="/driver-hiring" element={<AnimatedPage><DriverHiringPage /></AnimatedPage>} />
            </Routes>
          </Suspense>
        </AnimatePresence>
        <Footer />
        <MobileWidgets />
        <BackToTop />
      </div>
  );
}

// Wrap the entire App with Router
const AppWithRouter: React.FC = () => (
  <Router>
    <App />
  </Router>
);

export default AppWithRouter;