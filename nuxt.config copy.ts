
export default defineNuxtConfig({
  // Disable SSR if not needed
  ssr: false,
  modules: ['@nuxtjs/seo'],

  css: [
    'vuetify/styles', // Include Vuetify styles
    '@mdi/font/css/materialdesignicons.min.css', // Include MDI CSS
    '~/assets/css/main.css', // Add global CSS
  ],

  build: {
    transpile: ['vuetify'], // Transpile Vuetify
  },

  app: {
    head: {
      title: 'OneDash Cambodia | Door-to-Door Laundry Pickup & Delivery', // More descriptive title
      meta: [
        {
          name: 'description',
          content:
            'OneDash Cambodia offers professional door-to-door laundry pickup and delivery. Fast, affordable, and convenient laundry services for busy lifestyles in Phnom Penh.',
        },
        {
          name: 'keywords',
          content: 'laundry service, door to door laundry, pickup laundry, laundry delivery, Phnom Penh laundry, wash and fold, dry cleaning, same day laundry, express laundry Cambodia'
        },
        { name: 'robots', content: 'index, follow, noarchive' },
        { name: 'author', content: 'Mengly Uch' },
        
        // Open Graph meta tags (Essential for search result logos)
        { property: 'og:title', content: 'OneDash Cambodia | Fast Door-to-Door Laundry Services' },
        { property: 'og:description', content: 'Affordable and convenient laundry pickup and delivery service in Phnom Penh. Wash, fold, dry cleaning and more, delivered to your door.' },
        { property: 'og:image', content: 'https://onedashcambodia.com/logo/android-chrome-512x512.png' },
        { property: 'og:url', content: 'https://onedashcambodia.com' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'OneDash Cambodia' },
        
        // Twitter Card meta tags
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'OneDash Cambodia | Fast Door-to-Door Laundry Services' },
        { name: 'twitter:description', content: 'Get your laundry picked up, cleaned, and delivered! Serving Phnom Penh with fast, professional laundry solutions.' },
        { name: 'twitter:image', content: 'https://onedashcambodia.com/logo/android-chrome-512x512.png' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/logo/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/logo/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/logo/apple-touch-icon.png' },
        { rel: 'manifest', href: '/logo/site.webmanifest' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/logo/android-chrome-192x192.png' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/logo/android-chrome-512x512.png' },
        { rel: 'canonical', href: 'https://onedashcambodia.com/' },
        // {
        //   rel: 'stylesheet',
        //   href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap'
        // },
        {
          rel: 'preload',
          as: 'style',
          href: '/_nuxt/entry.css', // Replace with your actual path or pattern
          onload: "this.onload=null;this.rel='stylesheet'"
        },
        {
          rel: 'stylesheet',
          href: '/_nuxt/entry.css',
          media: 'print',
          onload: "this.onload=null;this.media='all'"
        }

      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "OneDash Cambodia",
            "url": "https://onedashcambodia.com",
            "logo": "https://onedashcambodia.com/logo/android-chrome-512x512.png",
            "description": "Professional door-to-door laundry pickup and delivery service in Phnom Penh",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Phnom Penh",
              "addressCountry": "KH"
            }
          })
        }
      ]
    },
  },

  devServer: {
    port: 5000, // Change the port if needed
    // host: '0.0.0.0'
  },

  runtimeConfig: {
    public: {
      USER_PRIVATE_API: process.env.USER_PRIVATE_API,
      USER_PUBLIC_API: process.env.USER_PUBLIC_API,
      ADMIN_PUBLIC_API: process.env.ADMIN_PUBLIC_API,
      ADMIN_PRIVATE_API: process.env.ADMIN_PRIVATE_API,
      BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
      BOT_USERNAME: process.env.TELEGRAM_BOT_USERNAME,
      BOT_ID: process.env.TELEGRAM_BOT_ID,
      BOT_RETURN_URL: process.env.TELEGRAM_BOT_RETURN_URL,
      mapboxToken: process.env.MAPBOX_ACCESS_TOKEN,
      googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY

    },
  },

  compatibilityDate: '2025-02-12',
});