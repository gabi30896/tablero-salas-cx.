/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      keyframes: {
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-25%)' },
        },
        colorChange: {
          '0%, 100%': { color: '#FFFFFF' },  // Blanco
          '50%': { color: '#8B0000' },       // Red
        },
      },
      animation: {
        bounce: 'bounce 3s ease-in-out 3',
        colorChange: 'colorChange 3s ease-in-out 10',
      },
      colors: {
        'mederi-orange': '#FF671D'
      }
    },
  },
  plugins: [],
}

