<template>
  <UContainer class="max-w-5xl py-10 sm:py-14">
    <header class="mb-8 space-y-4">
      <h1 class="text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">
        Download Reaparr
      </h1>
      <p class="max-w-prose text-lg text-toned">
        Choose <strong>Stable</strong> for everyday use or <strong>Dev</strong> to try the latest changes. Dev builds may be unstable.
      </p>
      <p
        v-if="!recommended"
        class="text-toned">
        On a phone? Install Reaparr on a computer, server, or NAS first. Then use your phone’s browser to manage downloads.
      </p>
      <nav
        aria-label="Download by platform"
        class="flex flex-wrap gap-2">
        <UButton
          v-for="platform in desktopPlatforms"
          :key="platform.slug"
          :to="`#${platform.slug}`"
          :icon="platform.icon"
          :label="platform.label"
          size="lg"
          :color="platform.slug === recommended ? 'primary' : 'neutral'"
          :variant="platform.slug === recommended ? 'solid' : 'subtle'" />
        <UButton
          to="#containers"
          icon="i-simple-icons-docker"
          label="Docker and NAS"
          size="lg"
          color="neutral"
          variant="subtle" />
      </nav>
    </header>

    <section
      v-for="platform in orderedPlatforms"
      :id="platform.slug"
      :key="platform.slug"
      class="scroll-mt-24 border-t border-default pt-6 pb-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="flex flex-wrap items-center gap-3 text-2xl font-semibold text-highlighted">
          <UIcon :name="platform.icon" />
          {{ platform.label }}
          <span
            v-if="platform.slug === recommended"
            class="text-sm font-medium text-primary">Recommended for this device</span>
        </h2>
        <UButton
          :to="`/docs/installation/${platform.slug}`"
          :label="`${platform.label} installation guide`"
          variant="link"
          trailing-icon="i-lucide-arrow-right" />
      </div>
      <DesktopDownloads
        :platform="platform.slug"
        :recommended="platform.slug === recommended" />
    </section>

    <section
      id="containers"
      class="scroll-mt-24 border-t border-default pt-6">
      <h2 class="text-2xl font-semibold text-highlighted">
        Docker and NAS
      </h2>
      <p class="my-4 text-toned">
        Use <code>reaparr/reaparr:latest</code> for Stable or <code>reaparr/reaparr:dev</code> for Dev.
      </p>
      <div class="flex flex-wrap gap-3">
        <UButton
          v-for="platform in containerPlatforms"
          :key="platform.slug"
          :to="`/docs/installation/${platform.slug}`"
          :icon="platform.icon"
          :label="`${platform.label} setup`"
          size="lg"
          color="neutral"
          variant="subtle" />
      </div>
    </section>
    <div class="mt-8 flex flex-wrap gap-3">
      <UButton
        label="Get Started"
        to="/docs/getting-started"
        size="lg"
        trailing-icon="i-lucide-arrow-right" />
      <UButton
        label="Switching between Stable and Dev"
        to="/docs/faq#switching-channels"
        variant="link" />
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import { containerPlatforms, desktopPlatforms } from '~/composables';

const title = 'Download Reaparr';
const description = 'Download Stable or Dev builds for Windows, macOS, and Linux, or install Reaparr with Docker, Unraid, or Synology.';
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, twitterTitle: title, twitterDescription: description });
useSocialPreview('download', 'Download Reaparr for Windows, macOS, Linux, Docker or NAS.');

const recommended = ref<typeof desktopPlatforms[number]['slug']>();
const orderedPlatforms = computed(() => {
  const first = desktopPlatforms.find((platform) => platform.slug === recommended.value);
  return first ? [first, ...desktopPlatforms.filter((platform) => platform !== first)] : desktopPlatforms;
});

const route = useRoute();
onMounted(() => {
  if (route.hash) return;
  const agent = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod|Mobile|CrOS/.test(agent)) return;
  if (/Windows NT/.test(agent)) recommended.value = 'windows';
  else if (/Macintosh/.test(agent) && navigator.maxTouchPoints < 2) recommended.value = 'macos';
  else if (/Linux/.test(agent)) recommended.value = 'linux';
});
</script>
