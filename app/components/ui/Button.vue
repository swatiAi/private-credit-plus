<script setup>
import { computed } from "vue";

const props = defineProps({
  to: {
    type: String,
    default: "",
  },
  variant: {
    type: String,
    default: "accent", // accent | primary
  },
  size: {
    type: String,
    default: "regular", // small | regular | large
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: "button",
  },
});

const tagName = computed(() => (props.to ? "NuxtLink" : "button"));

const componentProps = computed(() => {
  if (props.to) {
    return { to: props.to };
  }

  return {
    type: props.type,
    disabled: props.isLoading || undefined,
  };
});
</script>

<template>
  <component
    :is="tagName"
    v-bind="componentProps"
    :class="[
      'uiBtn',
      `uiBtn--${props.variant}`,
      `uiBtn--${props.size}`,
      { 'uiBtn--loading': props.isLoading }
    ]"
  >
    <Icon
      v-if="props.isLoading"
      name="eos-icons:loading"
      class="uiBtn__spinner animate-spin"
    />

    <span class="uiBtn__label">
      <slot />
    </span>
  </component>
</template>