/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        skydrop: {
          50: '#eef7ff',
          100: '#d8ecff',
          200: '#b9ddff',
          300: '#89c8ff',
          400: '#52aaff',
          500: '#2584ff',
          600: '#0f65f5',
          700: '#0b4fe1',
          800: '#1041b6',
          900: '#143a8f',
        },
      },
      boxShadow: {
        floating: '0 8px 30px rgba(15, 23, 42, 0.12), 0 2px 8px rgba(15, 23, 42, 0.06)',
        'floating-dark': '0 10px 32px rgba(2, 6, 23, 0.6), 0 2px 8px rgba(2, 6, 23, 0.4)',
      },
    },
  },
  plugins: [],
};
