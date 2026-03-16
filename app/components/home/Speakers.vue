<script setup>
import Button from "@/components/ui/Button.vue";

const speakers = [
  {
    name: "H.E. Dr. Maria Hanif Alqassim",
    role: "Assistant Undersecretary of Economic Policies and Studies",
    company: "UAE Ministry of Economy and Tourism",
    image: "/images/home/home-person.webp",
    variant: "accent",
  },
  {
    name: "H.E. Dr. Maria Hanif Alqassim",
    role: "Assistant Undersecretary of Economic Policies and Studies",
    company: "UAE Ministry of Economy and Tourism",
    image: "/images/home/home-person.webp",
    variant: "primary",
  },
  {
    name: "H.E. Dr. Maria Hanif Alqassim",
    role: "Assistant Undersecretary of Economic Policies and Studies",
    company: "UAE Ministry of Economy and Tourism",
    image: "/images/home/home-person.webp",
    variant: "accent",
  },
  {
    name: "H.E. Dr. Maria Hanif Alqassim",
    role: "Assistant Undersecretary of Economic Policies and Studies",
    company: "UAE Ministry of Economy and Tourism",
    image: "/images/home/home-person.webp",
    variant: "primary",
  },
];
</script>

<template>
  <section class="hmSpeakers">
    <div class="hmSpeakers__overlay">
      <div class="site-container hmSpeakers__wrap">
        <div class="hmSpeakers__head">
          <h2 class="hmSpeakers__title">
            <span class="hmSpeakers__titleBlack">SPEAKER LINEUP</span>
            <span class="hmSpeakers__titleAccent">INCLUDES</span>
          </h2>
        </div>

        <div class="hmSpeakers__grid">
          <article
            v-for="speaker in speakers"
            :key="`${speaker.name}-${speaker.variant}`"
            class="hmSpeakerCard"
          >
            <div class="hmSpeakerCard__imageWrap">
              <img
                :src="speaker.image"
                :alt="speaker.name"
                class="hmSpeakerCard__image"
              />
            </div>

            <div
              :class="[
                'hmSpeakerCard__info',
                `hmSpeakerCard__info--${speaker.variant}`,
              ]"
            >
              <p class="hmSpeakerCard__name">
                {{ speaker.name }}
              </p>

              <div class="hmSpeakerCard__meta">
                <p v-if="speaker.role" class="hmSpeakerCard__role">
                  {{ speaker.role }}
                </p>

                <p v-if="speaker.company" class="hmSpeakerCard__company">
                  {{ speaker.company }}
                </p>
              </div>
            </div>
          </article>
        </div>

        <div class="hmSpeakers__actions">
          <Button
            variant="accent"
            to="/speakers"
            class="w-full sm:w-auto sm:min-w-[250px]"
          >
            See All Speakers
          </Button>

          <Button
            variant="primary"
            to="/tickets"
            class="w-full sm:w-auto sm:min-w-[250px]"
          >
            Book Your Tickets
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>