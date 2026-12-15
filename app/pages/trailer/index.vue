<template>
  <UContainer class="max-w-5xl py-8 sm:py-12">
    <header class="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-3xl font-bold tracking-tight text-highlighted sm:text-4xl">
        {{ title }}
      </h1>
      <UButton
        label="Get Started"
        to="/docs/getting-started"
        size="lg"
        trailing-icon="i-lucide-arrow-right" />
    </header>
    <TrailerPlayer class="mx-auto max-w-[max(36rem,calc((100dvh-15rem)*16/9))]" />
    <p class="mt-6 max-w-prose text-lg text-toned">
      {{ description }}
    </p>
    <nav
      aria-label="Installation guides"
      class="my-6 flex flex-wrap gap-2">
      <UButton
        v-for="platform in platforms"
        :key="platform.slug"
        :label="platform.label"
        :icon="platform.icon"
        :to="`/docs/installation/${platform.slug}`"
        color="neutral"
        variant="subtle"
        size="lg" />
    </nav>
    <div class="flex flex-wrap gap-4">
      <UButton
        label="Explore features"
        to="/docs/overview/features"
        variant="link"
        trailing-icon="i-lucide-arrow-right" />
      <UButton
        label="Reaparr on GitHub"
        to="https://github.com/Reaparr/Reaparr"
        icon="i-simple-icons-github"
        color="neutral"
        variant="link" />
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import { containerPlatforms, desktopPlatforms } from '~/composables';
import { trailerPoster, trailerSources } from '~/utils/trailer';

const platforms = [...desktopPlatforms, ...containerPlatforms];
const title = 'Reaparr launch trailer';
const description = 'See how Reaparr compares Plex libraries, finds missing episodes and downloads them to your computer, home server or NAS. Watch how Sonarr and Radarr automate the process.';
const url = withSiteUrl('/trailer');
const video = trailerSources[0].url;

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'video.other',
  ogUrl: url,
  ogImage: trailerPoster,
  ogImageAlt: title,
  ogVideo: video,
  ogVideoType: 'video/mp4',
  ogVideoWidth: 1920,
  ogVideoHeight: 1080,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: trailerPoster,
});

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: title,
        description,
        url: url.value,
        thumbnailUrl: trailerPoster,
        contentUrl: video,
        uploadDate: '2026-12-15T12:58:14Z',
        duration: 'PT1M49S',
      }),
    },
  ],
}));
</script>
