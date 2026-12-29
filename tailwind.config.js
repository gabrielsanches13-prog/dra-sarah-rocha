/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream:      '#f7f3ef',
        'dark-ink': '#131c2d',
        navy:       '#131c2d',
        teal:       '#4f6f69',
        rose:       '#4a1330',
        brown:      '#4b312c',
        accent:     '#a17e5d',
        'text-dark':'#131c2d',
        'text-mid': '#4b312c',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"Ysabeau Infant"',  'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
