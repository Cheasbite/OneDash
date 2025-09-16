<template>
  <div class="mb-6" style="max-width: 1280px; margin: auto" id="frequently-questions">
    <!-- Title -->
    <div class="d-flex justify-center mt-10 mb-6">
      <p class="text-h5 text-gradient text-md-h4 font-weight-bold text-gray-900 text-center">
        Frequently Asked Questions
      </p>
    </div>

    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="10" lg="6" sm="12">
          <v-expansion-panels variant="accordion">
            <v-expansion-panel
              v-for="(item, i) in displayedItems"
              :key="item.id"
              :text="item.answer"
              :title="item.id + '. ' + item.question"
            ></v-expansion-panel>
          </v-expansion-panels>
          <!-- Show/Hide Button -->
          <div class="text-center mt-6">
            <v-btn variant="text" color="primary" @click="toggleShowAll">
              {{ showAll ? 'View Less FAQs' : 'View All FAQs' }}
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const showAll = ref(false)

const items = [
  {
    id: 1,
    question: "What is your turnaround time?",
    answer: "We offer two convenient service options: Express service with a 4-hour turnaround, and Standard service with next-day delivery where you can choose your preferred time slot."
  },
  {
    id: 2,
    question: "How can you guarantee no lost items?",
    answer: "Every item getting into our cleaning warehouse has to go through the scanning camera piece by piece. And we don’t wash your laundry mix with others and never hang it infront of the street, we use drying machine (cold-dry)."
  },
  {
    id: 3,
    question: "Which payment methods do you accept?",
    answer: "Currently, we are able to accept cash and local bank(ABA) payments only. Just pay the driver or receptionist when you pick up your laundry – easy as that!"
  },
  {
    id: 4,
    question: "When do I need to pay?",
    answer: "You are welcome to pay on delivery, however if you pay cash, please prepare the exact change for our driver or receptionist as we do not carry change."
  },
  {
    id: 5,
    question: "Do I have to be around for collection and delivery?",
    answer: "We're able to collect from your hotel/hostel/guest house reception or security. Just let them know we're coming to pick it up."
  },
  {
    id: 6,
    question: "What temperature do you wash at?",
    answer: "We wash everything at 30 degrees Celsius except white clothes, we separate it from the rest (special treatment) to keep it clean and new."
  },
  {
    id: 7, 
    question: "What are your opening hours?", 
    answer: "We're open 7 days a week from 11 a.m. - 7 p.m."
  },
  {
    id: 8,
    question: "Do I need to weigh my laundry?",
    answer: "No, we just ask for a weight estimate to give you an instant quote. We'll weigh everything when we collect your laundry."
  },
  {
    id: 9,
    question: "How is my laundry dried?",
    answer: "Your laundry will be machine dried at a low temperature."
  },
  {
    id: 10,
    question: "Do I need to sort my clothes into colours and whites?",
    answer: "We'll do that for you, don't worry! Just put everything you want washed in the bag."
  },
]

const displayedItems = computed(() => showAll.value ? items : items.slice(0, 4))

function toggleShowAll() {
  showAll.value = !showAll.value
}
</script>