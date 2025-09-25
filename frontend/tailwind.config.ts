import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef8ff',
          100: '#d9eeff',
          200: '#bce1ff',
          300: '#8ecfff',
          400: '#57b4ff',
          500: '#2f97ff',
          600: '#1a79f5',
          700: '#165fd6',
          800: '#174ea3',
          900: '#183f7f',
        },
      },
    },
  },
  plugins: [],
} satisfies Config

