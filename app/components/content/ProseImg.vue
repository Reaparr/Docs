<template>
  <button
    type="button"
    class="inline-block max-w-full cursor-pointer rounded-lg align-middle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    :aria-label="alt ? `Enlarge image: ${alt}` : 'Enlarge image'"
    aria-haspopup="dialog"
    @click="openModal({ src, text: alt })">
    <NuxtImg
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      sizes="100vw sm:100vw md:100vw lg:1280px xl:2560px"
      class="h-auto max-w-full rounded-lg" />
  </button>
</template>

<script setup lang="ts">
const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  alt: {
    type: String,
    default: '',
  },
  width: {
    type: [String, Number],
    default: undefined,
  },
  height: {
    type: [String, Number],
    default: undefined,
  },
});

const { src, alt } = toRefs(props);
const { openModal } = useImageModal();
</script>
