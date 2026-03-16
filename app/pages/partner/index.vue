<script setup>
import UiButton from "~/components/ui/Button.vue";

useHead({
  title: "Sponsors | Private Credit+",
  meta: [
    {
      name: "description",
      content: "Explore sponsors supporting Private Credit+.",
    },
  ],
});

const sponsors = [
  {
    name: "Novogenia GmbH",
    description:
      "Founded in 2009 in Salzburg, Austria, Novogenia GmbH is a leading European provider of preventive genetic diagnostics and personalized health solutions. With a state-of-the-art laboratory and production facility, Novogenia specializes in genetic testing, tailor-made supplements, and cosmetics—serving health professionals and businesses worldwide.",
    logo: "/images/partner/novogenia-logo.png",
    level: "gold",
    href: "#",
  },
  {
    name: "Novogenia GmbH",
    description:
      "Founded in 2009 in Salzburg, Austria, Novogenia GmbH is a leading European provider of preventive genetic diagnostics and personalized health solutions. With a state-of-the-art laboratory and production facility, Novogenia specializes in genetic testing, tailor-made supplements, and cosmetics—serving health professionals and businesses worldwide.",
    logo: "/images/partner/novogenia-logo.png",
    level: "gold",
    href: "#",
  },
  {
    name: "Novogenia GmbH",
    description: "",
    logo: "/images/partner/novogenia-logo.png",
    level: "gold",
    href: "#",
  },
  {
    name: "Novogenia GmbH",
    description:
      "Founded in 2009 in Salzburg, Austria, Novogenia GmbH is a leading European provider of preventive genetic diagnostics and personalized health solutions. With a state-of-the-art laboratory and production facility, Novogenia specializes in genetic testing, tailor-made supplements, and cosmetics—serving health professionals and businesses worldwide.",
    logo: "/images/partner/novogenia-logo.png",
    level: "silver",
    href: "#",
  },
  {
    name: "Novogenia GmbH",
    description:
      "Founded in 2009 in Salzburg, Austria, Novogenia GmbH is a leading European provider of preventive genetic diagnostics and personalized health solutions. With a state-of-the-art laboratory and production facility, Novogenia specializes in genetic testing, tailor-made supplements, and cosmetics—serving health professionals and businesses worldwide.",
    logo: "/images/partner/novogenia-logo.png",
    level: "bronze",
    href: "#",
  },
];
</script>

<template>
  <main class="partnerPage">
    <section class="partnerListing">
      <div class="partnerListing__wrap site-container">
        <div class="partnerListing__head">
          <h1 class="partnerListing__title">SPONSORS</h1>
        </div>

        <div class="partnerListing__cards">
          <article
            v-for="(sponsor, index) in sponsors"
            :key="`${sponsor.name}-${index}`"
            class="partnerCard"
          >
            <div class="partnerCard__line"></div>

            <div :class="['partnerCard__badge', `partnerCard__badge--${sponsor.level}`]">
              <span class="partnerCard__badgeText">
                {{ sponsor.level.charAt(0).toUpperCase() + sponsor.level.slice(1) }} Sponsor
              </span>
            </div>

            <div class="partnerCard__grid">
              <div class="partnerCard__logoWrap">
                <img
                  :src="sponsor.logo"
                  :alt="sponsor.name"
                  class="partnerCard__logo"
                />
              </div>

              <div class="partnerCard__content">
                <h2 class="partnerCard__name">
                  {{ sponsor.name }}
                </h2>

                <p
                  v-if="sponsor.description"
                  class="partnerCard__desc"
                >
                  {{ sponsor.description }}
                </p>

                <a
                  :href="sponsor.href"
                  class="partnerCard__link"
                >
                  Visit Website
                  <span class="partnerCard__linkArrow">→</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="partnerCta">
      <div class="partnerCta__wrap site-container">
        <div class="partnerCta__box">
          <h2 class="partnerCta__title">BECOME A SPONSOR</h2>

          <p class="partnerCta__text">
            Join an elite circle of industry leaders and showcase your brand to
            over 5,000 top-tier professionals and innovators.
          </p>

          <div class="partnerCta__actions">
            <UiButton href="/sponsor" variant="accent" size="regular">
              BOOK DELEGATE TICKET
            </UiButton>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>