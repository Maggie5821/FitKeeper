import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17211c',
        mist: '#eef7f1',
        leaf: '#2f7d50',
        citrus: '#f2b84b',
        coral: '#ef6f61',
      },
      boxShadow: {
        soft: '0 14px 40px rgb(23 33 28 / 0.10)',
      },
    },
  },
  plugins: [],
} satisfies Config;
