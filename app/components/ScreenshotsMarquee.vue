<template>
  <section
    ref="section"
    aria-label="Reaparr screenshots"
    class="relative h-[400px] w-full overflow-hidden rounded-xl bg-muted">
    <div
      v-show="visibleOnce"
      class="group/screenshots absolute inset-0"
      :class="{ 'is-paused': paused || modalOpen || !inView }">
      <UMarquee
        v-for="(column, index) in columns"
        :key="index"
        :reverse="index !== 1"
        :repeat="2"
        orientation="vertical"
        :overlay="false"
        :ui="{
          root: `absolute w-[460px] [--duration:40s] transform-3d rotate-x-55 rotate-z-30 ${column.position}`,
          content: 'motion-reduce:animate-none group-hover/screenshots:[animation-play-state:paused] in-[.is-paused]:[animation-play-state:paused]',
        }">
        <button
          v-for="(screenshot, offset) in column.images"
          :key="screenshot.src"
          type="button"
          tabindex="-1"
          aria-haspopup="dialog"
          class="shrink-0 overflow-hidden rounded-lg border border-default hover:border-primary hover:brightness-125"
          @click="openModal(screenshot, screenshots, index * third + offset)">
          <NuxtImg
            :src="screenshot.src"
            width="460"
            height="259"
            decoding="async"
            :alt="screenshot.text"
            loading="lazy"
            fetchpriority="low"
            class="aspect-video" />
        </button>
      </UMarquee>
    </div>
    <div class="absolute end-3 bottom-3 flex gap-2 rounded-lg bg-black/90 p-1">
      <UButton
        color="neutral"
        variant="ghost"
        class="min-h-11 motion-reduce:hidden"
        :icon="paused ? 'i-lucide-play' : 'i-lucide-pause'"
        :aria-label="paused ? 'Resume screenshots' : 'Pause screenshots'"
        @click="paused = !paused" />
      <UButton
        color="neutral"
        variant="ghost"
        class="min-h-11"
        icon="i-lucide-images"
        label="View screenshots"
        to="/screenshots" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { screenshotGroups } from '~/composables';

const { openModal, modalOpen } = useImageModal();
const section = useTemplateRef('section');
const inView = ref(false);
const visibleOnce = ref(false);
const paused = ref(false);
const screenshots = screenshotGroups.flatMap((group) => group.images.slice(0, 2));
const third = Math.ceil(screenshots.length / 3);
const columns = [
  { images: screenshots.slice(0, third), position: '-left-[100px] -top-[300px] h-[940px]' },
  { images: screenshots.slice(third, third * 2), position: '-top-[400px] left-[480px] h-[1160px]' },
  { images: screenshots.slice(third * 2), position: 'hidden md:flex -top-[300px] left-[1020px] h-[1060px]' },
];

useIntersectionObserver(section, ([entry]) => {
  inView.value = !!entry?.isIntersecting;
  if (inView.value) visibleOnce.value = true;
});
</script>
