<template>
  <div class="mb-12" style="max-width: 1200px; margin: auto;">
    <!-- Title -->
    <div class="d-flex justify-center mt-10 mb-8">
      <h2 class="text-h4 text-center font-weight-bold text-gray-900  text-gradient">
        About Us
      </h2>
    </div>
    <v-container>
      <v-row cols="12" class="d-flex justify-center mb-8">
        <v-col cols="12" md="12" sm="12">
            <v-img
              src="/cities/phnom_penh/4.jpg"
              cover
              min-height="350px"
              width="100%"
              class="rounded-lg box-shadow"
            />
        </v-col>
      </v-row>
    </v-container>


    <v-container>
      <!-- First row: text left, image right -->
      <v-row justify="center" class="mb-12"  id="reinventing">
        <v-col cols="12" md="6">
          <h3 class="text-h4 text-left font-weight-bold text-gray-900 mb-4  text-gradient">
            Reinventing the laundry service in Cambodia
          </h3>
          <div class="text-body-1" style="line-height: 1.8; font-size: 1.1rem">
            {{ reinventing }}
          </div>

        </v-col>
        <v-col cols="12" md="6" class="d-flex justify-center">
          <v-img
            src="/about_us/about_us-3.jpg"
            alt="CEO Image"
            cover
            height="auto"
            width="100%"
            class="rounded-lg box-shadow"
          />
        </v-col>
      </v-row>

      <!-- Second row: image left, text right -->
      <v-row justify="center" class="mb-12" id="transformation">
        <v-col cols="12" md="6" class="d-flex justify-center">
          <v-img
            src="/about_us/about_us-2.jpg"
            alt="CEO Image"
            cover
            height="auto"
            width="100%"
            class="rounded-lg box-shadow"
          />
        </v-col>

        <v-col cols="12" md="6">
          <h3 class="text-h4 text-left font-weight-bold text-gray-900 mb-4  text-gradient">
            Tranformation
          </h3>
          <div class="text-body-1" style="line-height: 1.8; font-size: 1.1rem; ">
            {{ tranformation1 }} <br> <br>
            {{ tranformation2 }}
          </div>
        </v-col>
      </v-row>
      <div class="d-flex justify-center mt-20 mb-15">
        <h2 class="text-h4 text-center font-weight-bold text-gray-900  text-gradient">
          OneDash x Hope for the Silent Voices
        </h2>
      </div>
  
      <!-- third row: OneDash x Hope for the Silent Voices-->
      <v-row justify="center" class="mb-12" id="transformation">
        <v-col cols="12" md="6">
          <h3 class="text-h4 text-left font-weight-bold text-gray-900 mb-4  text-gradient">
            OneDash Supports Hope for the Silent Voices
          </h3>
          <div class="text-body-1" style="line-height: 1.8; font-size: 1.1rem; ">
            {{ hope1 }} 
          </div>
        </v-col>
        <v-col cols="12" md="6" class="d-flex justify-center">
          <v-img
            src="/about_us/Onedash_Hope.jpeg"
            alt="CEO Image"
            cover
            height="auto"
            width="100%"
            class="rounded-lg box-shadow"
          />
        </v-col>
      </v-row>
      <!-- 4. -->
      <v-row justify="center" class="mb-12" id="transformation">
<v-col cols="12" md="6" class="d-flex justify-center">
  <div class="carousel-wrapper">
    <v-carousel
      class="custom-carousel"
      show-arrows="hover"
      hide-delimiter-background
      delimiter-icon="mdi-circle"
      cycle
      interval="2500"
      transition="fade-transition"
    >
      <v-carousel-item
        v-for="(img, i) in [
          '/about_us/hope1.jpg',
          '/about_us/hope2.jpg',
          '/about_us/hope3.jpg',
          '/about_us/hope4.jpg',
        ]"
        :key="i"
      >
        <v-img
          :src="img"
          cover
          class="carousel-image"
        />
      </v-carousel-item>
    </v-carousel>
  </div>
</v-col>


        <v-col cols="12" md="6" >
          <h3 class="text-h4 text-left font-weight-bold text-gray-900 mb-4  text-gradient">
            Extending Care Beyond Laundry Services
          </h3>
          <div class="text-body-1" style="line-height: 1.8; font-size: 1.1rem; ">
            {{ hope2 }} 
          </div>
        </v-col>
      </v-row>
      <!-- 5. -->
      <v-row justify="center" class="mb-12" id="transformation">
        <v-col cols="12" md="6" >
          <h3 class="text-h4 text-left font-weight-bold text-gray-900 mb-4  text-gradient">
            Building a Future Through Collaboration
          </h3>
          <div class="text-body-1" style="line-height: 1.8; font-size: 1.1rem; ">
            {{ hope3 }} 
          </div>
        </v-col>
        <v-col cols="12" md="6" class="d-flex justify-center">
          <v-img
            src="/about_us/hope1.jpg"
            alt="CEO Image"
            cover
            height="auto"
            width="100%"
            class="rounded-lg box-shadow"
          />
          </v-col>
        </v-row>
    </v-container>
  </div>
</template>

<script setup>
// import { useSeoMeta } from '#app';

const reinventing = "Our Founder and CEO, Damrong, had always been a loyal user of laundry services in Phnom Penh, but over time, he grew increasingly frustrated with the industry\'s shortcomings. Clothes were often mixed with others, there was no color sorting, drying methods were unhygienic, and customer service was inconsistent. To top it off, most services didn’t even offer pickup or delivery. Damrong knew there had to be a better way."

const tranformation1 = "In 2024, he decided to join the most prestigious business model competition in Cambodia with his business idea called OneDash and won the prize to bring it to reality."
const tranformation2 = "OneDash is the true definition of convenience when it comes to laundry service. We offer high-quality and reliable laundry service. We guarantee no lost items, never mix your clothes with others, sort the color for you, no upfront payment needed, and free pickup and delivery service. We pickup the laundry in front of your door, professionally clean it, and deliver it back to you according to your convenience."
const hope1 = "OneDash is proud to announce our recent collaboration with Hope for the Silent Voices, a Cambodian NGO dedicated to protecting vulnerable children from exploitation. In line with our commitment to giving back to the community, we had the privilege of providing complimentary laundry services for donated clothes intended for at-risk and vulnerable children. This initiative aimed to offer comfort and support, ensuring these young individuals receive clean and fresh clothing as part of the holistic care provided by Hope for the Silent Voices."
const hope2 = "This partnership reflects OneDash's core values, extending beyond providing high-quality laundry and delivery services. We believe in leveraging our resources to make a tangible difference in the lives of those who need it most. By assisting Hope for the Silent Voices, we contribute to their vital mission of safeguarding children and rekindling lost dreams, truly being a \"voice for the vulnerable.\" It was an honor to support an organization that passionately works to create a safer and brighter future for Cambodian youth."
const hope3 = "We extend our heartfelt gratitude to Hope for the Silent Voices for allowing us to be a part of their incredible work. This collaboration underscores our dedication to community engagement and highlights the positive impact that businesses can have when they actively support non-profit organizations. OneDash remains committed to seeking out opportunities to uplift and empower communities, and we look forward to future initiatives that align with our vision of service and social responsibility."
useSeoMeta({
  title: 'About Us | OneDash Cambodia',
  ogTitle: 'About Us | OneDash Cambodia',
  description: 'Learn about OneDash Cambodia, a leader in providing affordable laundry services with pickup and delivery. Discover how we reinvented laundry services for Phnom Penh.',
  ogDescription: 'OneDash Cambodia was founded with a mission to reinvent laundry services in Phnom Penh. Read about our journey and commitment to delivering high-quality, reliable laundry services.',
  keywords: 'OneDash Cambodia, laundry services, Phnom Penh, laundry pickup and delivery, affordable laundry, wash and fold, wash and iron, free delivery',
  ogImage: 'https://onedashcambodia.com/logo/OneDash-Rec-Orange.jpeg', // Image for social sharing
  // twitterCard: 'summary_large_image',
  // twitterSite: '@OneDashCambodia', // Add Twitter handle if available
  // twitterCreator: '@OneDashCambodia', // Optional - Use the business's or page creator's Twitter handle
});

</script>
  
<style scoped>
.box-shadow {
  box-shadow: 4px 4px 8px rgba(0, 0, 0, 0.2);
}
.carousel-wrapper {
  width: 100%;
  max-width: 100%;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  position: relative;
}

.custom-carousel {
  height: 300px;
}

.carousel-image {
  height: 100%;
  width: 100%;
}

@media (max-width: 768px) {
  .custom-carousel {
    height: 220px !important;
  }
}


</style>