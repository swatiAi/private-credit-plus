<script setup>
import UiButton from "~/components/ui/Button.vue";

useHead({
  title: "Attend | Private Credit+",
  meta: [
    {
      name: "description",
      content: "Discover why to attend Private Credit+.",
    },
  ],
});

const benefits = [
  {
    image: "/images/attend/benefit-1.png",
    text: "Step back from the day-to-day and assess where your private credit portfolio truly stands at H1, stress-testing assumptions, comparing performance across strategies and identifying gaps before the market moves into its busiest deployment period.",
  },
  {
    image: "/images/attend/benefit-2.png",
    text: "Leave London with a sharper, evidence-based view of where risk/return is most compelling across direct lending, asset-backed finance, special situations and infrastructure debt and a clearer deployment or allocation roadmap for the second half of the year.",
  },
  {
    image: "/images/attend/benefit-3.png",
    text: "Engage in candid, closed-door conversations with institutional allocators from pension funds, sovereign wealth funds, insurers and family offices in LP-only sessions and curated roundtables designed for genuine peer exchange.",
  },
  {
    image: "/images/attend/benefit-4.png",
    text: "Every speaker is selected for their active role in the market, writing tickets, managing workouts or building platforms. Expect high-conviction views, real deal insight and candid perspectives you won’t find in a generic conference setting.",
  },
  {
    image: "/images/attend/benefit-5.png",
    text: "Go beyond sponsor-backed ultranche to engage with the strategies reshaping the asset class, asset-backed lending, real estate credit, infrastructure debt, NAV finance, special situations and multi-strategy platforms, all under one roof, over two days.",
  },
  {
    image: "/images/attend/benefit-6.png",
    text: "Connect with 300+ senior private credit professionals through structured networking, themed evening receptions, curated one-to-one meetings and functional circles for LPs, COOs, risk leads and data/technology heads, designed to maximise meaningful interaction.",
  },
  {
    image: "/images/attend/benefit-7.png",
    text: "Get ahead of evolving documentation trends, covenant shifts, ESG reporting expectations and regulatory developments with practical, expert-led sessions that bridge LP, GP and bank perspectives on what is actually changing in the market.",
  },
  {
    image: "/images/attend/benefit-8.png",
    text: "All registered attendees receive access to pre-event research briefings, speaker materials and post-event session summaries, extending the value of Private Credit+ well beyond the two days in London.",
  },
];

const audienceRows = [
  [
    {
      icon: "/images/attend/icons/chief-investment-officers.svg",
      text: "Chief Investment Officers & Deputy CIOs",
      type: "purple",
    },
    {
      icon: "/images/attend/icons/heads-private-credit.svg",
      text: "Heads of Private Credit & Alternative Fixed Income",
      type: "lime",
    },
    {
      icon: "/images/attend/icons/portfolio-managers.svg",
      text: "Portfolio Managers & Investment Directors",
      type: "purple",
    },
    {
      icon: "/images/attend/icons/managing-partners.svg",
      text: "Managing Partners & Senior Partners at credit platforms",
      type: "lime",
    },
  ],
  [
    {
      icon: "/images/attend/icons/direct-lending.svg",
      text: "Heads of Direct Lending, Special Situations & Opportunistic Credit",
      type: "lime",
    },
    {
      icon: "/images/attend/icons/investor-relations.svg",
      text: "Investor Relations & Capital Formation Leads",
      type: "purple",
    },
    {
      icon: "/images/attend/icons/leveraged-finance.svg",
      text: "Heads of Leveraged Finance & Debt Capital Markets",
      type: "lime",
    },
    {
      icon: "/images/attend/icons/credit-risk.svg",
      text: "Credit Risk & Structured Finance Leads",
      type: "purple",
    },
  ],
  [
    {
      icon: "/images/attend/icons/corporate-treasurers.svg",
      text: "Corporate Treasurers exploring private credit partnerships",
      type: "purple",
    },
    {
      icon: "/images/attend/icons/family-office.svg",
      text: "Family Office CIOs & Heads of Alternatives",
      type: "lime",
    },
    {
      icon: "/images/attend/icons/coos-ceos.svg",
      text: "COOs & CEOs of private credit platforms",
      type: "purple",
    },
    {
      icon: "/images/attend/icons/data-tech-monitoring.svg",
      text: "Heads of Data, Technology & Portfolio Monitoring",
      type: "lime",
    },
  ],
  [
    {
      icon: "/images/attend/icons/esg.svg",
      text: "ESG & Sustainability Leads at credit managers",
      type: "lime",
    },
    {
      icon: "/images/attend/icons/legal-structuring.svg",
      text: "Legal & Structuring Advisors specialising in private credit",
      type: "purple",
    },
    {
      icon: "/images/attend/icons/placement-agents.svg",
      text: "Placement Agents & Fundraising Advisors",
      type: "lime",
    },
    {
      icon: "/images/attend/icons/investment-consultants.svg",
      text: "Investment Consultants & Portfolio Advisors",
      type: "purple",
    },
  ],
  [
    {
      icon: "/images/attend/icons/fund-administrators.svg",
      text: "Fund Administrators & Valuations Specialists",
      type: "lime",
    },
    {
      icon: "/images/attend/icons/data-reporting-providers.svg",
      text: "Data, Technology & Reporting Solution Providers",
      type: "purple",
    },
  ],
];
</script>

<template>
  <main class="atPage">
    <section class="atHero">
      <div class="atHero__overlay">
        <div class="atHero__wrap site-container">
          <h1 class="atHero__title">
            <span class="atHero__titleBlack">WHY</span>
            <span class="atHero__titleAccent">ATTEND</span>
          </h1>
        </div>
      </div>
    </section>

    <section class="atBenefits">
      <div class="atBenefits__wrap site-container">
        <div class="atBenefits__head">
          <h2 class="atBenefits__title">
            <span class="atBenefits__titleBlack">TOP BENEFITS FOR</span>
            <span class="atBenefits__titleAccent">ATTENDING</span>
          </h2>
        </div>

        <div class="atBenefits__grid">
          <article
            v-for="(item, index) in benefits"
            :key="index"
            class="atBenefitCard"
          >
            <div class="atBenefitCard__imageWrap">
              <img
                :src="item.image"
                :alt="`Benefit ${index + 1}`"
                class="atBenefitCard__image"
              />
            </div>

            <div class="atBenefitCard__body">
              <p class="atBenefitCard__text">
                {{ item.text }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="atCta">
      <div class="atCta__wrap site-container">
        <div class="atCta__box">
          <h2 class="atCta__title">
            READY TO JOIN EUROPE'S MID-YEAR<br />
            PRIVATE CREDIT SUMMIT?
          </h2>

          <div class="atCta__actions">
            <UiButton href="/register" variant="accent" size="regular">
              BOOK DELEGATE TICKET
            </UiButton>
          </div>
        </div>
      </div>
    </section>

    <section class="atAudience">
      <div class="atAudience__wrap site-container">
        <div class="atAudience__head">
          <h2 class="atAudience__title">
            <span class="atAudience__titleBlack">WHO SHOULD</span>
            <span class="atAudience__titleAccent">ATTEND</span>
          </h2>
        </div>

        <div class="atAudience__rows">
          <div
            v-for="(row, rowIndex) in audienceRows"
            :key="rowIndex"
            class="atAudience__row"
          >
            <article
              v-for="(item, itemIndex) in row"
              :key="`${rowIndex}-${itemIndex}`"
              :class="['atAudiencePill', `atAudiencePill--${item.type}`]"
            >
              <img
                :src="item.icon"
                :alt="item.text"
                class="atAudiencePill__icon"
              />

              <span class="atAudiencePill__text">
                {{ item.text }}
              </span>
            </article>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>