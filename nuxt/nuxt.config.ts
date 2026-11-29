export default defineNuxtConfig({
  compatibilityDate: "2026-11-01",
  devtools: { enabled: false },
  css: ["~/assets/style.css"],
  app: {
    head: {
      title: "Nuxt on Riven Deploy",
      link: [{ rel: "icon", type: "image/svg+xml", href: "/riven-logo.svg" }],
    },
  },
});
