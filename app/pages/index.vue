<template>
  <div>
    <UPageHero
      :title="title"
      :description="description"
      :ui="pageHeroUi">
      <template #links>
        <UButton
          label="Donate"
          to="/donate"
          size="lg"
          icon="i-lucide-hand-coins"
          color="neutral"
          variant="subtle" />
        <UModal
          v-model:open="trailerOpen"
          title="Reaparr launch trailer"
          description="Watch the trailer or open it on its own page."
          :ui="{ content: 'max-w-5xl z-[100]', overlay: 'z-[99] bg-black/90', description: 'sr-only', body: 'p-0 sm:p-0' }">
          <UButton
            label="Watch trailer"
            size="lg"
            icon="i-lucide-play"
            color="neutral"
            variant="outline" />
          <template #body>
            <TrailerPlayer
              v-if="trailerOpen"
              play-on-open />
          </template>
        </UModal>
        <UButton
          label="Get Started"
          to="/docs/getting-started"
          size="lg"
          trailing-icon="i-lucide-arrow-right" />
      </template>
      <template #top>
        <HeroBackground />
      </template>

      <template #title>
        <div class="flex flex-col items-center justify-center">
          <ReaparrLogo
            :size="128"
            class="my-2" />
          <ReaparrLogoTitle :height="100" />
        </div>
      </template>
      <ScreenshotsMarquee />

      <LazyStarsBg />
    </UPageHero>

    <div>
      <UPageSection
        v-bind="pageSectionUi"
        title="Download Files from a Plex Server"
        description="Browse Plex libraries you can access, choose the movies, TV shows, music, or photos you want, and pick a destination folder on your computer, home server, or NAS. Unlike offline downloads in the Plex app, Reaparr saves media files you can use outside Plex."
        :links="[
          {
            label: 'Download Reaparr',
            to: '/download',
            icon: 'i-lucide-download',
            trailing: true,
          },
          {
            label: 'Explore Reaparr features',
            to: '/docs/overview/features',
            color: 'neutral',
            variant: 'subtle',
          },
        ]" />

      <!-- Library Feature -->
      <UPageSection
        v-bind="pageSectionUi"
        orientation="horizontal"
        headline="Library"
        title="Download into your Plex library"
        description="Browse any media collection in a rich poster grid or a compact table view. Filter and sort by any attribute, then choose exactly what to download and where it goes."
        :features="[
          {
            title: 'Poster & table views',
            description: 'Switch between a visual poster grid and a detailed table layout instantly.',
            icon: 'i-lucide-layout-grid',
          },
          {
            title: 'Powerful filter & sort',
            description: 'Slice your library by genre, year, quality, country and more.',
            icon: 'i-lucide-list-filter',
          },
          {
            title: 'Download to anywhere',
            description: 'Pick the destination folder per item — full control over where files land.',
            icon: 'i-lucide-hard-drive-download',
          },
        ]">
        <NuxtImg
          src="/img/screenshots/demo-3-movies-library-1-poster-table.avif"
          width="800"
          height="450"
          loading="lazy"
          class="rounded-xl border border-default w-full cursor-pointer"
          alt="Movies library poster view"
          @click="
            openModal({
              src: '/img/screenshots/demo-3-movies-library-1-poster-table.avif',
              text: 'Movies library poster view',
            })
          " />
      </UPageSection>

      <!-- Download Features -->
      <UPageSection
        v-bind="pageSectionUiReverse"
        orientation="horizontal"
        headline="Performance"
        title="Scalable, Multi-Threaded Downloads"
        description="A resilient download manager built to handle massive libraries. Multiple threads work in parallel so your queue never stalls."
        :features="[
          {
            title: 'Parallel downloads',
            description: 'Multiple threads process your queue simultaneously.',
            icon: 'i-lucide-layers',
          },
          {
            title: 'Resilient & resumable',
            description: 'Downloads recover automatically from interruptions.',
            icon: 'i-lucide-shield-check',
          },
        ]">
        <NuxtImg
          src="/img/screenshots/demo-7-download-screen.avif"
          width="800"
          height="450"
          class="rounded-xl border border-default w-full cursor-pointer"
          alt="Download screen"
          loading="lazy"
          @click="
            openModal({
              src: '/img/screenshots/demo-7-download-screen.avif',
              text: 'Download screen',
            })
          " />
      </UPageSection>

      <!-- Multi account support -->
      <UPageSection
        v-bind="pageSectionUi"
        orientation="horizontal"
        headline="Accounts"
        title="Multi-Account Management"
        description="Connect multiple Plex accounts and servers. Organize and download content from any accessible source into your personal Plex server."
        :features="[
          {
            title: 'Multiple servers',
            description: 'Pull from any Plex server you have access to.',
            icon: 'i-lucide-server',
          },
          {
            title: 'Organized library',
            description: 'Downloads land exactly where you want them.',
            icon: 'i-lucide-folder-open',
          },
        ]">
        <NuxtImg
          src="/img/screenshots/demo-5-settings-account-overview.avif"
          width="800"
          height="450"
          loading="lazy"
          class="rounded-xl border border-default w-full cursor-pointer"
          alt="Account settings"
          @click="
            openModal({
              src: '/img/screenshots/demo-5-settings-account-overview.avif',
              text: 'Account settings',
            })
          " />
      </UPageSection>

      <!-- Sonarr/Radarr integration -->
      <UPageSection
        v-bind="pageSectionUiReverse"
        orientation="horizontal"
        headline="Integration"
        title="Sonarr & Radarr Support"
        description="Reaparr acts as an indexer and download client for Sonarr and Radarr, so you can use your Plex libraries as a media source."
        :features="[
          {
            title: 'Easy to setup',
            description: 'Point Reaparr to your Sonarr/Radarr instance and it will configure itself.',
            icon: 'i-lucide-sparkles',
          },
          {
            title: 'Media source for Sonarr/Radarr',
            description: 'Search accessible Plex libraries from Sonarr and Radarr and let Reaparr handle the downloads.',
            icon: 'i-lucide-database',
          },
        ]"
        :links="[
          {
            label: 'Use Plex as a source for Sonarr and Radarr',
            to: '/docs/integration/sonarr-radarr',
            icon: 'i-lucide-arrow-right',
            trailing: true,
            color: 'neutral',
            variant: 'subtle',
          },
        ]">
        <NuxtImg
          src="/img/screenshots/demo-5-settings-integration-overview.avif"
          width="800"
          height="450"
          loading="lazy"
          class="rounded-xl border border-default w-full cursor-pointer"
          alt="Integration settings"
          @click="
            openModal({
              src: '/img/screenshots/demo-5-settings-integration-overview.avif',
              text: 'Integration settings',
            })
          " />
      </UPageSection>

      <!-- Multi language support -->
      <UPageSection
        v-bind="pageSectionUi"
        orientation="horizontal"
        headline="Accessibility"
        title="Multi-Language Support"
        description="Reaparr speaks your language. The interface is available in English, French, German, Polish, and more languages are on the way!"
        :features="[
          {
            title: 'Growing language support',
            description: 'New languages added regularly by the community.',
            icon: 'i-lucide-languages',
          },
          {
            title: 'Full UI translation',
            description: 'Every screen, dialog, and label is fully localised.',
            icon: 'i-lucide-type',
          },
        ]">
        <NuxtImg
          src="/img/screenshots/demo-5-settings-ui-language-select.avif"
          width="800"
          height="450"
          loading="lazy"
          class="rounded-xl border border-default w-full cursor-pointer"
          alt="UI language settings"
          @click="
            openModal({
              src: '/img/screenshots/demo-5-settings-ui-language-select.avif',
              text: 'UI language settings',
            })
          " />
      </UPageSection>

      <!-- Deployment support -->
      <UPageSection
        v-bind="pageSectionUiReverse"
        orientation="horizontal"
        headline="Deployment"
        title="Runs on Your Platform"
        description="Run Reaparr on Windows, Linux, or macOS, or deploy it with Docker on a home server, NAS, Unraid, or Synology. Choose the setup that fits your system."
        :features="[
          {
            title: 'Desktop and Docker',
            description: 'Install on Windows, Linux, or macOS, or run Reaparr in Docker.',
            icon: 'i-lucide-monitor',
          },
          {
            title: 'NAS and home servers',
            description: 'Docker deployments are supported on Synology, Unraid, and other compatible NAS and server platforms.',
            icon: 'i-lucide-server',
          },
          {
            title: 'Guided setup',
            description: 'Follow the setup wizard to connect Plex and configure your downloads.',
            icon: 'i-lucide-list-checks',
          },
        ]">
        <NuxtImg
          src="/img/screenshots/demo-2-setup-1.avif"
          width="800"
          height="450"
          loading="lazy"
          class="rounded-xl border border-default w-full cursor-zoom-in"
          alt="Setup screen"
          @click="
            openModal({
              src: '/img/screenshots/demo-2-setup-1.avif',
              text: 'Setup screen',
            })
          " />
      </UPageSection>

      <UPageCTA
        title="Shut up and take my money!"
        description="Set up Reaparr in minutes and take control of your media library."
        :links="[
          {
            label: 'Donate',
            to: '/donate',
            color: 'neutral',
            variant: 'subtle',
            size: 'xl',
          },
          {
            label: 'Get Started',
            to: '/docs/getting-started',
            color: 'primary',
            size: 'xl',
          },
        ]" />
    </div>
  </div>
</template>

<script setup lang="ts">
const trailerOpen = ref(false);

const pageHeroUi = {
  container: 'flex flex-col lg:grid py-10 sm:py-14 lg:py-18 gap-8 sm:gap-y-12',
};

const pageSectionUi = {
  ui: {
    container: 'flex flex-col lg:grid py-8 sm:py-12 lg:py-16 gap-8 sm:gap-12',
  },
};

const pageSectionUiReverse = {
  ui: {
    container: 'flex flex-col lg:grid py-8 sm:py-12 lg:py-16 gap-8 sm:gap-12',
    wrapper: 'lg:order-last',
  },
};

const title = 'Reaparr: Open-Source Plex Media Downloader';
const description = 'Reaparr is a self-hosted Plex media downloader. Choose movies, TV shows, music, and photos from Plex servers you can access and save them to your own devices.';
const homeUrl = withSiteUrl('/');
const logoUrl = withSiteUrl('/favicon.svg');

useSeoMeta({
  titleTemplate: '',
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
});

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'WebSite', name: 'Reaparr', url: homeUrl.value },
          {
            '@type': 'Organization',
            name: 'Reaparr',
            url: homeUrl.value,
            logo: logoUrl.value,
            sameAs: ['https://github.com/Reaparr/Reaparr', 'https://discord.com/invite/k2KvDJbnNm'],
          },
        ],
      }),
    },
  ],
}));

const { openModal } = useImageModal();
</script>
