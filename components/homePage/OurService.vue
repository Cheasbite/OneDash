<template>
  <div class="d-flex justify-center mb-6" id="laundry-pickup">
    <p
      class="text-h5 text-gradient text-md-h4 text-sm-h5 text-xs-h5 font-weight-bold text-gray-900"
      id="express-delivery"
    >
      How Our Laundry Service Works
    </p>
  </div>

  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="10">
        <v-row align="start" justify="center">
          <v-col
            cols="12"
            md="3"
            sm="6"
            xs="12"
            v-for="(service, index) in services"
            :key="index"
            class="service-col pa-4"
          >
            <!-- IMAGE -->
            <div class="icon-wrapper">
              <img :src="service.img" class="service-img" :alt="service.alt" />
            </div>

            <!-- TEXT BLOCK -->
            <div class="text-block">
              <p class="service-title">{{ service.title }}</p>
              <p class="service-text">{{ service.text }}</p>
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
const services = [
  {
    img: "/our_services/9.png",
    alt: "Book a collection",
    title: "Book a collection",
    text: "Just send us your location either on WhatsApp, Telegram, or Messenger, our team will arrange the driver for you.",
  },
  {
    img: "/our_services/onedash=bike.jpg",
    alt: "Our driver collects",
    title: "Our driver collects",
    text: "We'll collect the laundry directly from you or the hotel receptionist.",
  },
  {
    img: "/our_services/onedash-machine.PNG",
    alt: "Our team cleans",
    title: "Our team cleans",
    text: "Your laundry is taken care of and cleaned by professional cleaners.",
  },
  {
    img: "/banners/onedash-shirt.PNG",
    alt: "Our driver delivers",
    title: "Our driver delivers",
    text: "We can leave the fresh-laundry at the reception for you. Or you can pickup from our driver directly.",
  },
];
</script>

<style scoped>
/* Wrapper */
.service-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-bottom: 24px;
}

/* Circle image */
.service-img {
  width: 160px;
  height: 160px;
  object-fit: cover;
  border-radius: 50%;
  margin-bottom: 12px;
}

/* Title under image */
.service-title {
  font-weight: bold;
  font-size: 18px;
  margin-bottom: 8px;
}

/* Body text */
.service-text {
  font-size: 15px;
  color: #444;
  line-height: 1.6;
}

/* Perfect mobile scaling */
@media (max-width: 600px) {
  .service-img {
    width: 120px;
    height: 120px;
  }

  .service-title {
    font-size: 16px;
  }

  .service-text {
    font-size: 14px;
  }
}
</style>
