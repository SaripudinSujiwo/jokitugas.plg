/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        display: [
          'Plus Jakarta Sans',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
      },
      colors: {
        surface: {
          DEFAULT: '#F4F7FF',
          soft: '#F8FAFF',
          subtle: '#EEF4FF',
        },
        navy: {
          900: '#0F172A',
          950: '#0B1220',
        },
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(15, 23, 42, 0.06), 0 2px 8px -2px rgba(37, 99, 235, 0.05)',
        'soft-lg':
          '0 18px 45px -12px rgba(37, 99, 235, 0.14), 0 4px 14px -4px rgba(15, 23, 42, 0.06)',
        'card-hover':
          '0 22px 44px -14px rgba(37, 99, 235, 0.18), 0 8px 18px -8px rgba(15, 23, 42, 0.06)',
        cta: '0 14px 32px -8px rgba(37, 99, 235, 0.42)',
        'cta-hover': '0 18px 36px -8px rgba(37, 99, 235, 0.52)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(7px)' },
        },
        heroEnter: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-delayed': 'floatReverse 7s ease-in-out 1.2s infinite',
        'float-gentle': 'floatSlow 8s ease-in-out 0.6s infinite',
        'hero-enter': 'heroEnter 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'hero-enter-delay': 'heroEnter 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both',
        'hero-enter-delay-2': 'heroEnter 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both',
      },
    },
  },
  plugins: [],
};
