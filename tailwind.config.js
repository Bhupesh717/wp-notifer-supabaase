/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",  // 👈 This tells Tailwind to scan all your React files
    "./public/index.html"          // Optional: scans your index.html too
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4f46e5",    // Indigo (main button color)
        success: "#16a34a",    // Green for success messages
        danger: "#dc2626",     // Red for errors
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
