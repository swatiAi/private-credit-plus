<script setup>
const stats = [
  {
    icon: "mdi:account-group-outline",
    value: "300+",
    text: ["Senior Private", "Credit Decision", "Makers"],
    variant: "accent",
  },
  {
    icon: "mdi:bank-outline",
    value: "150+",
    text: ["LPs Focused", "On Private Credit", "Allocations"],
    variant: "primary",
  },
  {
    icon: "mdi:hubspot",
    value: "120+",
    text: ["GPs And Credit", "Platforms"],
    variant: "accent",
  },
  {
    icon: "mdi:bullhorn-outline",
    value: "70+",
    text: ["Expert Speakers", "And Thought", "Leaders"],
    variant: "primary",
  },
  {
    icon: "mdi:cash-multiple",
    value: "$1",
    text: ["Trillion+ AUM", "Represented"],
    variant: "accent",
  },
];
</script>

<template>
  <section class="hmNumSec">
    <div class="hmNumSec__overlay">
      <div class="site-container hmNumSec__wrap">
        <div class="hmNumSec__grid">
          <div class="hmNumSec__left">
            <h2 class="hmNumSec__title">
              <span class="hmNumSec__titleBlack">PRIVATE</span>
              <span class="hmNumSec__titleAccent">CREDIT+</span>
              <span class="hmNumSec__titleBlack">IN NUMBERS</span>
            </h2>
          </div>

          <div class="hmNumSec__right">
            <div
              v-for="item in stats"
              :key="`${item.value}-${item.text.join('-')}`"
              :class="['hmNumCard', `hmNumCard--${item.variant}`]"
            >
              <Icon :name="item.icon" class="hmNumCard__icon" />

              <h3 class="hmNumCard__value">
                {{ item.value }}
              </h3>

              <p class="hmNumCard__text">
                <span
                  v-for="line in item.text"
                  :key="line"
                  class="hmNumCard__line"
                >
                  {{ line }}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>