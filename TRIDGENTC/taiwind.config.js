/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Scheme B (Coffee Boutique) - Default
        coffee: {
          900: '#1A1410', // Brown Black
          800: '#2B1E17', // Deep Coffee
          600: '#5D4037',
          400: '#8D6E63',
          100: '#D7CCC8',
        },
        gold: {
          DEFAULT: '#C9A86A', // Gold
          light: '#E0C38C',
          dark: '#A68B54',
        },
        cream: {
          DEFAULT: '#F8F5EF', // Cream White
          50: '#FCFBF9',
        },
        // Scheme A (Corporate)
        corp: {
          blue: '#0D1B2A',
          tech: '#1B9CFC',
          silver: '#E5E7EB',
        },
        // Scheme C (Sustainable)
        eco: {
          green: '#0F3D2E',
          leaf: '#77BFA3',
          sand: '#E7DCC7',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'], // For that "Boutique" feel
        space: ['Space Grotesk', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}