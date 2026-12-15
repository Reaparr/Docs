<template>
  <UApp>
    <BackGround />
    <AppHeader />

    <UMain>
      <UContainer
        v-if="isNotFound"
        class="max-w-3xl py-16 sm:py-24">
        <section
          aria-labelledby="not-found-title"
          class="space-y-8">
          <div class="space-y-4">
            <h1
              id="not-found-title"
              class="text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">
              404: Page not found
            </h1>
            <p class="max-w-prose text-lg text-toned">
              Following an old PlexRipper link? PlexRipper is now Reaparr. Search the documentation or use one of the links below.
            </p>
          </div>

          <UContentSearchButton
            :collapsed="false"
            label="Search documentation"
            class="w-full min-h-11" />
          <nav
            aria-label="Ways to continue"
            class="flex flex-wrap gap-3">
            <UButton
              to="/download"
              label="Download Reaparr"
              icon="i-lucide-download" />
            <UButton
              to="/docs/getting-started"
              label="Getting Started"
              variant="outline" />
            <UButton
              to="/"
              label="Home"
              variant="ghost" />
          </nav>
        </section>
      </UContainer>
      <UContainer v-else>
        <UPage>
          <UError :error="error" />
        </UPage>
      </UContainer>
    </UMain>

    <LazyUContentSearch
      :files="files"
      shortcut="meta_k"
      :navigation="navigation"
      :links="links"
      :color-mode="false"
      :fuse="{ resultLimit: 42 }"
      @update:search-term="trackSearch" />

    <UToaster />
  </UApp>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';

const trackSearch = useSearchTracking();

const props = defineProps({
  error: {
    type: Object as PropType<NuxtError>,
    required: true,
  },
});

const isNotFound = computed(() => props.error.statusCode === 404);

useHead({
  htmlAttrs: {
    lang: 'en',
  },
});

useSeoMeta({
  title: () => isNotFound.value ? 'Page not found' : 'An error occurred',
  description: () => isNotFound.value
    ? 'PlexRipper is now Reaparr. Find current Reaparr guides, downloads, and documentation search.'
    : 'An unexpected error occurred while loading this page.',
  robots: 'noindex, nofollow',
});

const { data: navigation } = await useAsyncData(
  'navigation',
  () => queryCollectionNavigation('docs'),
  {
    transform: (data) =>
      data.find((item) => item.path === '/docs')?.children || [],
  },
);
const { data: files } = useLazyAsyncData(
  'search',
  () => queryCollectionSearchSections('docs'),
  {
    server: false,
  },
);

const { footerLinks: links } = useNavigation();
</script>
