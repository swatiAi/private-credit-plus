<script setup>
import UiButton from "~/components/ui/Button.vue";

useHead({
  title: "About | Private Credit+",
  meta: [
    {
      name: "description",
      content: "Learn more about the Private Credit+ Forum.",
    },
  ],
});

const cards = [
  {
    title: "CONFERENCE",
    img: "/images/about/conference.webp",
    type: "lime",
    href: "/conference",
  },
  {
    title: "EXHIBITION",
    img: "/images/about/conference.webp",
    type: "purple",
    href: "/exhibition",
  },
];
</script>

<template>
  <main class="aboutPage">
    <!-- HERO -->

    <section class="abHero">
      <img src="/images/about/about-hero.webp" alt="Private Credit audience" class="abHero__img" />
    </section>

    <!-- INTRO -->

    <section class="abIntro">
      <div class="abIntro__overlay">
        <div class="abIntro__wrap site-container">
          <div class="abIntro__content">

            <h1 class="abIntro__title">
              WHAT IS
              <span class="abIntro__accent">PRIVATE CREDIT+</span>
              FORUM?
            </h1>

            <div class="abIntro__text">
              <p>
                Private Credit+ is a senior summit convening Europe's most influential institutional investors, private
                credit managers, banks and advisors for two intensive days in London. Positioned at the strategic
                mid-year juncture between the concentrated Q1 conference cluster and the intensity of the autumn
                fundraising season, Private Credit+ provides institutional allocators with a dedicated moment to assess
                H1 portfolio performance, stress-test assumptions and recalibrate risk exposure, while offering managers
                and platforms a high-quality forum to refine their H2 deployment thesis before capital markets shift
                into their busiest period. 
              </p>

              <p>
                Private Credit+ takes a broader view of the asset class where Content and conversation extend well
                beyond sponsor-backed direct lending to encompass the full private credit spectrum; asset-backed
                finance, real estate credit, infrastructure debt, special situations, opportunistic strategies,
                operating models and risk infrastructure. This breadth ensures that senior
                decision-makers, whether allocating capital, managing portfolios or building platforms, engage with the
                complete opportunity set rather than a narrow slice of the market. 
              </p>

              <p>
                Over two days, attendees will move through keynotes, closed-door roundtables and structured LP-GP
                discussions that cut to the heart of where private credit stands at mid-year; macro conditions and their
                impact on deal flow, re-pricing dynamics across strategies, risk migration within existing portfolios,
                and where the most compelling capital deployment opportunities lie heading into H2. Private Credit+ is
                where insight becomes action and where the right conversations happen at exactly the right moment in the
                year. 
              </p>
            </div>

            <!-- BUTTONS -->

            <div class="abIntro__buttons">

              <UiButton href="/attend" variant="accent" size="regular">
                BOOK TICKETS NOW
              </UiButton>

              <UiButton href="/brochure" variant="primary" size="regular">
                REQUEST BROCHURE
              </UiButton>

            </div>
          </div>

          <!-- CARDS -->

          <div class="abCards">
            <NuxtLink v-for="card in cards" :key="card.title" :to="card.href"
              :class="['abCard', `abCard--${card.type}`]">
              <div class="abCard__imageWrap">
                <img :src="card.img" :alt="card.title" class="abCard__img" />
              </div>

              <div class="abCard__bottom">
                <h3 class="abCard__title">
                  {{ card.title }}
                </h3>

                <span class="abCard__arrow">
                  <Icon name="mdi:arrow-right" />
                </span>
              </div>

            </NuxtLink>
          </div>

        </div>
      </div>
    </section>
  </main>
</template>