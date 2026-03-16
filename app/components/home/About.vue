<script setup>
import Button from "@/components/ui/Button.vue";
</script>

<template>
  <section class="hmAbout">
    <div class="hmAbout__left">
      <div class="hmAbout__vector"></div>
      <div class="hmAbout__glow"></div>

      <div class="hmAbout__content">
        <h2 class="hmAbout__title">
          <span class="hmAbout__titleLine hmAbout__titleLine--accent">ABOUT</span>
          <span class="hmAbout__titleLine hmAbout__titleLine--accent">
            PRIVATE CREDIT+
          </span>
        </h2>

        <h3 class="hmAbout__subtitle">
          Europe's premier mid-year<br />
          private credit checkpoint
        </h3>

        <div class="hmAbout__text">
          <p>
            Private Credit+ is a senior, curated conference bringing together
            Europe’s most active institutional investors, private credit managers,
            banks and advisors for two focused days in London. Timed in the strategic
            mid-year meeting place between the crowded Q1 cluster and the busy autumn
            fundraising season, it gives LPs the moment to benchmark H1 portfolio
            performance and GPs the platform to sharpen their H2 deployment thesis,
            before the market accelerates into autumn.
          </p>

          <p>
            Built around a 60% LP / 40% GP mix, Private Credit+ goes well beyond
            sponsor-backed direct lending to cover the full spectrum of private credit:
            asset-backed finance, real estate credit, infrastructure debt, special
            situations, operating models and risk infrastructure. Through curated
            roundtables, closed-door LP discussions and structured networking, it
            puts the right decision-makers in the same room at exactly the right
            moment in the year.
          </p>

          <p>
            Over two days in London, senior investors and managers will unpack macro
            conditions, re-pricing, risk migration and where capital is actually being
            put to work across direct lending, asset-backed finance, special situations
            and opportunistic credit.
          </p>
        </div>

        <div class="hmAbout__actions">
          <Button
            variant="accent"
            to="/about"
            class="w-full sm:w-auto sm:min-w-[268px]"
          >
            Learn More
          </Button>

          <Button
            variant="primary"
            to="/tickets"
            class="w-full sm:w-auto sm:min-w-[318px]"
          >
            Book Your Tickets
          </Button>
        </div>
      </div>
    </div>

    <div class="hmAbout__right">
      <img
        src="/images/home/about-image.webp"
        alt="Private Credit conference panel discussion"
        class="hmAbout__image"
      />
    </div>
  </section>
</template>