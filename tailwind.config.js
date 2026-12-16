/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['General Sans', 'sans-serif'],
      },
      colors: {
        lime: {
          neon: '#00FF41',
        },
        dark: {
          bg: '#050505',
        }
      },
      fontSize: {
        massive: '12vw',
        display: '10vw',
      },
      letterSpacing: {
        tighter: '-0.05em',
        widest: '0.2em',
      },
      keyframes: {
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        'fade-in-scale': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'spin-reverse': 'spin-reverse 10s linear infinite',
        'fade-in-scale': 'fade-in-scale 0.3s ease-out both',
      },
      boxShadow: {
        '3xl': '0 35px 60px -15px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};
