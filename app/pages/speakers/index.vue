<script setup>
import ContactSignup from "~/components/shared/ContactSignup.vue";

useHead({
  title: "Speakers | Private Credit+",
  meta: [
    {
      name: "description",
      content: "Meet the speakers at Private Credit+.",
    },
  ],
});

const speakers = Array.from({ length: 16 }, (_, index) => ({
  id: index + 1,
  name: "H. E. Dr. Marai Hanif Alqassim",
  role: "Assistant Undersecretary of Economic Policies and Studies",
  company: "UAE Ministry of Economy and Tourism",
  image: "/images/speakers/speaker-1.png",
  logo: "/images/speakers/company-logo.png",
}));
</script>

<template>
  <main class="spkPage">
    <section class="spkListing">
      <div class="spkListing__overlay">
        <div class="spkListing__wrap site-container">
          <div class="spkListing__head">
            <h1 class="spkListing__title">SPEAKERS</h1>
          </div>

          <div class="spkGrid">
            <article
              v-for="speaker in speakers"
              :key="speaker.id"
              class="spkCard"
            >
              <div class="spkCard__imageWrap">
                <img
                  :src="speaker.image"
                  :alt="speaker.name"
                  class="spkCard__image"
                />
              </div>

              <div class="spkCard__body">
                <div class="spkCard__logoWrap">
                  <img
                    :src="speaker.logo"
                    :alt="`${speaker.company} logo`"
                    class="spkCard__logo"
                  />
                </div>

                <h3 class="spkCard__name">
                  {{ speaker.name }}
                </h3>

                <p class="spkCard__role">
                  {{ speaker.role }}
                </p>

                <p class="spkCard__company">
                  {{ speaker.company }}
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <ContactSignup />
  </main>
</template>