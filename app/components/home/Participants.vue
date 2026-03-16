<script setup>

const logos = [
  { src: "/images/home/adphc.png", alt: "Abu Dhabi Public Health Centre" },
  { src: "/images/home/dha.png", alt: "Dubai Health Authority" },
  { src: "/images/home/doh.png", alt: "Department of Health" },
  { src: "/images/home/gsk.png", alt: "GSK" },
  { src: "/images/home/dha.png", alt: "Dubai Health Authority" },
  { src: "/images/home/doh.png", alt: "Department of Health" },
  { src: "/images/home/gsk.png", alt: "GSK" },
  { src: "/images/home/ibm.png", alt: "IBM" },
  { src: "/images/home/cd.png", alt: "Curadigm Data" },
  { src: "/images/home/adphc.png", alt: "Abu Dhabi Public Health Centre" },
  { src: "/images/home/dha.png", alt: "Dubai Health Authority" },
  { src: "/images/home/doh.png", alt: "Department of Health" },
  { src: "/images/home/gsk.png", alt: "GSK" },
  { src: "/images/home/dha.png", alt: "Dubai Health Authority" },
  { src: "/images/home/doh.png", alt: "Department of Health" },
  { src: "/images/home/gsk.png", alt: "GSK" },
  { src: "/images/home/ibm.png", alt: "IBM" },
  { src: "/images/home/cd.png", alt: "Curadigm Data" },
];

const middleIndex = Math.ceil(logos.length / 2);
const firstRow = logos.slice(0, middleIndex);
const secondRow = logos.slice(middleIndex);
</script>

<template>
  <section class="hmParticipants">
    <div class="site-container hmParticipants__wrap">
      <div class="hmParticipants__head">
        <h2 class="hmParticipants__title">
          <span class="hmParticipants__titleBlack">KEY</span>
          <span class="hmParticipants__titleItalic">PARTICIPANTS</span>
        </h2>
      </div>

      <div class="hmParticipants__rows">
        <div class="hmParticipants__row">
          <div
            v-for="(logo, index) in firstRow"
            :key="`${logo.src}-${index}`"
            class="hmParticipants__card"
          >
            <img
              :src="logo.src"
              :alt="logo.alt"
              class="hmParticipants__logo"
            />
          </div>
        </div>

        <div class="hmParticipants__row">
          <div
            v-for="(logo, index) in secondRow"
            :key="`${logo.src}-${middleIndex + index}`"
            class="hmParticipants__card"
          >
            <img
              :src="logo.src"
              :alt="logo.alt"
              class="hmParticipants__logo"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>