<script setup>
import Button from "@/components/ui/Button.vue";

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/about" },
  { label: "SPEAKERS", to: "/speakers" },
  { label: "AGENDA", to: "/agenda" },
  { label: "SPONSOR", to: "/sponsor" },
  { label: "ATTEND", to: "/attend" },
  { label: "PARTNER", to: "/partner" },
  { label: "MORE", to: "/more" },
];
</script>

<template>
  <header class="nb">
    <div class="nbTop">
      <div class="site-container nbTop__wrap">
        <NuxtLink to="/" class="nbBrand" aria-label="Private Credit Plus home">
          <img
            src="/images/navbar/logo.png"
            alt="Private Credit Plus"
            class="nbBrand__logo"
            width="230"
            height="70"
          />
        </NuxtLink>

        <div class="nbMeta">
          <p class="nbMeta__date">23 – 24 June 2026</p>
          <p class="nbMeta__location">London, UK</p>
        </div>

        <div class="nbAction">
          <Button
            variant="accent"
            to="/register"
            class="w-full sm:w-auto sm:min-w-[220px]"
          >
            REGISTER NOW
          </Button>
        </div>
      </div>
    </div>

    <div class="nbBottom">
      <div class="site-container nbBottom__wrap">
        <nav class="nbNav" aria-label="Primary navigation">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.label"
            :to="link.to"
            class="nbNav__link"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>
    </div>
  </header>
</template>