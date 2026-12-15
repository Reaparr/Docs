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
    <section
      aria-labelledby="choose-an-installation-method"
      class="my-8 space-y-4">
      <h2
        id="choose-an-installation-method"
        class="text-2xl font-semibold text-highlighted">
        Choose an installation method
      </h2>
      <p class="text-toned">
        Choose the guide for the machine that will run Reaparr, not the device you’re reading this on.
      </p>
      <InstallPlatformChooser />
    </section>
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
import { trailerPoster, trailerSources } from '~/utils/trailer';

const title = 'Reaparr launch trailer';
const description = 'See how Reaparr compares Plex libraries, finds missing episodes and downloads them to your computer, home server or NAS. Watch how Sonarr and Radarr automate the process.';
const url = withSiteUrl('/trailer');
const homeUrl = withSiteUrl('/');
const video = trailerSources[0].url;

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'video.other',
  ogVideo: video,
  ogVideoType: 'video/mp4',
  ogVideoWidth: 1920,
  ogVideoHeight: 1080,
  twitterTitle: title,
  twitterDescription: description,
});
useSocialPreview('trailer', 'Reaparr launch trailer, 1 minute 49 seconds.');

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        '@id': `${url.value}#video`,
        mainEntityOfPage: url.value,
        about: { '@id': `${homeUrl.value}#software`, '@type': 'SoftwareApplication', name: 'Reaparr' },
        publisher: { '@id': `${homeUrl.value}#organization`, '@type': 'Organization', name: 'Reaparr' },
        encodingFormat: 'video/mp4',
        width: 1920,
        height: 1080,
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
