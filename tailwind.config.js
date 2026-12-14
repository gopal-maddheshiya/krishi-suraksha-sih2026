/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', '"Noto Sans Devanagari"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      spacing: {
        '0.2': '0.125rem',
        '4.5': '1.125rem',
        '5.5': '1.375rem',
        '6.5': '1.625rem',
        '13': '3.25rem',
        '88': '22rem',
      },
      boxShadow: {
        '2xs': '0 1px 2px 0 rgb(15 23 42 / 0.03)',
        xs: '0 1px 3px 0 rgb(15 23 42 / 0.05), 0 1px 2px -1px rgb(15 23 42 / 0.03)',
        premium: 'inset 0 1px 0 rgb(255 255 255 / 0.9), 0 1px 3px rgb(15 23 42 / 0.04), 0 10px 26px -6px rgb(15 23 42 / 0.06)',
        'premium-lg': 'inset 0 1px 0 rgb(255 255 255 / 0.95), 0 4px 12px rgb(15 23 42 / 0.05), 0 20px 44px -12px rgb(15 23 42 / 0.11)',
      },
      borderRadius: {
        xs: '0.25rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      aspectRatio: {
        '2/1': '2 / 1',
      },
      scale: {
        '98': '0.98',
        '102': '1.02',
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
};
