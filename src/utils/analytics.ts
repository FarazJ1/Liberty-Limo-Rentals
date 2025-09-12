// Google Analytics and Conversion Tracking Utilities

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

// Track page views
export const trackPageView = (url: string, title: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_title: title,
      page_location: url,
    });
  }
};

// Track conversions
export const trackConversion = (conversionLabel: string, value?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'conversion', {
      'send_to': `AW-CONVERSION_ID/${conversionLabel}`,
      'value': value || 1,
      'currency': 'USD'
    });
  }
};

// Track phone calls
export const trackPhoneCall = (source: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'phone_call', {
      'event_category': 'engagement',
      'event_label': source,
      'value': 1
    });
  }
};

// Track form submissions
export const trackFormSubmission = (formType: string, value?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_submit', {
      'event_category': 'engagement',
      'event_label': formType,
      'value': value || 1
    });
  }
};

// Track button clicks
export const trackButtonClick = (buttonName: string, location: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'click', {
      'event_category': 'engagement',
      'event_label': `${buttonName}_${location}`,
    });
  }
};

// Enhanced ecommerce tracking for quote values
export const trackQuoteRequest = (serviceType: string, estimatedValue: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'begin_checkout', {
      'currency': 'USD',
      'value': estimatedValue,
      'items': [{
        'item_id': serviceType.toLowerCase().replace(/\s+/g, '_'),
        'item_name': serviceType,
        'category': 'Transportation Service',
        'quantity': 1,
        'price': estimatedValue
      }]
    });
  }
};