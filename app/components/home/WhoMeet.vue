<script setup>
const limitedPartners = [
  "Pension funds",
  "Insurance companies & balance",
  "Endowments & foundations",
  "Family offices",
  "Fund of funds & multi-manager platforms",
  "Sovereign wealth funds",
];

const generalPartners = [
  "Direct lending platforms",
  "Asset-backed & specialty finance managers",
  "Special situations & distressed credit managers",
  "Multi-strategy private credit firms",
  "Real estate credit & infrastructure debt managers",
];

const corporateInstitutional = [
  "Corporate treasurers exploring private credit partnerships",
  "Institutional consultants & investment advisors",
];

const banksIntermediaries = [
  "Investment banks & arrangers",
  "Private debt advisory firms",
  "Syndication & club deal teams",
];

const ecosystemProviders = [
  "Legal & structuring advisors",
  "Data, technology & portfolio monitoring platforms",
  "Fund administrators & valuations specialists",
  "ESG & reporting solution providers",
  "Placement agents & fundraising advisors",
];
</script>

<template>
  <!-- PART 1 -->
  <section class="whoMeet">
    <div class="whoMeet__left">
      <h2 class="whoMeet__title">
        <span class="whoMeet__titleLine">WHO WILL</span>
        <span class="whoMeet__titleLine whoMeet__titleLine--italic">
          YOU MEET
        </span>
      </h2>
    </div>

    <div class="whoMeet__right">
      <img
        src="/images/home/limited-partners.webp"
        alt="Limited Partners audience"
        class="whoMeet__image"
      />

      <div class="whoMeet__overlay"></div>

      <div class="whoMeet__content">
        <h3 class="whoMeet__label">Limited Partners</h3>

        <div class="whoMeet__tags">
          <span
            v-for="item in limitedPartners"
            :key="item"
            class="whoMeet__tag"
          >
            {{ item }}
          </span>
        </div>
      </div>
    </div>
  </section>

  <!-- PART 2 -->
  <section class="whoMeetDual">
    <div class="whoMeetDual__panel">
      <img
        src="/images/home/general-partners.webp"
        alt="General Partners & Managers"
        class="whoMeetDual__image"
      />

      <div class="whoMeetDual__overlay"></div>

      <div class="whoMeetDual__content">
        <h3 class="whoMeetDual__label">
          General Partners & Managers
        </h3>

        <div class="whoMeetDual__tags">
          <span
            v-for="item in generalPartners"
            :key="item"
            class="whoMeetDual__tag"
          >
            {{ item }}
          </span>
        </div>
      </div>
    </div>

    <div class="whoMeetDual__panel">
      <img
        src="/images/home/corporate-institutional.webp"
        alt="Corporate & Institutional"
        class="whoMeetDual__image"
      />

      <div class="whoMeetDual__overlay"></div>

      <div class="whoMeetDual__content">
        <h3 class="whoMeetDual__label">
          Corporate & Institutional
        </h3>

        <div class="whoMeetDual__tags">
          <span
            v-for="item in corporateInstitutional"
            :key="item"
            class="whoMeetDual__tag"
          >
            {{ item }}
          </span>
        </div>
      </div>
    </div>
  </section>

  <!-- PART 3 -->
  <section class="whoMeetDual">
    <div class="whoMeetDual__panel">
      <img
        src="/images/home/banks-intermediaries.webp"
        alt="Banks & Intermediaries"
        class="whoMeetDual__image"
      />

      <div class="whoMeetDual__overlay"></div>

      <div class="whoMeetDual__content">
        <h3 class="whoMeetDual__label">
          Banks & Intermediaries
        </h3>

        <div class="whoMeetDual__tags">
          <span
            v-for="item in banksIntermediaries"
            :key="item"
            class="whoMeetDual__tag"
          >
            {{ item }}
          </span>
        </div>
      </div>
    </div>

    <div class="whoMeetDual__panel">
      <img
        src="/images/home/ecosystem-providers.webp"
        alt="Ecosystem & Service Providers"
        class="whoMeetDual__image"
      />

      <div class="whoMeetDual__overlay"></div>

      <div class="whoMeetDual__content">
        <h3 class="whoMeetDual__label">
          Ecosystem & Service Providers
        </h3>

        <div class="whoMeetDual__tags">
          <span
            v-for="item in ecosystemProviders"
            :key="item"
            class="whoMeetDual__tag"
          >
            {{ item }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>