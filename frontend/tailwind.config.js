/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Klar brand colors
        klar: {
          blue: '#1B2B5E',       // Primary — trust, professionalism
          orange: '#F27127',     // CTA — energy, action
          'gray-bg': '#F5F7FA', // Background secondary
          'gray-text': '#6B7280', // Secondary text
        },
        success: '#10B981',
        warning: '#F59E0B',
        critical: '#EF4444',
        info: '#3B82F6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'klar': '12px',
      },
    },
  },
  plugins: [],
}
