/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // CRITICAL: Enable class-based dark mode
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#baddff',
          300: '#7db9ff',
          400: '#3d8fff',
          500: '#1a6dff',
          600: '#0051db',
          700: '#003fb3',
          800: '#003390',
          900: '#002870',
          950: '#001a4d',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e8e8e8',
          300: '#d1d1d1',
          400: '#9e9e9e',
          500: '#6b6b6b',
          600: '#525252',
          700: '#3a3a3a',
          800: '#242424',
          850: '#1a1a1a',
          900: '#121212',
          950: '#0a0a0a',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}