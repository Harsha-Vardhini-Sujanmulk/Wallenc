/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1d1413',      // near-black text
        accent: '#f54608',   // signal orange
        mauve: '#cbbab3',    // dusty rose-taupe
        cream: '#e2d8d4',    // pale warm cream (hero panel)
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 30px 60px -20px rgba(29, 20, 19, 0.25)',
      },
      borderRadius: {
        '2xl': '1.25rem',
      },
    },
  },
  plugins: [],
}
