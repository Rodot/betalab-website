import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

import sitemap from "@astrojs/sitemap";
import { BASE_URL } from "./src/i18n/translations";

// https://astro.build/config
export default defineConfig({
  site: BASE_URL,
  integrations: [
    tailwind(),
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en-US",
          fr: "fr-FR",
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: "en",
    locales: ["fr", "en"],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
