// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "liquid-glass-react": "liquid-glass-react/dist/index.esm.js",
      },
    },
  },

  integrations: [

    react()
  ],
});
