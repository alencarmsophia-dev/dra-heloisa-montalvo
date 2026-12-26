/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      colors: {
        plum: {
          950: "#1E1218",
          900: "#2A1721",
          800: "#3A1A2B",
          700: "#5B2742",
        },
        pearl: "#FBF7F3",
        sand: "#F2E7E1",
        gold: {
          100: "#F0DFC1",
          300: "#D7B67C",
          500: "#B98F55",
        },
        rosevelvet: "#E8B9B4",
      },
      animation: {
        aurora: "aurora 55s linear infinite",
      },
      keyframes: {
        aurora: {
          from: { backgroundPosition: "50% 50%, 50% 50%" },
          to: { backgroundPosition: "350% 50%, 350% 50%" },
        },
      },
    },
  },
  plugins: [],
};
