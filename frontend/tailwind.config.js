/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Klar brand colors — warm, human, trustworthy
        klar: {
          blue: '#1B2B5E',         // Primary — deep trust
          'blue-light': '#2D4A8C', // Lighter blue for hovers
          orange: '#F27127',       // CTA — warm energy
          'orange-light': '#FF8F4F', // Lighter orange
          cream: '#FFF8F0',        // Warm background (not cold white)
          'gray-bg': '#F7F5F2',    // Background secondary (warm gray)
          'gray-text': '#5A5A5A',  // Secondary text (softer than pure gray)
          sand: '#E8DFD5',         // Accent — warmth
        },
        success: '#2D9F6F',        // Warmer green
        warning: '#E6A817',        // Golden warning
        critical: '#D94545',       // Softer red
        info: '#4A8FD4',           // Friendly blue
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'klar': '12px',
      },
      backgroundImage: {
        'gradient-warm': 'linear-gradient(135deg, #FFF8F0 0%, #F7F5F2 100%)',
        'gradient-blue': 'linear-gradient(135deg, #1B2B5E 0%, #2D4A8C 100%)',
      },
    },
  },
  plugins: [],
}
