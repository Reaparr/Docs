<template>
  <UModal
    v-model:open="modalOpen"
    title="Image Preview"
    :description="selectedImage?.text"
    :close="false"
    :ui="{ content: 'max-w-[100vw] w-fit z-[100]', overlay: 'z-[99]', header: 'sr-only', body: 'p-0' }">
    <template #body="{ close }">
      <figure class="relative m-0">
        <img
          :src="modalSrc"
          :alt="selectedImage?.text"
          class="mx-auto block h-auto w-auto max-h-[78dvh] max-w-[90vw] object-contain rounded-t-lg">
        <UButton
          type="button"
          icon="i-lucide-x"
          color="neutral"
          aria-label="Close image preview"
          class="absolute end-2 top-2"
          @click="close" />
        <figcaption
          v-if="selectedImage?.text"
          class="mx-auto max-w-[min(90vw,65ch)] px-4 py-3 text-center text-sm text-toned">
          {{ selectedImage.text }}
        </figcaption>
      </figure>
    </template>
  </UModal>
</template>

<script setup lang="ts">
const { modalOpen, selectedImage } = useImageModal();

const modalSrc = computed(() => selectedImage.value?.src ?? '');
</script>
