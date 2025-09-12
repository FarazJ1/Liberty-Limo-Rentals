/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'luxury-black': '#0D0D0D',
        'luxury-gold': '#C9A646',
        'luxury-silver': '#B3B3B3',
        'luxury-blue': '#1E3A8A',
        'luxury-white': '#FFFFFF',
        'luxury-off-white': '#F5F5F5',
      },
      fontFamily: {
        'display': ['Playfair Display', 'Georgia', 'serif'],
        'body': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        'sans': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        'tighter': '-0.05em',
        'tight': '-0.025em',
      }
    },
  },
  plugins: [],
};
