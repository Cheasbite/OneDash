<template>
  <div class="mb-6" style="max-width: 600px; margin: auto;">
    <!-- Title -->
    <div class="d-flex justify-center mt-6 mb-4">
      <p class="text-h5 text-gradient text-md-h4 text-sm-h5 text-xs-h5 font-weight-bold text-gray-900 text-center">
        Our Cities
      </p>
    </div>

    <!-- Grid section -->
    <v-container>
      <v-card class="pa-4">
        <v-carousel :continuous="true" :show-arrows="false" delimiter-icon="mdi-circle" height="300"
                    hide-delimiter-background cycle :interval="1500">
          <v-carousel-item v-for="i in 4" :key="i">
            <v-img :src="`/cities/phnom_penh/${i}.jpg`" height="100%" class="rounded-lg" cover/>
          </v-carousel-item>
        </v-carousel>
        <p class="text-center mt-4 text-h5">Phnom Penh</p>
      </v-card>
    </v-container>
  </div>
</template>