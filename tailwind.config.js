/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#bcdaff",
          300: "#8ec3ff",
          400: "#599fff",
          500: "#3380ff",
          600: "#1d63f5",
          700: "#164ee0",
          800: "#173fb5",
          900: "#1a388e",
          950: "#142357",
        },
      },
    },
  },
  plugins: [],
};
