<template>
  <v-app>
    <!-- <v-app-bar> -->

     <NavBar />

    <!-- </v-app-bar> -->
         <!-- <v-main style="background-color: #f5f7fa;"> -->

    <v-main style="background-color: white;">
      <transition name="fade" mode="out-in">
        <div :key="$route.fullPath">
          <slot />
        </div>
      </transition>
    </v-main>
    <Footer v-if="!hideFooter" />
  </v-app>
</template>
<script setup lang="ts">
import Footer from '~/components/Footer.vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const hideFooter = computed(
  () => route.path.startsWith('/auth') || 
        route.path === '/order');
</script>