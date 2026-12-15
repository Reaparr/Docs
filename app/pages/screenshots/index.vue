<template>
  <UContainer>
    <UCarousel
      ref="carousel"
      arrows
      fade
      :items="screenshots"
      class="pt-6"
      @select="onSelect">
      <template #default="{ item, index }">
        <button
          type="button"
          data-gallery-slide
          class="relative block w-full rounded-lg hover:brightness-125 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          :tabindex="activeIndex === index ? 0 : -1"
          :aria-label="`Enlarge image: ${item.text}`"
          aria-haspopup="dialog"
          @click="openModal(item, screenshots, index)">
          <NuxtImg
            :src="item.src"
            width="1280"
            height="720"
            class="w-full h-auto rounded-lg object-contain cursor-pointer"
            :alt="item.text" />
          <span class="absolute inset-x-0 bottom-0 block rounded-b-lg bg-black/50 px-4 py-2 text-center text-sm text-white">
            {{ item.text }}
          </span>
        </button>
      </template>
    </UCarousel>

    <div class="flex gap-2 justify-center flex-wrap pt-4">
      <button
        v-for="(item, index) in screenshots"
        :key="item.src"
        type="button"
        :aria-label="`Show screenshot ${index + 1}: ${item.text}`"
        :aria-current="activeIndex === index ? 'true' : undefined"
        class="size-14 cursor-pointer rounded-lg ring-2 ring-transparent transition-all hover:ring-red-500 hover:shadow-[0_0_8px_2px_rgba(239,68,68,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        :class="activeIndex === index ? 'ring-red-500 shadow-[0_0_8px_2px_rgba(239,68,68,0.7)] animate-pulse-ring' : ''"
        @click="select(index)">
        <NuxtImg
          :src="item.src"
          width="56"
          height="56"
          alt=""
          class="rounded-lg w-full h-full object-cover" />
      </button>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import { screenshots } from '~/composables';

const title = 'Reaparr Screenshots';
const description = 'See how Reaparr connects to Plex, lets you browse your media, and manages downloads to your own server.';

useSeoMeta({
  titleTemplate: '',
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterDescription: description,
});

const { openModal, selectedIndex, modalOpen } = useImageModal();
const carousel = useTemplateRef('carousel');
const activeIndex = ref(0);

watch([selectedIndex, modalOpen], ([index, isOpen]) => {
  if (isOpen) select(index);
});

function onSelect(index: number) {
  activeIndex.value = index;
}

function select(index: number) {
  carousel.value?.emblaApi?.scrollTo(index);
}
</script>

<style scoped>
@keyframes pulse-ring {
  0%,
  100% {
    box-shadow: 0 0 4px 4px rgba(239, 68, 68, 1);
  }
  50% {
    box-shadow: 0 0 4px 2px rgba(239, 68, 68, 0.6);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .animate-pulse-ring {
    animation: pulse-ring 1.5s ease-in-out infinite;
  }
}
</style>
