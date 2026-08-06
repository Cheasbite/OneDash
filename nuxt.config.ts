export default defineNuxtConfig({
  ssr: false,
  site: {
    url: "https://onedashcambodia.com",
  },
  css: [
    "vuetify/styles",
    "@mdi/font/css/materialdesignicons.min.css",
    "~/assets/css/main.css",
  ],
  plugins: ["~/plugins/scroll.js"],

  build: {
    transpile: ["vuetify"],
  },
  modules: [
    "@vercel/analytics",
    [
      "@nuxtjs/robots",
      {
        UserAgent: "*",
        Disallow: "",
        Sitemap: "https://onedashcambodia.com/sitemap.xml", // Point to the sitemap we just configured
      },
    ],
    [
      "@nuxtjs/sitemap",
      {
        // Since SSR is off, we manually list the important URLs.
        // The module will combine this with any dynamic routes it finds.
        urls: [
          "/",
          "/services",
          "/pricing",
          "/about",
          "/contact",
          // Add any other static pages you have
        ],
      },
    ],
  ],

  app: {
    head: {
      title: "OneDash Cambodia | Door-to-Door Laundry Pickup & Delivery",
      meta: [
        {
          name: "description",
          content:
            "OneDash Cambodia offers professional door-to-door laundry pickup and delivery. Fast, affordable, and convenient laundry services for busy lifestyles in Phnom Penh.",
        },
        {
          name: "keywords",
          content:
            "laundry service, door to door laundry, pickup laundry, laundry delivery, Phnom Penh laundry, wash and fold, dry cleaning, same day laundry, express laundry Cambodia, Phnom Penh, wash and fold, wash and iron,laundry pickup and delivery, near hotel, near resort, near airport, near me, laundry service near me, laundry service in Phnom Penh, laundry service in Cambodia, laundry service near airport, laundry service near hotel, laundry service near resort, laundry service near me, wash and fold near me, dry cleaning near me, same day laundry near me, express laundry near me, wash and fold Phnom Penh, dry cleaning Phnom Penh, same day laundry Phnom Penh, express laundry Phnom Penh, wash and fold Cambodia, dry cleaning Cambodia, same day laundry Cambodia, express laundry Cambodia, wash and fold near hotel, dry cleaning near hotel, same day laundry near hotel, express laundry near hotel, wash and fold near resort, dry cleaning near resort, same day laundry near resort, express laundry near resort, wash and fold near airport, dry cleaning near airport, same day laundry near airport, express laundry near airport, laundry service near hotel, laundry service near resort, laundry service near airport, wash and fold near hotel, wash and fold near resort, wash and fold near airport, dry cleaning near hotel, dry cleaning near resort, dry cleaning near airport, same day laundry near hotel, same day laundry near resort, same day laundry near airport, express laundry near hotel, express laundry near resort, express laundry near airport",
        },
        { name: "robots", content: "index, follow, noarchive" },
        { name: "author", content: "Mengly Uch" },
        {
          property: "og:title",
          content: "OneDash Cambodia | Fast Door-to-Door Laundry Services",
        },
        {
          property: "og:description",
          content:
            "Affordable and convenient laundry pickup and delivery service in Phnom Penh. Wash, fold, dry cleaning and more, delivered to your door.",
        },
        {
          property: "og:image",
          content:
            "https://onedashcambodia.com/logo/android-chrome-192x192.png",
        },
        { property: "og:url", content: "https://onedashcambodia.com" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "OneDash Cambodia" },
        { name: "twitter:card", content: "summary_large_image" },
        {
          name: "twitter:title",
          content: "OneDash Cambodia | Fast Door-to-Door Laundry Services",
        },
        {
          name: "twitter:description",
          content:
            "Get your laundry picked up, cleaned, and delivered! Serving Phnom Penh with fast, professional laundry solutions.",
        },
        {
          name: "twitter:image",
          content:
            "https://onedashcambodia.com/logo/android-chrome-192x192.png",
        },
      ],
      link: [
        {
          rel: "stylesheet",
          href: "https://cdn.jsdelivr.net/npm/@mdi/font@latest/css/materialdesignicons.min.css",
        },
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/logo/favicon-32x32.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/logo/favicon-16x16.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/logo/apple-touch-icon.png",
        },
        { rel: "manifest", href: "/logo/site.webmanifest" },
        {
          rel: "icon",
          type: "image/png",
          sizes: "192x192",
          href: "/logo/android-chrome-192x192.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "512x512",
          href: "/logo/android-chrome-512x512.png",
        },
        { rel: "canonical", href: "https://onedashcambodia.com/" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap",
        },
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "OneDash Cambodia",
            url: "https://onedashcambodia.com",
            logo: "https://onedashcambodia.com/logo/android-chrome-192x192.png",
            description:
              "Professional door-to-door laundry pickup and delivery service in Phnom Penh",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Phnom Penh",
              addressCountry: "KH",
            },
          }),
        },
      ],
    },
  },

  devServer: {
    port: 5000,
  },

  compatibilityDate: "2025-02-12",
});
