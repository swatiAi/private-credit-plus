<script setup>
import Button from "@/components/ui/Button.vue";

const quickLinks = [
  { label: "About", to: "/about" },
  { label: "Exhibition", to: "/exhibition" },
  { label: "Conference", to: "/conference" },
  { label: "Partners", to: "/partners" },
];

const socialLinks = [
  { icon: "mdi:linkedin", to: "#" },
  { icon: "mdi:facebook", to: "#" },
  { icon: "mdi:instagram", to: "#" },
  { icon: "mdi:twitter", to: "#" },
  { icon: "mdi:youtube", to: "#" },
];
</script>

<template>
  <footer class="ft">
    <div class="ft__overlay">
      <div class="ft__wrap">
        <div class="ft__grid">
          <div class="ft__brandCol">
            <NuxtLink to="/" class="ft__brand" aria-label="Private Credit Plus home">
              <img
                src="/images/logo.png"
                alt="Private Credit Plus"
                class="ft__logo"
                width="220"
                height="90"
              />
            </NuxtLink>

            <div class="ft__socials">
              <NuxtLink
                v-for="item in socialLinks"
                :key="item.icon"
                :to="item.to"
                class="ft__social"
                aria-label="Social media link"
              >
                <Icon :name="item.icon" class="ft__socialIcon" />
              </NuxtLink>
            </div>
          </div>

          <div class="ft__contactCol">
            <h3 class="ft__title">Get in touch</h3>

            <div class="ft__contactList">
              <div class="ft__contactItem">
                <Icon name="mdi:phone" class="ft__contactIcon" />
                <span>+95852 28656685</span>
              </div>

              <div class="ft__contactItem">
                <Icon name="mdi:email" class="ft__contactIcon" />
                <span>123@jkjuidooed.com</span>
              </div>
            </div>

            <div class="ft__ctaWrap">
            <Button
                variant="accent"
                to="/contact"
                width="220px"
                height="54px"
                fontSize="16px"
            >
                Request Call Back
            </Button>
            </div>
          </div>

          <div class="ft__linksCol">
            <h3 class="ft__title">Quick Links</h3>

            <nav class="ft__links" aria-label="Footer quick links">
              <NuxtLink
                v-for="link in quickLinks"
                :key="link.label"
                :to="link.to"
                class="ft__link"
              >
                {{ link.label }}
              </NuxtLink>
            </nav>
          </div>

          <div class="ft__officeCol">
            <h3 class="ft__title">Head Office</h3>
            <p class="ft__officeText">
              125 Dubai<br />
              Near Burj Khalifa
            </p>
          </div>
        </div>

        <div class="ft__wordmark" aria-hidden="true">
          <img
            src="/images/footer/footer-wordmark.webp"
            alt="Private Credit Wordmark"
            width="1766"
            height="233"
            class="ft__wordmarkImg"
          />
        </div>
      </div>
    </div>
  </footer>
</template>