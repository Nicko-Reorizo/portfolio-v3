/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0c0d0f',
        paper: '#f2f0eb',
        mist: '#aaa9a4',
        line: 'rgba(242, 240, 235, 0.15)',
        signal: '#d8ff63',
        ember: '#ff744c',
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Arial Narrow', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        micro: '0.18em',
      },
    },
  },
  plugins: [],
}
