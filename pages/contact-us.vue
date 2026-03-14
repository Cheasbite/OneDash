<template>
  <v-container class="py-12 text-center">
    <h1 class="text-h4 font-weight-bold text-gray-900 mb-2 text-gradient">
      SCHEDULE NOW
    </h1>
    <p class="mb-8">
      Reach out to us directly through any of the options below:
      
    </p>

    <div class="d-flex flex-column align-center" style="gap: 16px">
      <a
        v-for="(item, index) in contactItems"
        :key="index"
        :href="item.link"
        target="_blank"
        rel="noopener"
        class="contact-link"
        :style="{ background: item.color }"
      >
        <!-- Vuetify Icon -->
        <v-icon :icon="item.icon" size="28" class="link-icon"></v-icon>

        <span class="link-label">{{ item.label }}</span>
      </a>
    </div>
  </v-container>
</template>

<script setup>
const contactItems = [
   {
    label: "Telegram",
    link: "https://t.me/OneDash168",
    icon: "mdi-send",
    
    color: "#2AABEE",
  },
  {
    label: "WhatsApp",
    link: "https://api.whatsapp.com/message/3CPARDI7EEZTJ1?autoload=1&app_absent=0",
    icon: "mdi-whatsapp",
    color: "#25D366",
  },
  {
    label: "Messenger",
    link: "https://m.me/61576619556619",
    icon: "mdi-facebook-messenger",
    color: "linear-gradient(90deg, #0078FF, #00C6FF)",
  },
];
</script>

<style scoped>
.contact-link {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 350px;
  padding: 12px 20px;
  text-decoration: none;
  color: white;
  font-weight: bold;
  border-radius: 50px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
}

.contact-link:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
}

.link-label {
  width: 100%;
  text-align: center;
}

.link-icon {
  position: absolute;
  left: 24px;
  top: 50%;
  transform: translateY(-50%);
  color: white;
}
</style>
