<script setup>
import UiButton from "~/components/ui/Button.vue";

useHead({
  title: "Sponsor | Private Credit+",
  meta: [
    {
      name: "description",
      content:
        "Explore strategic sponsorship benefits and connect with the Private Credit+ team.",
    },
  ],
});

const benefits = [
  {
    number: "01",
    type: "lime",
    text: "Private Credit+ offers sponsors a uniquely targeted platform to engage with senior institutional capital at the most strategically significant moment in the private credit calendar, mid-year, when allocation decisions are being reviewed and H2 deployment plans are being set.",
  },
  {
    number: "02",
    type: "purple",
    text: "Connect with a highly curated audience of 300+ senior private credit professionals, including CIOs, heads of private credit, portfolio managers and institutional allocators from pension funds, sovereign wealth funds, insurers and family offices — the precise audience that shapes capital flows across the asset class.",
  },
  {
    number: "03",
    type: "lime",
    text: "With a 60% LP / 40% GP audience composition, Private Credit+ delivers unrivalled access to active institutional allocators at the moment they are most receptive to new ideas, partnerships and solutions. No other mid-year European event offers this concentration of LP seniority and buying intent.",
  },
  {
    number: "04",
    type: "purple",
    text: "Private Credit+ occupies a 10-week white space in the European conference calendar — free from the noise of Q1 and the competition of autumn. Your brand, messaging and thought leadership stand out in an environment where attendees are focused, senior and engaged.",
  },
  {
    number: "05",
    type: "lime",
    text: "Position your firm at the forefront of the private credit conversation through keynote slots, moderated panel participation, sponsored roundtables and branded content — giving your experts a credible, high-visibility platform in front of Europe’s most influential private credit community.",
  },
  {
    number: "06",
    type: "purple",
    text: "Go beyond logo placement. Work with our team to design a sponsorship package built around your specific commercial objectives, whether that means facilitated LP introductions, hosted working dinners, private briefings or targeted delegate meetings that generate real pipeline.",
  },
];
</script>

<template>
  <main class="spPage">
    <section class="spHero">
      <div class="spHero__grid">
        <div class="spHero__content">
          <div class="site-container spHero__contentInner">
            <h1 class="spHero__title">
              <span class="spHero__titleBlack">WHY</span>
              <span class="spHero__titleAccent">SPONSOR</span>
            </h1>

            <p class="spHero__text">
              Private Credit+ is a senior summit convening Europe's most
              influential institutional investors, private credit managers,
              banks and advisors for two intensive days in London. Positioned
              at the strategic mid-year juncture between the concentrated Q1
              conference cluster and the intensity of the autumn fundraising
              season, Private Credit+ provides institutional allocators with a
              dedicated moment to assess H1 portfolio performance, stress-test
              assumptions and recalibrate risk exposure, while offering
              managers and platforms a high-quality forum to refine their H2
              deployment thesis before capital markets shift into their busiest
              period.
            </p>
          </div>
        </div>

        <div class="spHero__media">
          <img
            src="/images/sponsor/sponsor-hero.webp"
            alt="Conference audience"
            class="spHero__image"
          />
        </div>
      </div>
    </section>

    <section class="spBenefits">
      <div class="spBenefits__wrap site-container">
        <div class="spBenefits__head">
         <h2 class="spBenefits__title">
            <span class="spBenefits__titleRow">
                <span class="spBenefits__titleBlack">STRATEGIC</span>
                <span class="spBenefits__titleAccent">BENEFITS</span>
            </span>

            <span class="spBenefits__titleRow">
                <span class="spBenefits__titleBlack">OF</span>
                <span class="spBenefits__titleAccent">SPONSORSHIP</span>
            </span>
            </h2>
        </div>

        <div class="spBenefits__grid">
          <article
            v-for="item in benefits"
            :key="item.number"
            :class="['spBenefitCard', `spBenefitCard--${item.type}`]"
          >
            <div class="spBenefitCard__number">{{ item.number }}</div>
            <p class="spBenefitCard__text">
              {{ item.text }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="spCta">
      <div class="spCta__wrap site-container">
        <div class="spCta__box">
          <h2 class="spCta__title">
            INTERESTED IN SPONSORING<br />
            PRIVATE CREDIT+ 2026?
          </h2>

          <p class="spCta__text">
            Contact our sponsorships team to discuss a tailored package
            aligned to your commercial objectives.
          </p>

          <div class="spCta__actions">
            <UiButton href="/partner" variant="accent" size="regular">
              BECOME A SPONSOR
            </UiButton>

            <UiButton href="/contact" variant="primary" size="regular">
              SCHEDULE CONSULTATION
            </UiButton>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>