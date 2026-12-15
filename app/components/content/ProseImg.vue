<template>
  <button
    type="button"
    class="inline-block max-w-full rounded-lg align-middle hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    :aria-label="alt ? `Enlarge image: ${alt}` : 'Enlarge image'"
    aria-haspopup="dialog"
    @click="openModal({ src, text: alt })">
    <NuxtImg
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :sizes="sizes"
      quality="85"
      :loading="loading"
      decoding="async"
      class="h-auto w-full rounded-[inherit]" />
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
  loading: {
    type: String as PropType<'lazy' | 'eager'>,
    default: 'lazy',
  },
  sizes: {
    type: String,
    default: '640px sm:960px',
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
