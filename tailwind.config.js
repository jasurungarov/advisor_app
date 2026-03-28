/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#10b981",
        secondary: "#0b3d2e",
        muted: "#4a6e5d",
        background: "#132a22",
        surface: "#F7F7F7",
        accent: "#FF4C3B",
        border: "#EEEEEE",
        error: "#FF4444",
      }
    },
  },
  plugins: [],
}