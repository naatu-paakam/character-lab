import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f6eed8',
        cream: '#fffaf0',
        ink: '#26221a',
        slateblack: '#1d1f22',
        redink: '#b33a2b',
        marigold: '#e9a13b',
        harbour: '#1f6f6b',
        stone: '#8a7d65',
        line: '#ddd0b2',
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
