<template>
  <div class="min-h-screen xl:grid xl:grid-cols-2">
    <UPageSection
      title="Reaparr Releases & Changelog"
      description="Read the release notes for Stable and Dev builds of Reaparr."
      orientation="vertical"
      :links="[
        {
          label: 'Latest stable release',
          icon: 'i-lucide-download',
          size: 'md',
          to: 'https://github.com/Reaparr/Reaparr/releases/latest',
        },
        {
          label: 'Reaparr updates',
          icon: 'i-lucide-newspaper',
          variant: 'subtle',
          size: 'md',
          to: '/updates',
        },
        {
          label: 'Installation options',
          icon: 'i-lucide-book-open',
          variant: 'ghost',
          size: 'md',
          to: '/docs/getting-started#choose-an-installation-method',
        },
        {
          label: 'Docker Stable',
          variant: 'ghost',
          size: 'md',
          to: '/docs/installation/docker#stable',
        },
        {
          label: 'Docker Dev',
          variant: 'ghost',
          size: 'md',
          to: '/docs/installation/docker#dev',
        },
      ]"
      :ui="{
        root: 'border-b border-default xl:border-b-0 xl:sticky xl:inset-y-0 xl:h-screen overflow-hidden',
        container: 'h-full items-center justify-center',
        wrapper: 'flex flex-col',
        headline: 'mb-6',
        title: 'text-left text-4xl',
        description: 'text-left max-w-lg',
        links: 'gap-1 justify-start -ms-2.5',
      }">
      <template #title>
        <div class="flex items-center gap-2">
          <ReaparrLogo :size="32" />
          <span>Reaparr Releases &amp; Changelog</span>
        </div>
      </template>
      <template #top>
        <ClientOnly>
          <SkyBg />
        </ClientOnly>

        <div
          class="absolute -right-1/2 z-[-1] rounded-full bg-primary blur-[300px] size-60 sm:size-100 transform -translate-y-1/2 top-1/2" />
      </template>

      <template #headline />

      <template #default />
    </UPageSection>

    <section class="px-4 sm:px-6 xl:px-0 xl:-ms-30 xl:flex-1">
      <div class="mx-auto max-w-xl pt-8 sm:pt-12">
        <div
          class="flex gap-2 border-b border-default"
          role="group"
          aria-label="Filter releases">
          <button
            v-for="filter in releaseFilters"
            :key="filter.value"
            type="button"
            class="min-h-11 border-b-2 px-3 text-sm font-medium transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            :class="activeFilter === filter.value
              ? 'border-primary text-highlighted'
              : 'border-transparent text-muted hover:text-highlighted'"
            :aria-pressed="activeFilter === filter.value"
            @click="activeFilter = filter.value">
            {{ filter.label }}
          </button>
        </div>
      </div>

      <p
        v-if="pending"
        class="mx-auto max-w-xl py-12 text-muted"
        role="status">
        Loading releases…
      </p>
      <p
        v-else-if="error"
        class="mx-auto max-w-xl py-12 text-error"
        role="alert">
        Release notes could not be loaded. Try again later.
      </p>
      <p
        v-else-if="!filteredVersions.length"
        class="mx-auto max-w-xl py-12 text-muted"
        role="status">
        No {{ activeFilter === 'stable' ? 'stable' : 'dev' }} builds in the latest releases.
        <NuxtLink
          to="https://github.com/Reaparr/Reaparr/releases"
          class="underline hover:text-highlighted">Browse all releases</NuxtLink>.
      </p>
      <UChangelogVersions
        v-else
        as="div"
        :indicator-motion="false"
        :ui="{
          root: 'py-8 sm:py-12 lg:py-16',
          indicator: 'inset-y-0',
        }">
        <UChangelogVersion
          v-for="version in filteredVersions"
          :key="version.tag"
          :title="version.title"
          :date="version.date"
          :ui="{
            root: 'flex items-start',
            container: 'max-w-xl',
            header: 'border-b border-default pb-4',
            title: 'text-3xl',
            date: 'text-xs/9 text-highlighted font-mono',
            indicator: 'sticky top-32',
          }">
          <template #title>
            <NuxtLink
              :to="version.releaseUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:underline">
              {{ version.title }}
            </NuxtLink>
          </template>
          <template #body>
            <NuxtLink
              v-if="articles.has(version.tag)"
              :to="articles.get(version.tag)"
              class="mb-4 inline-block font-semibold underline underline-offset-4 hover:text-primary">
              What’s new in {{ version.tag }}
            </NuxtLink>
            <MDC
              v-if="version.markdown"
              :value="version.markdown" />
          </template>
        </UChangelogVersion>
      </UChangelogVersions>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, shallowRef } from 'vue';

useSeoMeta({
  title: 'Reaparr Releases & Changelog',
  ogTitle: 'Reaparr Releases & Changelog | Reaparr Docs',
  description: 'Read the release notes for Stable and Dev builds of Reaparr.',
  ogDescription: 'Read the release notes for Stable and Dev builds of Reaparr.',
});

const { data: updates } = await useUpdates();
const articles = computed(() => new Map<string, string>(updates.value?.filter((post) => post.publishedAt)
  .map((post) => [`v${post.version}`, post.path] as const)));

const activeFilter = shallowRef<'stable' | 'dev'>('stable');
const releaseFilters = [
  { label: 'Stable', value: 'stable' },
  { label: 'Dev', value: 'dev' },
] as const;

const { data: versions, pending, error } = await useFetch(
  'https://api.github.com/repos/Reaparr/Reaparr/releases',
  {
    transform: (
      data: Array<{
        name?: string;
        tag_name: string;
        published_at: string;
        body: string | null;
        html_url: string;
        prerelease: boolean;
      }>,
    ) => {
      return data.filter((release) => release.tag_name !== 'dev-latest').map((release) => ({
        tag: release.tag_name,
        title: release.name || release.tag_name,
        date: release.published_at,
        markdown: (release.body ?? '').replace(
          /^# \[[^\]]+\]\([^)]+\) \(\d{4}-\d{2}-\d{2}\)\n+/m,
          '',
        ),
        releaseUrl: release.html_url,
        prerelease: release.prerelease,
      }));
    },
  },
);

const filteredVersions = computed(() =>
  (versions.value ?? []).filter((version) =>
    activeFilter.value === 'dev' ? version.prerelease : !version.prerelease,
  ),
);
</script>
