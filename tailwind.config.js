/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        biblioteca: {
          50: '#f3f7f4',
          100: '#e0ece4',
          600: '#2f7a53',
          700: '#256243',
          800: '#1d4d35',
          900: '#14382a'
        }
      }
    }
  },
  plugins: []
};
