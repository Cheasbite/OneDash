<template>
  <div class="pricing-page">
    <v-container class="pricing-container py-12 py-md-16">
      <div class="text-center mb-10 mb-md-12">
        <h1 class="pricing-heading">Laundry Price List</h1>
        <div class="heading-underline mx-auto"></div>
      </div>

      <div class="delivery-banner mb-10 mb-md-14">
        <div class="delivery-icon-wrap">
          <v-icon icon="mdi-truck-fast-outline" size="46" color="white" />
        </div>
        <div class="delivery-copy">
          <div class="delivery-title">
            Free Pickup &amp; Delivery on Orders of 5 kg or More
          </div>
          <div class="delivery-subtitle">
            Orders below 5 kg: $2 delivery fee ( $1 pickup + $1 delivery )
          </div>
        </div>
      </div>

      <div class="pricing-grid">
        <v-card
          v-for="plan in plans"
          :key="plan.name"
          class="pricing-card pa-6 pa-md-8"
          elevation="0"
        >
          <h2 class="pricing-plan-title text-center">{{ plan.name }}</h2>
          <div class="turnaround-pill mx-auto">{{ plan.turnaround }}</div>

          <div class="price-list">
            <div
              v-for="(item, index) in plan.items"
              :key="item.service"
              class="price-row"
              :class="{ 'price-row--last': index === plan.items.length - 1 }"
            >
              <span class="price-service">{{ item.service }}</span>
              <span class="price-value">
                ${{ item.price }}
                <span class="price-unit">/kg</span>
              </span>
            </div>
          </div>

          <v-btn
            color="primary"
            block
            class="select-btn mt-8"
            @click="navigateTo('contact-us')"
          >
            Schedule Now
          </v-btn>
        </v-card>
      </div>

      <div class="price-note d-flex align-center justify-center mt-8 mt-md-10">
        <v-icon
          icon="mdi-information-outline"
          color="primary"
          size="26"
          class="mr-4"
        />
        <span class="note-divider mr-4" aria-hidden="true"></span>
        <span>Prices are per kilogram (kg).</span>
      </div>
    </v-container>
  </div>
</template>

<script setup>
const plans = [
  {
    name: "Standard",
    turnaround: "24-Hour Turnaround",
    items: [
      { service: "Wash & Fold", price: "1.50" },
      { service: "Wash & Iron", price: "2.00" },
      { service: "Ironing Only", price: "1.75" },
    ],
  },
  {
    name: "Express",
    turnaround: "4-Hour Turnaround",
    items: [
      { service: "Wash & Fold", price: "2.50" },
      { service: "Wash & Iron", price: "3.00" },
      { service: "Ironing Only", price: "2.25" },
    ],
  },
];

useSeoMeta({
  title: "Affordable Laundry Services in Phnom Penh | OneDash Cambodia",
  ogTitle: "Affordable Laundry Services in Phnom Penh | OneDash Cambodia",
  description:
    "Explore OneDash Cambodia's affordable laundry pricing. Wash & Fold from $1.50/kg, Wash & Iron from $2.00/kg, and Ironing Only from $1.75/kg, with free pickup and delivery on orders of 5 kg or more in Phnom Penh.",
  ogDescription:
    "View OneDash Cambodia's laundry price list for Standard and Express services, including Wash & Fold, Wash & Iron, and Ironing Only. Free pickup and delivery on orders of 5 kg or more.",
  ogImage: "https://onedashcambodia.com/logo/OneDash-Rec-Orange.jpeg",
  twitterCard: "summary_large_image",
});
</script>

<style scoped>
.pricing-page {
  background: #ffffff;
}

.pricing-container {
  max-width: 1120px;
}

.pricing-heading {
  margin: 0;
  color: #14152f;
  font-size: clamp(2.15rem, 5vw, 3.4rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.02em;
}

.heading-underline {
  width: 122px;
  height: 6px;
  margin-top: 20px;
  border-radius: 999px;
  background: linear-gradient(90deg, #ff8a1f 0%, #ff5a00 100%);
}

.delivery-banner {
  display: flex;
  align-items: stretch;
  width: 100%;
  max-width: 980px;
  margin-inline: auto;
  overflow: hidden;
  border: 1px solid #ffe1cc;
  border-radius: 999px;
  background: linear-gradient(90deg, #fff0e4 0%, #fff6ee 100%);
  box-shadow: 0 12px 30px rgba(255, 105, 13, 0.08);
}

.delivery-icon-wrap {
  display: flex;
  flex: 0 0 152px;
  align-items: center;
  justify-content: center;
  min-height: 96px;
  margin: 6px;
  border-radius: 999px 28px 28px 999px;
  background: linear-gradient(135deg, #ff9d21 0%, #ff690d 58%, #f24b00 100%);
}

.delivery-copy {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 20px 34px 20px 28px;
  text-align: left;
}

.delivery-copy::before {
  content: "";
  position: absolute;
  top: 18%;
  bottom: 18%;
  left: 0;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(
    180deg,
    rgba(255, 165, 102, 0.4),
    #ff690d,
    rgba(255, 165, 102, 0.4)
  );
}

.delivery-title {
  color: #14152f;
  font-size: clamp(1rem, 2vw, 1.32rem);
  font-weight: 700;
  line-height: 1.3;
}

.delivery-subtitle {
  margin-top: 6px;
  color: #5f5f6f;
  font-size: clamp(0.84rem, 1.4vw, 1.02rem);
  line-height: 1.45;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 440px));
  justify-content: center;
  gap: 28px;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
}

.pricing-card {
  width: 100%;
  border: 1px solid #f1f1f4;
  border-radius: 26px !important;
  background: #ffffff;
  box-shadow:
    0 18px 45px rgba(17, 24, 39, 0.08),
    0 2px 8px rgba(17, 24, 39, 0.04) !important;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.pricing-card:hover {
  transform: translateY(-4px);
  box-shadow:
    0 24px 55px rgba(17, 24, 39, 0.11),
    0 4px 12px rgba(17, 24, 39, 0.05) !important;
}

.pricing-plan-title {
  margin: 0 0 20px;
  color: #14152f;
  font-size: clamp(2rem, 4vw, 2.65rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.turnaround-pill {
  width: fit-content;
  padding: 10px 28px;
  border-radius: 999px;
  background: linear-gradient(135deg, #ff9618 0%, #ff690d 62%, #f24e00 100%);
  color: #ffffff;
  font-size: clamp(0.92rem, 2vw, 1.1rem);
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  box-shadow: 0 8px 18px rgba(255, 105, 13, 0.25);
}

.price-list {
  margin-top: 30px;
}

.price-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid #ececf1;
}

.price-row--last {
  border-bottom: none;
}

.price-service {
  color: #1e1e2d;
  font-size: clamp(1.05rem, 2.2vw, 1.32rem);
  font-weight: 500;
  line-height: 1.3;
}

.price-value {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  color: #ff690d;
  font-size: clamp(1.5rem, 3vw, 1.95rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.price-unit {
  color: #9a9aa7;
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0;
}

.select-btn {
  height: 52px !important;
  border-radius: 999px !important;
  background: linear-gradient(135deg, #ff8a1f 0%, #ff5c00 100%) !important;
  color: #ffffff !important;
  font-weight: 700;
  letter-spacing: 0.2px;
  text-transform: none;
  box-shadow: 0 10px 22px rgba(255, 105, 13, 0.25) !important;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.select-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 26px rgba(255, 105, 13, 0.32) !important;
}

.price-note {
  color: #3f3f4e;
  font-size: clamp(0.9rem, 1.8vw, 1.05rem);
  font-weight: 500;
  line-height: 1.4;
}

.note-divider {
  display: inline-block;
  width: 1px;
  height: 30px;
  background: #d9d9e3;
}

@media (max-width: 959.98px) {
  .pricing-grid {
    grid-template-columns: minmax(0, 440px);
    gap: 24px;
  }
}

@media (max-width: 600px) {
  .delivery-banner {
    border-radius: 28px;
  }

  .delivery-icon-wrap {
    flex: 0 0 84px;
    min-height: 82px;
    margin: 5px;
    border-radius: 999px 22px 22px 999px;
  }

  .delivery-copy {
    padding: 14px 16px 14px 18px;
  }

  .delivery-title {
    font-size: 0.95rem;
  }

  .delivery-subtitle {
    font-size: 0.78rem;
  }

  .turnaround-pill {
    padding: 9px 22px;
    font-size: 0.9rem;
  }

  .price-row {
    padding: 16px 0;
  }
}
</style>

