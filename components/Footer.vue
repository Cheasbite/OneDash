<template>
  <v-footer class="footer" id="contact-us">
    <v-container class="py-3 px-4" fluid>

      <v-row align="center" justify="space-between">

        <!-- Logo + Contact -->
        <v-col cols="12" md="4">
          <img src="/logo/OneDash-Square-no-bg.png" alt="OneDash Logo" class="logo"/>

          <p class="text-caption mb-1">
            #238, st146z, Terk Lauk 2, Toul Kok, Phnom Penh
          </p>

          <p class="text-caption mb-1">
            096 666 9093 • onedashkh@gmail.com
          </p>

          <SocialMediaIcons/>
        </v-col>

        <!-- Links -->
        <v-col cols="12" md="8">
          <v-row>
            <v-col
              v-for="section in sections"
              :key="section.title"
              cols="6"
              md="3"
            >
              <p class="text-caption font-weight-bold mb-1">
                {{ section.title }}
              </p>

              <NuxtLink
                v-for="link in section.links"
                :key="link.name"
                :to="link.link"
                class="footer-link"
              >
                {{ link.name }}
              </NuxtLink>

            </v-col>
          </v-row>
        </v-col>

      </v-row>

      <v-divider class="my-2"></v-divider>

      <div class="text-caption text-center">
        © {{ new Date().getFullYear() }} OneDashCambodia. All rights reserved.
      </div>

    </v-container>
  </v-footer>
</template>

<script setup>
import { ref } from 'vue'

const sections = ref([
  {
    title: 'Services',
    links: [
      { name: 'Laundry Pickup', link: '/#laundry-pickup' },
      { name: 'Express Delivery', link: '/#express-delivery' },
    ],
  },
  {
    title: 'About',
    links: [
      { name: 'Our Story', link: '/about-us' },
      { name: 'Transformation', link: '/about-us#transformation' },
    ],
  },
  {
    title: 'Support',
    links: [
      { name: 'FAQs', link: '/#frequently-questions' },
      { name: 'Contact', link: '/support#contact-us' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', link: '/privacy-policy' },
      { name: 'Terms of Service', link: '/terms-of-service' },
    ],
  },
])
</script>

<style scoped>

.footer {
  background: #f7f7f7;
}

.logo {
  width: 120px;
  margin-bottom: 6px;
}

.footer-link {
  display: block;
  font-size: 12px;
  color: black;
  text-decoration: none;
  margin-bottom: 2px;
}

.footer-link:hover {
  color: rgb(var(--v-theme-primary));
}

</style>