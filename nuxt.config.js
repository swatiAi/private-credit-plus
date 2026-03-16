import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
    css: {
      devSourcemap: true,
    },
  },

  nitro: {
    output: {
      dir: "dist",
    },
  },

  

  modules: ["@nuxt/image", "@nuxt/icon"],

  imports: {
    dirs: [
      "core/constants",
      "core/utils",
      "core/services",
      "components/ui/*.vue",
      "components/shared/*.vue",
      "components/**/*.vue",
    ],
  },

  runtimeConfig: {
    public: {
      blobBaseUrl: "https://resolutemarkets.blob.core.windows.net/revive-me",
    },
  },

  // postcss: {
  //   plugins: {
  //     "@tailwindcss/postcss": {},
  //   },
  // },
});