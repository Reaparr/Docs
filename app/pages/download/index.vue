<template>
  <UContainer class="max-w-5xl py-10 sm:py-14">
    <header class="mb-8 space-y-4">
      <h1 class="text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">
        Download Reaparr
      </h1>
      <p class="max-w-prose text-lg text-toned">
        We recommend <strong>Stable</strong> for everyday use. Choose <strong>Dev</strong> if you want to test changes before the next release.
      </p>
      <MobileInstallShare v-if="!recommended" />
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
          :to="platform.to"
          :label="`${platform.label} installation guide`"
          variant="link"
          trailing-icon="i-lucide-arrow-right" />
      </div>
      <DesktopDownloads :platform="platform.slug" />
    </section>

    <section
      id="containers"
      class="scroll-mt-24 border-t border-default pt-6">
      <h2 class="text-2xl font-semibold text-highlighted">
        Docker and NAS
      </h2>
      <p class="my-4 text-toned">
        The Stable Docker image is <code>reaparr/reaparr:latest</code>. For Dev, use <code>reaparr/reaparr:dev</code>.
      </p>
      <div class="flex flex-wrap gap-3">
        <UButton
          v-for="platform in containerPlatforms"
          :key="platform.slug"
          :to="platform.to"
          :icon="platform.icon"
          :label="platform.slug === 'umbrel' ? 'Umbrel App Store' : `${platform.label} setup`"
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

const title = 'Download Reaparr for Windows, macOS, Linux and Docker';
const description = 'Get the Stable or Dev build of Reaparr for your desktop, or follow the setup instructions for Docker, Unraid, Synology and Umbrel.';
const homeUrl = withSiteUrl('/');
const downloadUrl = withSiteUrl('/download');
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, twitterTitle: title, twitterDescription: description });
const image = useSocialPreview('download', 'Download Reaparr for Windows, macOS, Linux, Docker, Unraid, Synology or Umbrel.');
useHead(() => ({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${downloadUrl.value}#webpage`,
      url: downloadUrl.value,
      name: title,
      description,
      primaryImageOfPage: image.value,
      isPartOf: { '@type': 'WebSite', name: 'Reaparr', url: homeUrl.value },
      about: { '@id': `${homeUrl.value}#software`, '@type': 'SoftwareApplication', name: 'Reaparr' },
    }),
  }],
}));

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
