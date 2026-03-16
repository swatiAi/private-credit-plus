<script setup>
import Button from "@/components/ui/Button.vue";

const expectItems = [
  {
    title: "Expert insights from key industry leaders",
    shortText:
      "Private Credit+ brings together a curated faculty of European and global private credit leaders, from large multi-strategy platforms to specialist asset-backed and niche credit managers.",
    longText: [
      "Private Credit+ brings together a curated faculty of European and global private credit leaders, from large multi-strategy platforms to specialist asset-backed and niche credit managers. Speakers include CIOs, heads of private credit, portfolio managers, COOs, CFOs, risk leads, and data/technology chiefs who are actively writing tickets, managing workouts, and building the operating platforms behind tomorrow’s returns.",
      "You will hear a mix of high-conviction keynotes, candid fireside conversations and granular deep dives into deal structures, sectors and geographies where risk/return is most compelling today.",
    ],
    image: "/images/home/expect/expect-1.webp",
    icon: "mdi:head-lightbulb-outline",
  },
  {
    title: "Designed for LPs who want to think differently",
    shortText:
      "Private Credit+ is built around an LP-first agenda and networking experience, informed by institutional investors seeking a mid-year calibration point rather than another generic autumn conference.",
    longText: [
      "Private Credit+ is built around an LP-first agenda and networking experience, informed by institutional investors seeking a mid-year calibration point rather than another generic autumn conference. Expect LP-only sessions, invite-only breakfasts and lunches, and small-room roundtables where allocators can share views on manager selection, risk budgets, secondaries, and how private credit fits alongside other income and real asset exposures.",
      "Specialised content tracks help LPs explore asset-backed credit, special situations, real estate and infrastructure debt, and emerging manager allocations, with a practical lens on governance, reporting and data.",
    ],
    image: "/images/home/expect/expect-2.webp",
    icon: "mdi:account-group-outline",
  },
  {
    title: "Seamless networking built around real conversations",
    shortText:
      "End each day with relaxed networking receptions in London, designed for genuine connection rather than generic cocktails.",
    longText: [
      "End each day with relaxed networking receptions in London, designed for genuine connection rather than generic cocktails. Enjoy an informal atmosphere, curated introductions and themed spaces aligned to strategy so you can rapidly find your peers.",
      "The program will also feature focused networking such as a women in private credit meet-up, LP-only reception, and functional circles for COOs/CFOs, risk leaders and technology/data heads.",
    ],
    image: "/images/home/expect/expect-3.webp",
    icon: "mdi:account-group-outline",
  },
  {
    title: "Asset-Backed & Multi-Strategy Credit Forum",
    shortText:
      "Kick off Private Credit+ with a dedicated Asset-Backed & Multi-Strategy Credit Summit on the opening morning.",
    longText: [
      "Kick off Private Credit+ with a dedicated Asset-Backed & Multi-Strategy Credit Summit on the opening morning. This pre-conference summit dives into asset-backed lending, real estate credit, infrastructure debt, trade and receivables finance, venture debt and other collateral-rich strategies that sit beyond traditional direct lending.",
      "Hear from managers scaling these platforms and LPs actively allocating to them, with practical sessions on structuring, collateral sourcing, data and workouts across different asset pools.",
    ],
    image: "/images/home/expect/expect-4.webp",
    icon: "mdi:bank-outline",
  },
];
</script>

<template>
  <section class="hmExpect">
    <div class="hmExpect__overlay">
      <div class="site-container hmExpect__wrap">
        <div class="hmExpect__head">
          <h2 class="hmExpect__title">
            <span class="hmExpect__titleWhite">WHAT TO</span>
            <span class="hmExpect__titleAccent">EXPECT</span>
          </h2>
        </div>

        <div class="hmExpect__grid">
          <article
            v-for="item in expectItems"
            :key="item.title"
            class="hmExpectCard"
          >
            <div class="hmExpectCard__top">
              <img
                :src="item.image"
                :alt="item.title"
                class="hmExpectCard__image hmExpectCard__image--default"
              />

              <div class="hmExpectCard__iconBadge">
                <Icon :name="item.icon" class="hmExpectCard__icon" />
              </div>
            </div>

            <img
              :src="item.image"
              :alt="item.title"
              class="hmExpectCard__image hmExpectCard__image--hover"
            />

            <div class="hmExpectCard__body">
              <h3 class="hmExpectCard__title">
                {{ item.title }}
              </h3>

              <p class="hmExpectCard__shortText">
                {{ item.shortText }}
              </p>
            </div>

            <div class="hmExpectCard__hoverContent">
              <div class="hmExpectCard__hoverOverlay"></div>

              <div class="hmExpectCard__hoverInner">
                <h3 class="hmExpectCard__hoverTitle">
                  {{ item.title }}
                </h3>

                <div class="hmExpectCard__hoverText">
                  <p
                    v-for="paragraph in item.longText"
                    :key="paragraph"
                  >
                    {{ paragraph }}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div class="hmExpect__actions">
          <Button
            variant="accent"
            to="/sponsor"
            class="w-full sm:w-auto sm:min-w-[260px]"
          >
            BECOME A SPONSOR
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>