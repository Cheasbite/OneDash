<template>
  <div class="mb-12" style="max-width: 1200px; margin: auto;">
    <!-- Title -->
    <div class="d-flex justify-center mt-10 mb-8">
      <h2 class="text-h4 text-center font-weight-bold text-gray-900  text-gradient">
        Partnership
      </h2>
    </div>
    <v-container>
      <v-row cols="12" class="d-flex justify-center mb-8">
        <v-col cols="12" md="12" sm="12">
          <div style="border-radius: 12px; overflow: hidden; box-shadow: 0 6px 18px rgba(0,0,0,0.12);">
            <v-carousel
              hide-delimiter-background
              show-arrows="hover"
              cycle
              interval="2500"
              transition="fade-transition"
              delimiter-icon="mdi-circle"
              min-height="350px"
            >
              <v-carousel-item
                v-for="(img, i) in [
                  '/partnership/smile1.jpg',
                  '/partnership/smile2.jpg',
                  '/partnership/smile3.jpg',
                  '/partnership/hotel1.jpg',
                  '/partnership/hotel2.jpg',
                ]"
                :key="i"
              >
                <v-img
                  :src="img"
                  cover
                  height="100%"
                  width="100%"
                />
              </v-carousel-item>
            </v-carousel>
          </div>
        </v-col>

        <v-col cols="12" md="12" sm="12">
          <h3 class="text-h4 text-center font-weight-bold text-gray-900 mb-4  text-gradient">
            Partner with OneDash Cambodia
          </h3>
            <div class="text-body-1" style="line-height: 1.8; font-size: 1.1rem; text-align: justify;">
            With a strong foundation built on excellence, OneDash has rapidly become a trusted name in Phnom Penh's service industry. Our commitment to hospitality-grade quality is underscored by our successful partnerships with numerous 4 and 5-star hotels across the city. These esteemed establishments, known for their discerning standards and dedication to guest satisfaction, choose OneDash as their preferred laundry solution, a testament to our reliability and superior service. This endorsement from top-tier local businesses resonates deeply within the community, signifying that OneDash is not only a professional and efficient service provider but also one that is trusted by local people for its consistent quality and unwavering commitment to care.
            </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
onMounted(() => {
  console.log('Route:', useRoute().fullPath); // should log "/partnership"
});

useSeoMeta({
  title: 'Partnerships | OneDash Cambodia',
  ogTitle: 'Partnerships | OneDash Cambodia',
  description: 'Discover how OneDash Cambodia partners with 4 and 5-star hotels and businesses to deliver hospitality-grade laundry solutions with trust, quality, and care.',
  ogDescription: 'OneDash Cambodia collaborates with top-tier hotels and businesses to provide exceptional laundry services. Learn how to partner with us to ensure quality and satisfaction.',
  keywords: 'OneDash Cambodia partnership, hotel laundry services, Phnom Penh laundry collaboration, B2B laundry solutions, commercial laundry Phnom Penh',
  ogImage: 'https://onedashcambodia.com/logo/OneDash-Rec-Orange.jpeg',
});


</script>
<style scoped>
.box-shadow {
  box-shadow: 4px 4px 8px rgba(0, 0, 0, 0.2);
}

</style>