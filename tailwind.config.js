export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        oe: {
          navy: "#243247",
          coral: "#ea7a69",
          coralSoft: "#f5aca2",
          blush: "#fce9e5",
          line: "#e59b91",
          ink: "#223146",
          muted: "#73849a"
        }
      },
      fontFamily: {
        sans: ["Segoe UI", "Tahoma", "Verdana", "sans-serif"]
      }
    }
  },
  plugins: []
};
