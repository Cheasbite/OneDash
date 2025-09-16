<template>
  <v-container class="py-12 text-center">
    <h1 class="text-h4 font-weight-bold mb-4">Contact Us</h1>
    <p class="mb-8">Reach out to us directly through any of the options below:</p>

    <div class="d-flex flex-wrap justify-center" style="gap: 24px;">
      <!-- Socials -->
      <a
        v-for="(icon, index) in icons"
        :key="index"
        :href="icon.link"
        target="_blank"
        rel="noopener"
        class="d-flex flex-column align-center text-decoration-none"
      >
        <img :src="getSvg(icon.name)" width="40" height="40" :alt="icon.name" />
        <span class="mt-2 text-body-2">{{ icon.label }}</span>
      </a>

      <!-- Email -->
      <a
        href="mailto:support@example.com"
        class="d-flex flex-column align-center text-decoration-none"
      >
        <v-icon size="40" color="primary">mdi-email</v-icon>
        <span class="mt-2 text-body-2">Email</span>
      </a>

      <!-- Phone -->
      <a
        href="tel:+11234567890"
        class="d-flex flex-column align-center text-decoration-none"
      >
        <v-icon size="40" color="primary">mdi-phone</v-icon>
        <span class="mt-2 text-body-2">Phone</span>
      </a>
    </div>
  </v-container>
</template>

<script setup>
const icons = [
  { name: "icons8-facebook", label: "Facebook", link: "https://www.facebook.com/profile.php?id=61576619556619" },
  { name: "icons8-telegram", label: "Telegram", link: "https://t.me/OneDash168" },
  { name: "icons8-instagram", label: "Instagram", link: "https://www.instagram.com/onedash_kh?igsh=MWl1N2ZveGJwNjhjbQ==" },
  { name: "icons8-whatsapp", label: "WhatsApp", link: "https://api.whatsapp.com/message/3CPARDI7EEZTJ1?autoload=1&app_absent=0" },
];

function getSvg(name) {
  return `/icons/${name}.svg`;
}
</script>
