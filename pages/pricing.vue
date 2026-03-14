<template>
  <div class="py-12 bg-gray-100 min-h-screen">
    <div class="text-center mb-10">
      <h2 class="text-h4 font-weight-bold text-gray-900 mb-2 text-gradient">
        Pricing Services
      </h2>
      <p class="text-body-1 text-gray-700">Free pickup and delivery from 5kg</p>
    </div>
    <!-- {{ services }} -->
    <v-container fluid>
      <v-row justify="center">
        <v-col cols="10" sm="6" md="3" class="d-flex justify-center">
          <v-card
            class="pricing-card pa-8 elevation-3 rounded-lg transition-transform"
            style="width: 320px; position: relative"
          >
            <!-- Gradient badge -->
            <div class="badge">Next Day Delivery</div>
            <h3 class="text-h5 font-weight-bold text-center mb-4">Standard</h3>
            <div class="text-center mb-6">
              <div class="mb-4">
                <div class="text-subtitle-1 font-weight-medium mb-1">
                  Wash & Fold
                </div>
                <div class="text-h4 font-weight-bold text-primary">
                  1.5 <span class="text-body-1">$/kg</span>
                </div>
              </div>

              <div>
                <div class="text-subtitle-1 font-weight-medium mb-1">
                  Wash & Iron
                </div>
                <div class="text-h4 font-weight-bold text-primary">
                  2 <span class="text-body-1">$/kg</span>
                </div>
              </div>
            </div>

            <v-btn
              color="primary"
              block
              class="select-btn"
              @click="navigateTo('contact-us')"
            >
              Schedule Now
            </v-btn>
          </v-card>
        </v-col>
        <v-col cols="10" sm="6" md="3" class="d-flex justify-center">
          <v-card
            class="pricing-card pa-8 elevation-3 rounded-lg transition-transform"
            style="width: 320px; position: relative"
          >
            <!-- Gradient badge -->
            <div class="badge">Same Day Delivery</div>

            <h3 class="text-h5 font-weight-bold text-center mb-4">Express</h3>

            <div class="text-center mb-6">
              <div class="mb-4">
                <div class="text-subtitle-1 font-weight-medium mb-1">
                  Wash & Fold
                </div>
                <div class="text-h4 font-weight-bold text-primary">
                  2.5 <span class="text-body-1">$/kg</span>
                </div>
              </div>

              <div>
                <div class="text-subtitle-1 font-weight-medium mb-1">
                  Wash & Iron
                </div>
                <div class="text-h4 font-weight-bold text-primary">
                  3 <span class="text-body-1">$/kg</span>
                </div>
              </div>
            </div>

            <v-btn
              color="primary"
              block
              class="select-btn"
              @click="navigateTo('contact-us')"
            >
              Schedule Now
            </v-btn>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
useSeoMeta({
  title: "Affordable Laundry Services in Phnom Penh | OneDash Cambodia",
  ogTitle: "Affordable Laundry Services in Phnom Penh | OneDash Cambodia",
  description:
    "Explore OneDash Cambodia's affordable laundry pricing. Enjoy top-quality wash & fold and wash & iron services with free pickup and delivery in Phnom Penh.",
  ogDescription:
    "Find the best value for laundry services in Phnom Penh. View our clear pricing for wash & fold, wash & iron, and express services with free pickup and delivery.",
  ogImage: "https://onedashcambodia.com/logo/OneDash-Rec-Orange.jpeg",
  twitterCard: "summary_large_image",
});
</script>

<style scoped>
.pricing-card {
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.pricing-card:hover {
  transform: scale(1.05);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
}

.badge {
  position: absolute;
  rotate: 45deg;
  top: 38px;
  right: -2px;
  background: linear-gradient(135deg, #ff7e5f, #feb47b);
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.select-btn {
  background: linear-gradient(135deg, #ff7e5f, #feb47b);
  color: white;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: transform 0.3s ease;
}

.select-btn:hover {
  transform: scale(1.05);
}
</style>
