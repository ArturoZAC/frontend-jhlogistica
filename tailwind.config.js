/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // colors: {
      //   primary: "#205781",
      //   secondary: "#4F959D",
      //   terciary: "#98D2C0",
      //   quaternary: "#F6F8D5",
      // },
      colors: {
        primary: "#FEDD02",
        // secondary: "#FFFB85",
        secondary: "#FFB400",
        terciary: "#383637",
        quaternary: "#131313",
      },
    },
  },
  plugins: [],
};
