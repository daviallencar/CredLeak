/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Tema "SOC dark": grafite/azul profundo
        graphite: {
          DEFAULT: '#0D1117',
          800: '#131A24',
          700: '#1B2430',
          600: '#26313F',
          500: '#33414F',
        },
        accent: {
          DEFAULT: '#3B82F6',
          dark: '#2563EB',
        },
        risk: {
          critico: '#EF4444',
          alto: '#F97316',
          medio: '#FACC15',
          baixo: '#22C55E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out',
        'slide-in': 'slide-in 0.25s ease-out',
        'pulse-ring': 'pulse-ring 1.5s ease-out infinite',
        scan: 'scan 1.4s linear infinite',
      },
    },
  },
  plugins: [],
}
