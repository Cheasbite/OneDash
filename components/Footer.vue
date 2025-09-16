<template>
  <v-footer style="background-color: #f7f7f7;" id="contact-us">
    <v-container class="px-4 py-8 px-md-10 py-md-12" fluid>
      <img src="/logo/OneDash-Square-no-bg.png" alt="OneDash Logo" style="width: 250px" class="mb-4"/>
      <!-- Top Section -->
      <v-row class="d-flex justify-space-between flex-wrap">
        <!-- Left: Logo & Contact -->
        <v-col cols="12" md="6">
          <div>
            <h3 class="text-subtitle-1 font-weight-bold">Address:</h3>
            <p class="text-body-2">#238, st146z, Terk Lauk 2, Toul Kok, Phnom Penh</p>
            <h3 class="text-subtitle-1 font-weight-bold mt-4">Contact:</h3>
            <p class="text-body-2">096 666 9093</p>
            <p class="text-body-2">onedashkh@gmail.com</p>
          </div>
          <SocialMediaIcons/>
        </v-col>

        <!-- Right: Link Sections -->
        <v-col cols="12" md="6" class="mt-8 mt-md-0 text-left">
          <v-row>
            <v-col
                v-for="section in sections"
                :key="section.title"
                cols="12" sm="6" md="4" class="mb-6"
            >
              <h4 class="text-subtitle-2 font-weight-bold mb-3">{{ section.title }}</h4>
              <div v-for="link in section.links" :key="link.name">
                <NuxtLink
                  :to="link.link"
                  class="text-body-2 text-decoration-none d-block mb-2 footer-link"
                >
                  {{ link.name }}
                </NuxtLink>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>

      <!-- Divider & Bottom Bar... -->
      <v-divider class="my-6"></v-divider>
      <v-row class="d-flex justify-space-between align-center flex-wrap">
        <v-col cols="12" md="6" class="text-center text-md-left mb-4 mb-md-0">
          <p class="text-caption">© 2024 OneDashCambodia. All rights reserved.</p>
        </v-col>
        <v-col cols="12" md="6" class="d-flex justify-center justify-md-end flex-wrap gap-4">
          <p class="text-caption text-black text-decoration-none">Privacy Policy, Terms & Conditions, </p>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script setup>
import { ref } from 'vue';

const sections = ref([
  {
    title: 'Services',
    links: [
      { name: 'Laundry Pickup', link: '/#laundry-pickup' },
      { name: 'Express Delivery', link: '/#express-delivery' },
    ],
  },
  {
    title: 'About Us',
    links: [
      { name: 'Our Story', link: '/about-us' },
      { name: 'Reinventing', link: '/about-us#reinventing' },
      { name: 'Transformation', link: '/about-us#transformation' },
    ],
  },
  {
    title: 'Support',
    links: [
      { name: 'FAQs', link: '/#frequently-questions' },
      { name: 'Contact Us', link: '/support#contact-us' },
    ],
  },
]);
</script>

<style scoped>
.footer-link {
  /* Set the default color */
  color: black;
  /* Add a smooth transition for the color change */
  transition: color 0.2s ease-in-out;
}

.footer-link:hover {
  color: rgb(var(--v-theme-primary));
}
</style>