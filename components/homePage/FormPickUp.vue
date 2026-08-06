<template>
  <v-row class="py-8 py-sm-10 py-md-12 px-4 px-md-8" no-gutters>
    <v-col cols="12">
      <v-container style="max-width: 1280px" fluid>
        <v-row align="center" justify="space-between">
          <!-- Left: Text & Buttons -->
          <v-col cols="12" md="6" class="mb-8 mb-md-0">
            <div class="d-flex flex-column ga-4">
              <h1
                class="text-center text-gradient text-h5 text-md-h4 text-sm-h5 text-xs-h5 font-weight-bold text-gray-900"
              >
                Schedule Your Pick Up
              </h1>

              <!-- <p class="text-body-1 text-center" v-html="text.replace(/\n/g, '<br>')"></p> -->
              <p>
                OneDash picks up, professionally cleans, and delivers it back to
                your door.
              </p>
              <!-- Buttons -->
              <v-row class="mt-4">
                <v-col cols="12" md="6" class="mb-2 mb-md-0">
                  <v-btn
                    color="primary"
                    size="large"
                    block
                    @click="navigateTo('contact-us')"
                  >
                    Schedule Now
                  </v-btn>
                </v-col>
                <v-col
                  cols="12"
                  md="6"
                  class="d-flex justify-center align-center"
                >
                  <v-btn
                    variant="text"
                    class="text-primary"
                    block
                    @click="navigateTo('pricing')"
                  >
                    How much does it cost?
                  </v-btn>
                </v-col>
              </v-row>

              <!-- Features -->
              <div class="mt-8 feature-grid">
                <v-row class="g-4" no-gutters>
                  <v-col cols="6" class="mb-6 px-2">
                    <div class="feature-item">
                      <div class="feature-icon">
                        <v-icon size="22">mdi-shield-check-outline</v-icon>
                      </div>
                      <p class="feature-title">UV disinfected</p>
                    </div>
                  </v-col>
                  <v-col cols="6" class="mb-6 px-2">
                    <div class="feature-item">
                      <div class="feature-icon">
                        <v-icon size="22">mdi-washing-machine</v-icon>
                      </div>
                      <p class="feature-title">No mixing</p>
                    </div>
                  </v-col>
                  <v-col cols="6" class="mb-6 px-2">
                    <div class="feature-item">
                      <div class="feature-icon">
                        <v-icon size="22">mdi-palette-outline</v-icon>
                      </div>
                      <p class="feature-title">Color sorted</p>
                    </div>
                  </v-col>
                  <v-col cols="6" class="mb-6 px-2">
                    <div class="feature-item">
                      <div class="feature-icon">
                        <v-icon size="22">mdi-hand-coin-outline</v-icon>
                      </div>
                      <p class="feature-title">Pay on delivery</p>
                    </div>
                  </v-col>
                  <v-col cols="6" class="mb-6 px-2">
                    <div class="feature-item">
                      <div class="feature-icon">
                        <v-icon size="22">mdi-truck-delivery-outline</v-icon>
                      </div>
                      <p class="feature-title">
                        Free pickup and delivery from 5kg
                      </p>
                    </div>
                  </v-col>
                </v-row>
              </div>
            </div>
            <div>
              <v-btn
                variant="outlined"
                color="primary"
                size="large"
                rounded="pill"
                class="mt-6 support-btn"
                @click="navigateTo('contact-us')"
              >
                <v-icon start size="18">mdi-headset</v-icon>
                Need Support?
              </v-btn>
            </div>
          </v-col>

          <!-- Right: Banner -->
          <v-col cols="12" md="6" class="d-flex justify-center">
            <v-carousel
              :show-arrows="false"
              cycle
              height="auto"
              class="rounded-lg"
            >
              <v-carousel-item>
                <v-img
                  src="/banners/onedash-shirt.PNG"
                  contain
                  max-height="500"
                />
              </v-carousel-item>

              <v-carousel-item>
                <v-img
                  src="/banners/onedashbanner-machine.PNG"
                  contain
                  max-height="500"
                />
              </v-carousel-item>
            </v-carousel>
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

.feature-grid {
  max-width: 560px;
  width: 100%;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 14px;
}

.feature-icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(249, 115, 22, 0.1);
  color: #ea580c;
}

.feature-title {
  margin: 0;
  font-weight: 500;
  font-size: 0.98rem;
  color: #1e293b;
}

.support-btn {
  text-transform: none;
  font-weight: 600;
  letter-spacing: 0.2px;
  border-width: 1.5px;
  transition: all 0.25s ease;
}
.support-btn:hover {
  background: rgba(249, 115, 22, 0.08);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(249, 115, 22, 0.18);
}

.banner-carousel {
  width: 100%;
  max-width: 520px;
}
.banner-carousel :deep(.v-window__container),
.banner-carousel :deep(.v-carousel__item),
.banner-carousel :deep(.v-responsive__content) {
  height: 100% !important;
}

/* Responsive tweaks */
@media (max-width: 600px) {
  .feature-grid {
    max-width: 100%;
  }
  .feature-item {
    gap: 8px;
  }
  .feature-icon {
    width: 36px;
    height: 36px;
  }
  .feature-title {
    font-size: 0.82rem;
    line-height: 1.15;
  }
}

@media (max-width: 360px) {
  .feature-item {
    gap: 6px;
  }
  .feature-icon {
    width: 32px;
    height: 32px;
  }
  .feature-title {
    font-size: 0.76rem;
  }
}

@media (min-width: 601px) and (max-width: 960px) {
  .feature-icon {
    width: 42px;
    height: 42px;
  }
}

@media (min-width: 1264px) {
  .feature-icon {
    width: 48px;
    height: 48px;
  }
  .feature-title {
    font-size: 1.02rem;
  }
}
</style>
