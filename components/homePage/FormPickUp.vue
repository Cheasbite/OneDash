<template>
  <v-row class="py-8 py-sm-10 py-md-12 px-4 px-md-8" no-gutters>
    <v-col cols="12">
      <v-container style="max-width: 1280px;" fluid>
        <v-row align="center" justify="space-between">
          <!-- Left: Text & Buttons -->
          <v-col cols="12" md="6" class="mb-8 mb-md-0">
            <div class="d-flex flex-column ga-4">
              <h1 class="text-center text-gradient text-h5 text-md-h4 text-sm-h5 text-xs-h5 font-weight-bold text-gray-900">
                Schedule Your Pick Up
              </h1>

              <!-- <p class="text-body-1 text-center" v-html="text.replace(/\n/g, '<br>')"></p> -->
              <p>
                OneDash picks up, professionally cleans, and delivers it back to your door.
              </p>
              <!-- Buttons -->
              <v-row class="mt-4">
                <v-col cols="12" md="6" class="mb-2 mb-md-0">
                  <v-btn color="primary" size="large" block @click="navigateTo('contact-us')">
                    Schedule Now
                  </v-btn>
                </v-col>
                <v-col cols="12" md="6" class="d-flex justify-center align-center">
                  <v-btn variant="text" class="text-primary" block @click="navigateTo('pricing')">
                    How much does it cost?
                  </v-btn>
                </v-col>
              </v-row>

              <!-- Features -->
              <ul class="mt-6 pl-0" style="list-style: none;">
                <li class="text-body-2 mb-1">✅ UV disinfected, germ-free clothes</li>
                <!-- <li class="text-body-2 mb-1">✅ Quarantee no lost items</li> -->
                <li class="text-body-2 mb-1">✅ We never mix your clothes with others</li>
                <li class="text-body-2 mb-1">✅ We sort the color for you</li>
                <!-- <li class="text-body-2 mb-1">✅ Most Affordable price in town</li> -->
                <li class="text-body-2 mb-1">✅ No upfront payment needed. Pay on delivery</li>
                <li class="text-body-2 ">✅ Pickup and deliver to your Hotel, Apartment, or Home</li>
              </ul>
            </div>
            <div>
              <v-btn variant="tonal" color="primary" size="large" class="mt-6" @click="navigateTo('contact-us')">Need Support?</v-btn>
            </div>
          </v-col>

          <!-- Right: Banner -->
          <v-col cols="12" md="6" class="d-flex justify-center">
            <img src="/banners/FormPickUp-Banner3.png" alt="pickup banner" class="rounded-lg" fetchpriority="high"
                 style="width: 100%; max-width: 520px; height: auto; object-fit: cover;"/>
          </v-col>
        </v-row>
      </v-container>
    </v-col>
  </v-row>

</template>

<style scoped>
.text-gray-900 {
  color: #111827;
}
</style>