<script setup>
import HomeHero from "~/components/home/Hero.vue";
import HomeNumbers from "~/components/home/Numbers.vue";
import HomeAbout from "~/components/home/About.vue";
import HomeSpeakers from "~/components/home/Speakers.vue";
import HomeInsightBand from "~/components/home/InsightBand.vue";
import HomeThemes from "~/components/home/Themes.vue";
import HomeWhoMeet from "~/components/home/WhoMeet.vue";
import HomeParticipants from "~/components/home/Participants.vue";
import HomeVenue from "~/components/home/Venue.vue";
import ContactSignup from "~/components/shared/ContactSignup.vue";

useHead({
  title: "Private Credit | Home",
  meta: [
    {
      name: "description",
      content: "Private Credit event homepage.",
    },
  ],
});
</script>

<template>
  <HomeHero />
  <HomeNumbers />
  <HomeAbout />
  <HomeSpeakers />
  <HomeInsightBand />
  <HomeThemes />
  <HomeWhoMeet />
  <HomeParticipants />
  <HomeVenue />
  <ContactSignup />
</template>