<script setup>
const form = reactive({
  fullName: "",
  email: "",
});

const handleSubmit = () => {
  console.log("Submitted:", form);
};
</script>

<template>
  <section class="contactSignup">
    <div class="site-container contactSignup__wrap">
      <div class="contactSignup__left">
        <h2 class="contactSignup__title">Get Involved</h2>

        <div class="contactSignup__infoList">
          <div class="contactSignup__infoItem">
            <div class="contactSignup__iconWrap">
              <Icon name="mdi:email-outline" class="contactSignup__icon" />
            </div>
            <p class="contactSignup__infoText">Info@revivemeexpo.com</p>
          </div>

          <div class="contactSignup__infoItem">
            <div class="contactSignup__iconWrap">
              <Icon name="mdi:phone-outline" class="contactSignup__icon" />
            </div>
            <p class="contactSignup__infoText">+971 52 226 9761</p>
          </div>
        </div>
      </div>

      <div class="contactSignup__right">
        <h3 class="contactSignup__formTitle">Join Our Mailing List</h3>

        <form class="contactSignup__form" @submit.prevent="handleSubmit">
          <input
            v-model="form.fullName"
            type="text"
            placeholder="Full Name"
            class="contactSignup__input"
          />

          <input
            v-model="form.email"
            type="email"
            placeholder="Email Id"
            class="contactSignup__input"
          />

          <button type="submit" class="contactSignup__button">
            Submit
          </button>
        </form>
      </div>
    </div>
  </section>
</template>