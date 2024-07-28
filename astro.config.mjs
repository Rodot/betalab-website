import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import tailwind from "@astrojs/tailwind";

import sitemap from "@astrojs/sitemap";
import { BASE_URL } from "./src/i18n/translations";

// https://astro.build/config
export default defineConfig({
  site: BASE_URL,
  integrations: [
    mdx(),
    tailwind(),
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
  build: {
    inlineStylesheets: "always",
  },
});
