/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff5f7',
          100: '#fde8ed',
          200: '#fbd0da',
          300: '#f7a9bc',
          400: '#f07898',
          500: '#e24b75',
        },
        rosegold: {
          100: '#f8e6dc',
          200: '#f0cbb8',
          300: '#e2aa90',
          400: '#d48d6f',
          500: '#be7254',
        },
        burgundy: {
          700: '#741d3c',
          800: '#59162d',
          900: '#3d0e20',
          950: '#240813',
        },
        lavender: {
          100: '#f4eefc',
          200: '#e4d4f4',
          300: '#cfb5ea',
        },
        cream: {
          50: '#fffdf9',
          100: '#fff8f2',
          200: '#f7ece0',
        },
        champagne: {
          200: '#f5e2ba',
          300: '#e6c280',
          400: '#d4a756',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Dancing Script"', '"Great Vibes"', 'cursive'],
        display: ['"Great Vibes"', '"Dancing Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(247, 169, 188, 0.35), 0 0 80px rgba(230, 194, 128, 0.18)',
        'glow-strong': '0 0 55px rgba(240, 120, 152, 0.55), 0 0 110px rgba(230, 194, 128, 0.25)',
        glass: '0 20px 60px rgba(36, 8, 19, 0.38), inset 0 1px 0 rgba(255, 248, 242, 0.25)',
        paper: '0 25px 65px rgba(36, 8, 19, 0.45), 0 8px 24px rgba(89, 22, 45, 0.28)',
      },
    },
  },
  plugins: [],
};
