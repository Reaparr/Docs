<template>
  <UModal
    v-model:open="modalOpen"
    title="Image Preview"
    :description="selectedImage?.text"
    :close="false"
    :content="{ onCloseAutoFocus: restoreGalleryFocus }"
    :ui="{ content: 'max-w-[100vw] w-fit z-[100]', overlay: 'z-[99]', header: 'sr-only', body: 'p-0' }">
    <template #body="{ close }">
      <figure
        class="relative m-0"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd">
        <img
          :src="modalSrc"
          :alt="selectedImage?.text"
          class="mx-auto block h-auto w-auto max-h-[78dvh] max-w-[90vw] object-contain rounded-t-lg">
        <UButton
          v-if="isGallery"
          type="button"
          icon="i-lucide-chevron-left"
          color="neutral"
          aria-label="Previous screenshot"
          class="absolute start-2 top-1/2 size-11 -translate-y-1/2 justify-center"
          @click="navigateGallery(-1)" />
        <UButton
          v-if="isGallery"
          type="button"
          icon="i-lucide-chevron-right"
          color="neutral"
          aria-label="Next screenshot"
          class="absolute end-2 top-1/2 size-11 -translate-y-1/2 justify-center"
          @click="navigateGallery(1)" />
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
const { modalOpen, selectedImage, isGallery, navigateGallery } = useImageModal();

const modalSrc = computed(() => selectedImage.value?.src ?? '');
let touchStart: Touch | null = null;

function restoreGalleryFocus(event: Event) {
  if (!isGallery.value) return;
  const activeSlide = document.querySelector<HTMLButtonElement>('[data-gallery-slide][tabindex="0"]');
  if (!activeSlide) return;
  event.preventDefault();
  activeSlide.focus({ preventScroll: true });
}

function onKeydown(event: KeyboardEvent) {
  if (!modalOpen.value || !isGallery.value) return;
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    navigateGallery(-1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    navigateGallery(1);
  }
}

function onTouchStart(event: TouchEvent) {
  touchStart = isGallery.value && event.touches.length === 1 ? event.touches[0] ?? null : null;
}

function onTouchEnd(event: TouchEvent) {
  const start = touchStart;
  const end = event.changedTouches[0];
  touchStart = null;
  if (!start || !end || event.touches.length || start.identifier !== end.identifier) return;

  const delta = end.clientX - start.clientX;
  if (Math.abs(delta) < 50 || Math.abs(delta) <= Math.abs(end.clientY - start.clientY)) return;
  navigateGallery(delta > 0 ? -1 : 1);
}

onMounted(() => document.addEventListener('keydown', onKeydown));
onUnmounted(() => document.removeEventListener('keydown', onKeydown));
</script>
