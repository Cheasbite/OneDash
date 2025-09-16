<template>
  <div class="mb-6" style="max-width: 1200px; margin: auto;">
    <!-- Title -->
    <div class="d-flex justify-center mt-6 mb-4">
      <p class="text-h5 text-gradient text-md-h4 text-sm-h5 text-xs-h5 font-weight-bold text-gray-900 text-center">
        Our Customers Love Us
      </p>
    </div>

    <!-- Testimonial Cards (3 shown) -->
    <v-container>
      <v-row justify="center" align="stretch">
        <v-col
            v-for="(t, idx) in testimonials.slice(0, 3)"
            :key="idx"
            cols="12"
            md="4"
            class="d-flex px-4"
        >
          <v-card
              class="pa-4 mx-auto d-flex flex-column justify-space-between"
              elevation="2"
              rounded="lg"
              style="height: 100%; width: 100%; max-width: 320px;"
          >
            <!-- Rating -->
            <div>
              <v-icon
                  v-for="n in 5"
                  :key="n"
                  :color="n <= t.rating ? 'amber darken-2' : 'grey lighten-1'"
                  size="20"
              >
                mdi-star
              </v-icon>
            </div>

            <!-- Message -->
            <p class="text-body-1 my-4" style="flex-grow: 1; min-height: 100px;">
              {{ t.message }}
            </p>

            <!-- Avatar & name -->
            <div class="d-flex align-center mt-4">
              <v-avatar size="40" class="mr-3">
                <v-img :src="t.image" alt="user avatar" cover/>
              </v-avatar>
              <div>
                <strong>{{ t.name }}</strong>, {{ t.country }}
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
const testimonials = [
  {
    name: 'Jordan',
    country: 'USA',
    image: '/profiles/female_profile.jpg',
    rating: 5,
    message: `This service is ridiculously amazing. Being a digital nomad that doesn't have to worry about washing clothes, it gives me more time to see Phnom Penh and also have more time to focus on work.`
  },
  {
    name: 'Sophea',
    country: 'Cambodia',
    image: '/profiles/female_profile.jpg',
    rating: 5,
    message: `OneDash saved my weekends! I can finally rest while my clothes are picked up and returned fresh. Highly recommend to busy professional.`
  },
  {
    name: 'Lina',
    country: 'Cambodia',
    image: '/profiles/female_profile.jpg',
    rating: 4,
    message: `Super convenient and professional. My clothes always come back smelling amazing and folded perfectly.`
  },
  {
    name: 'Alex',
    country: 'UK',
    image: '/profiles/female_profile.jpg',
    rating: 5,
    message: `This service works like magic. Even my gym clothes are spotless! Great for frequent travelers.`
  },
  {
    name: 'Mina',
    country: 'Japan',
    image: '/profiles/female_profile.jpg',
    rating: 5,
    message: `Clean, fast, and reliable. The OneDash team is super friendly and the quality is top-notch.`
  }
]
</script>

<style scoped>
.text-body-1 {
  font-size: 15px;
  color: #444;
}
</style>
