<script setup>
import Button from "@/components/ui/Button.vue";
</script>

<template>
  <section class="heroSec">
    <div class="site-container heroSec__wrap">
      <div class="heroSec__content">
        <h1 class="heroSec__title">
          <span class="heroSec__titleLine heroSec__titleLine--white">
            TURN MID-YEAR
          </span>

          <span class="heroSec__titleLine heroSec__titleLine--accent">
            INSIGHTS INTO STRATEGIC
          </span>

          <span class="heroSec__titleLine heroSec__titleLine--white">
            ADVANTAGE
          </span>
        </h1>

        <div class="heroSec__actions">
          <Button
            variant="accent"
            to="/tickets"
            class="w-full sm:w-auto sm:min-w-[260px] lg:min-w-[300px]"
          >
            Book Your Ticket
          </Button>

          <Button
            variant="primary"
            to="/sponsor"
            class="w-full sm:w-auto sm:min-w-[260px] lg:min-w-[300px]"
          >
            Become A Sponsor
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>