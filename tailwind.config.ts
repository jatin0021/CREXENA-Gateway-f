import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    fontFamily: {
      sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      display: ['"Plus Jakarta Sans"', 'sans-serif'],
      mono: ['"Plus Jakarta Sans"', 'monospace'],
    },
    extend: {
      colors: {
        brand: {
          navy: '#09362B',
          deep: '#05231C',
          emerald: '#00674F',
          blue: '#00674F',
          ice: '#B3DDD0',
          green: '#19B77A',
          mint: '#DDF5E9',
          lightBg: '#F4F9F7',
          darkBg: '#041A14',
          darkSurface: '#082A21',
          ink: '#0B2E25',
        },
      },
    },
  },
  plugins: [],
};

export default config;
