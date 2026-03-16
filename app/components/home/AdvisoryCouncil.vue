<script setup>
import Button from "@/components/ui/Button.vue";

const councilMembers = [
  {
    name: "H.E. Dr. Maria Hanif Alqassim",
    role: "Assistant Undersecretary of Economic Policies and Studies",
    company: "UAE Ministry of Economy and Tourism",
    image: "/images/home/home-person.webp",
  },
  {
    name: "H.E. Dr. Maria Hanif Alqassim",
    role: "Assistant Undersecretary of Economic Policies and Studies",
    company: "UAE Ministry of Economy and Tourism",
    image: "/images/home/home-person.webp",
  },
  {
    name: "H.E. Dr. Maria Hanif Alqassim",
    role: "Assistant Undersecretary of Economic Policies and Studies",
    company: "UAE Ministry of Economy and Tourism",
    image: "/images/home/home-person.webp",
  },
  {
    name: "H.E. Dr. Maria Hanif Alqassim",
    role: "Assistant Undersecretary of Economic Policies and Studies",
    company: "UAE Ministry of Economy and Tourism",
    image: "/images/home/home-person.webp",
  },
];
</script>

<template>
  <section class="hmCouncil">
    <div class="site-container hmCouncil__wrap">
      <div class="hmCouncil__head">
        <h2 class="hmCouncil__title">
          <span class="hmCouncil__titleAccent">PRIVATE CREDIT</span>
          <span class="hmCouncil__titleWhite">ADVISORY COUNCIL</span>
        </h2>
      </div>

      <div class="hmCouncil__grid">
        <article
          v-for="member in councilMembers"
          :key="`${member.name}-${member.role}`"
          class="hmCouncilCard"
        >
          <img
            :src="member.image"
            :alt="member.name"
            class="hmCouncilCard__image"
          />

          <div class="hmCouncilCard__overlay"></div>

          <div class="hmCouncilCard__content">
            <h3 class="hmCouncilCard__name">
              {{ member.name }}
            </h3>

            <p class="hmCouncilCard__role">
              {{ member.role }}
            </p>

            <p class="hmCouncilCard__company">
              {{ member.company }}
            </p>

            <span class="hmCouncilCard__line"></span>
          </div>
        </article>
      </div>

      <div class="hmCouncil__actions">
        <Button
          variant="accent"
          to="/tickets"
          class="w-full sm:w-auto sm:min-w-[270px]"
        >
          BOOK YOUR TICKETS
        </Button>
      </div>
    </div>
  </section>
</template>