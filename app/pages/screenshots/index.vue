<template>
  <UContainer class="py-8 sm:py-12">
    <h1 class="text-3xl font-bold text-highlighted sm:text-4xl">
      Screenshots
    </h1>
    <div
      role="group"
      aria-label="Filter screenshots by category"
      class="my-6 flex flex-wrap gap-2">
      <UButton
        v-for="category in categories"
        :key="category.name"
        :aria-pressed="active === category"
        :color="active === category ? 'primary' : 'neutral'"
        :variant="active === category ? 'solid' : 'outline'"
        class="min-h-11 cursor-pointer"
        @click="active = category">
        {{ category.name }}
        <span class="text-xs tabular-nums">{{ category.images.length }}</span>
      </UButton>
    </div>
    <section
      v-for="group in visibleGroups"
      :key="group.name"
      class="mt-8">
      <h2 class="mb-4 text-xl font-semibold text-highlighted">
        {{ group.name }}
      </h2>
      <div class="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        <button
          v-for="item in group.images"
          :key="item.src"
          type="button"
          data-gallery-slide
          :data-active="selectedImage?.src === item.src"
          class="group flex cursor-zoom-in flex-col gap-2 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          :aria-label="`Enlarge image: ${item.text}`"
          aria-haspopup="dialog"
          @click="openModal(item, active.images, active.images.indexOf(item))">
          <NuxtImg
            :src="item.src"
            width="400"
            height="225"
            sizes="400px 400:640px 639:400px"
            loading="lazy"
            decoding="async"
            class="aspect-video w-full rounded-lg ring-1 ring-default group-hover:ring-primary"
            alt="" />
          <span class="text-sm font-medium text-toned group-hover:text-highlighted">{{ item.text }}</span>
        </button>
      </div>
    </section>
  </UContainer>
</template>

<script setup lang="ts">
import { screenshotGroups, screenshots } from '~/composables';

const title = 'Reaparr Screenshots';
const description = 'Explore Reaparr’s movie, TV, music, photo and video libraries, download previews, integrations and settings.';

useSeoMeta({
  titleTemplate: '',
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
});
useSocialPreview('screenshots', 'The movie library in Reaparr’s poster view.');

const all = { name: 'All', images: screenshots };
const categories = [all, ...screenshotGroups];
const active = shallowRef(all);
watch(active, ({ name }) => track(`reaparr_screenshot_category_${name.toLowerCase().replaceAll(' ', '_')}`));
const visibleGroups = computed(() => active.value === all ? screenshotGroups : [active.value]);
const { openModal, selectedImage } = useImageModal();
</script>
