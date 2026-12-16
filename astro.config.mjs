import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

import { defineConfig } from "astro/config";
import { BASE_URL } from "./src/i18n/translations";

// https://astro.build/config
export default defineConfig({
  site: BASE_URL,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "fr",
        locales: {
          en: "en-US",
          fr: "fr-FR",
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: "fr",
    locales: ["fr", "en"],
  },
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: "always",
  },
});
