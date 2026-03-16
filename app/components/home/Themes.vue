<script setup>
const themeRows = [
  [
    {
      label: "Multi-Strategy & Asset-Backed Private Credit",
      icon: "/images/home/icons/icon-1.png",
      variant: "accent",
      widthClass: "hmThemePill--w1",
    },
    {
      label: "Direct Lending & Sponsor Finance",
      icon: "/images/home/icons/icon-2.png",
      variant: "primary",
      widthClass: "hmThemePill--w2",
    },
    {
      label: "Special Situations & Opportunistic Credit",
      icon: "/images/home/icons/icon-3.png",
      variant: "accent",
      widthClass: "hmThemePill--w3",
    },
  ],
  [
    {
      label: "Real Estate Credit & Infrastructure Debt",
      icon: "/images/home/icons/icon-4.png",
      variant: "primary",
      widthClass: "hmThemePill--w4",
    },
    {
      label: "Operating Models, Data & Technology",
      icon: "/images/home/icons/icon-5.png",
      variant: "accent",
      widthClass: "hmThemePill--w5",
    },
    {
      label: "Risk Management & Covenant Trends",
      icon: "/images/home/icons/icon-6.png",
      variant: "primary",
      widthClass: "hmThemePill--w6",
    },
    {
      label: "Regulation & Transparency",
      icon: "/images/home/icons/icon-7.png",
      variant: "accent",
      widthClass: "hmThemePill--w7",
    },
  ],
  [
    {
      label: "H1 Portfolio Review & H2 Deployment Outlook",
      icon: "/images/home/icons/icon-8.png",
      variant: "primary",
      widthClass: "hmThemePill--w8",
    },
    {
      label: "Secondaries & Portfolio Liquidity",
      icon: "/images/home/icons/icon-9.png",
      variant: "accent",
      widthClass: "hmThemePill--w9",
    },
    {
      label: "ESG & Responsible Lending",
      icon: "/images/home/icons/icon-10.png",
      variant: "primary",
      widthClass: "hmThemePill--w10",
    },
  ],
];
</script>

<template>
  <section class="hmThemes">
    <div class="site-container hmThemes__wrap">
      <div class="hmThemes__head">
        <h2 class="hmThemes__title">
          <span class="hmThemes__titleBlack">KEY</span>
          <span class="hmThemes__titleItalic">THEMES</span>
        </h2>
      </div>

      <div class="hmThemes__rows">
        <div
          v-for="(row, rowIndex) in themeRows"
          :key="rowIndex"
          class="hmThemes__row"
        >
          <div
            v-for="theme in row"
            :key="theme.label"
            :class="[
              'hmThemePill',
              `hmThemePill--${theme.variant}`,
              theme.widthClass,
            ]"
          >
            <img
              :src="theme.icon"
              :alt="theme.label"
              class="hmThemePill__icon"
            />
            <span class="hmThemePill__text">{{ theme.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>