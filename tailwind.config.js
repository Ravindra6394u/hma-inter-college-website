/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF3F9',
          100: '#D9E4F2',
          200: '#B4C9E4',
          300: '#85A7D1',
          400: '#537FB5',
          500: '#2E5B94',
          600: '#1B467C',
          700: '#133765',
          800: '#0E2B50',
          900: '#0B2140',
          950: '#06142A',
        },
        gold: {
          50: '#FDF8E8',
          100: '#FAEDC2',
          200: '#F5DA84',
          300: '#F0C44C',
          400: '#E8B02B',
          500: '#D49617',
          600: '#B07610',
          700: '#8A590E',
        },
        maroon: {
          50: '#FBF2F1',
          100: '#F5E0DE',
          600: '#8F2D27',
          700: '#76231F',
          800: '#5E1B18',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        hindi: ['Noto Sans Devanagari', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px -2px rgba(11, 33, 64, 0.07), 0 1px 4px -1px rgba(11, 33, 64, 0.04)',
        'card-hover': '0 12px 28px -6px rgba(11, 33, 64, 0.14), 0 4px 10px -2px rgba(11, 33, 64, 0.06)',
        header: '0 4px 20px -4px rgba(11, 33, 64, 0.10)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.55s ease-out both',
        'fade-in': 'fade-in 0.35s ease-out both',
      },
    },
  },
  plugins: [],
};
