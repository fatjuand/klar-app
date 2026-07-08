/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Klar brand colors — electric blue + mint + navy
        klar: {
          blue: '#1A2744',         // Primary — deep navy (headers, text)
          'blue-light': '#2D4A7C', // Lighter navy for hovers
          orange: '#2563EB',       // CTA — electric blue (buttons, action links)
          'orange-light': '#3B82F6', // Lighter electric blue for hover
          cream: '#FFFFFF',        // Clean white background
          'gray-bg': '#F0FAF7',    // Mint ultra-soft background
          'gray-text': '#5A5A5A',  // Secondary text (neutral)
          sand: '#B8E4D8',         // Mint medium — borders, accents
          mint: '#E6F7F2',         // Mint light — badges, cards
          'mint-strong': '#5BBFA0', // Mint strong — icons, highlights
        },
        success: '#2DB87A',        // Green mint strong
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
        'gradient-warm': 'linear-gradient(135deg, #F0FAF7 0%, #E6F7F2 100%)',
        'gradient-blue': 'linear-gradient(135deg, #1A2744 0%, #2D4A7C 100%)',
      },
    },
  },
  plugins: [],
}
