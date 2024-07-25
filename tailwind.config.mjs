import daisyui from "daisyui";
import typography from "@tailwindcss/typography";
import { light } from "daisyui/src/theming/themes";
import { colors } from "tailwindcss";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ...colors,
        primary: "#0e1b28",
        secondary: "#f50057",
      },
      fontFamily: {
        title: ["Rubik Variable", "sans-serif"],
        sans: ["Plus Jakarta Sans Variable", "sans-serif"],
      },
      fontWeight: {
        title: ["600"],
      },
      typography: {
        DEFAULT: {
          css: {
            h1: {
              fontFamily: "Rubik Variable",
              fontWeight: "600",
            },
            h2: {
              fontFamily: "Rubik Variable",
              fontWeight: "600",
              color: "#f50057",
            },
            h3: {
              fontFamily: "Rubik Variable",
              fontWeight: "600",
            },
            h4: {
              fontFamily: "Rubik Variable",
              fontWeight: "600",
            },
            h5: {
              fontFamily: "Rubik Variable",
              fontWeight: "600",
            },
          },
        },
      },
    },
  },
  plugins: [daisyui, typography],
  daisyui: {
    themes: [
      {
        myCustomTheme: {
          ...light,
          primary: "#0e1b28",
          secondary: "#f50057",
        },
      },
    ],
  },
};
