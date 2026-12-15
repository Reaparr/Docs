<template>
  <div>
    <aside
      aria-label="Reaparr 1.0 launch"
      class="border-b border-primary/25 bg-primary/10">
      <UContainer class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-3 text-sm">
        <strong class="text-highlighted">{{ launched ? 'Reaparr 1.0 is here' : 'Reaparr 1.0 launch · December 18, 2026' }}</strong>
        <UButton
          to="/download"
          label="Download Reaparr"
          icon="i-lucide-download" />
        <NuxtLink
          class="underline underline-offset-4 hover:text-primary"
          to="/changelog">Release notes</NuxtLink>
      </UContainer>
    </aside>
    <UPageHero
      :title="title"
      orientation="horizontal"
      description="Download movies, TV shows, music, photos and other videos from Plex servers you can access. Save them on your computer, home server or NAS."
      :ui="pageHeroUi">
      <template #links>
        <UButton
          label="Donate"
          to="/donate"
          size="lg"
          icon="i-lucide-hand-coins"
          color="neutral"
          variant="subtle" />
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
        <div class="flex flex-col items-center justify-center lg:items-start">
          <span class="sr-only">Reaparr Plex media downloader</span>
          <ReaparrLogo
            :size="96"
            aria-hidden="true"
            class="my-2" />
          <ReaparrLogoTitle
            aria-hidden="true"
            :height="80" />
        </div>
      </template>
      <UModal
        v-model:open="trailerOpen"
        title="Reaparr launch trailer"
        description="Watch the trailer or open it on its own page."
        :ui="{ content: 'max-w-5xl z-[100]', overlay: 'z-[99] bg-black/90', description: 'sr-only', body: 'p-0 sm:p-0' }">
        <button
          type="button"
          class="group relative overflow-hidden rounded-xl border border-default hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <img
            :src="trailerPoster"
            width="1600"
            height="900"
            alt=""
            fetchpriority="high"
            class="block w-full group-hover:brightness-110">
          <span class="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-black/80 px-3 py-3 font-semibold text-white">
            <UIcon
              name="i-lucide-play"
              class="size-5 text-primary" />
            Watch trailer · 1:49
          </span>
        </button>
        <template #body>
          <TrailerPlayer
            v-if="trailerOpen"
            play-on-open />
        </template>
      </UModal>
      <template #bottom>
        <LazyStarsBg />
      </template>
    </UPageHero>
    <UContainer>
      <ScreenshotsMarquee />
    </UContainer>

    <div>
      <UPageSection
        v-bind="pageSectionUi"
        title="Download files from Plex for your own library"
        description="Plex’s offline downloads stay in the Plex app. Reaparr saves files in folders you choose, so you can play them outside Plex or add them to your own server."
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
        title="Find the episodes you’re missing"
        description="Reaparr compares your collection with other Plex libraries you can access. If you’re two episodes short of a full season, you can download just those two."
        :features="[
          {
            title: 'Browse Plex libraries',
            description: 'Search by title or filter by genre and cast.',
            icon: 'i-lucide-layout-grid',
            to: '/docs/overview/features#library-browsing',
          },
          {
            title: 'Compare your media',
            description: 'See what you own, what’s missing and where a higher-quality copy is available.',
            icon: 'i-lucide-list-filter',
            to: '/docs/overview/features#media-comparison',
          },
          {
            title: 'Choose what to download',
            description: 'Check the total size and pick a folder before you start.',
            icon: 'i-lucide-hard-drive-download',
            to: '/docs/overview/features#download-selection',
          },
        ]">
        <ProseImg
          src="/img/screenshots/silver-nova-tv-episode-selection.avif"
          width="800"
          height="450"
          sizes="480px 480:800px lg:600px"
          loading="lazy"
          class="w-full rounded-xl border border-default"
          alt="Selecting individual episodes of Shadows of the City" />
      </UPageSection>

      <!-- Download Features -->
      <UPageSection
        v-bind="pageSectionUiReverse"
        orientation="horizontal"
        headline="Downloads"
        title="One queue per Plex server"
        description="Reaparr downloads one item at a time from each server. If you have access to several servers, they can all send files at once."
        :features="[
          {
            title: 'Pause and resume direct downloads',
            description: 'If a server goes offline, the transfer resumes when it comes back.',
            icon: 'i-lucide-pause',
            to: '/docs/overview/features#download-management',
          },
          {
            title: 'Schedule speed limits',
            description: 'Limit downloads during work hours and lift the cap overnight.',
            icon: 'i-lucide-clock',
            to: '/docs/overview/features#speed-schedule',
          },
        ]">
        <ProseImg
          src="/img/screenshots/silver-nova-downloads-progress.avif"
          width="800"
          height="450"
          sizes="480px 480:800px lg:600px"
          loading="lazy"
          class="w-full rounded-xl border border-default"
          alt="Silver Nova download queue with Voidwalker in progress and four movies waiting" />
      </UPageSection>

      <!-- Multi account support -->
      <UPageSection
        v-bind="pageSectionUi"
        orientation="horizontal"
        headline="Accounts"
        title="Browse all your Plex accounts in one place"
        description="Connect the accounts you use for different servers. Switch libraries without signing out of Plex."
        :features="[
          {
            title: 'Connect multiple accounts',
            description: 'Browse the servers shared with each account.',
            icon: 'i-lucide-users',
            to: '/docs/overview/features#multiple-plex-accounts',
          },
          {
            title: 'Rename or hide libraries',
            description: 'Give two libraries called Movies different names in Reaparr without changing them in Plex.',
            icon: 'i-lucide-folder-open',
            to: '/docs/overview/features#organize-plex',
          },
        ]">
        <ProseImg
          src="/img/screenshots/silver-nova-settings-accounts.avif"
          width="800"
          height="450"
          sizes="480px 480:800px lg:600px"
          loading="lazy"
          class="w-full rounded-xl border border-default"
          alt="Account settings" />
      </UPageSection>

      <!-- Sonarr/Radarr integration -->
      <UPageSection
        v-bind="pageSectionUiReverse"
        orientation="horizontal"
        headline="Integration"
        title="Automate downloads with Sonarr and Radarr"
        description="Sonarr looks for episodes and Radarr looks for movies. Reaparr searches your Plex libraries and downloads the matches they select."
        :features="[
          {
            title: 'Import completed downloads',
            description: 'Reaparr leaves the files in the download folder for Sonarr or Radarr to import.',
            icon: 'i-lucide-folder-input',
            to: '/docs/overview/features#sonarr-and-radarr',
          },
          {
            title: 'Get notified when a download finishes',
            description: 'Send selected events to Apprise or a custom webhook.',
            icon: 'i-lucide-bell',
            to: '/docs/overview/features#notifications',
          },
        ]"
        :links="[
          {
            label: 'Set up Sonarr and Radarr',
            to: '/docs/integration/sonarr-radarr',
            icon: 'i-lucide-arrow-right',
            trailing: true,
            color: 'neutral',
            variant: 'subtle',
          },
        ]">
        <ProseImg
          src="/img/screenshots/silver-nova-settings-integrations.avif"
          width="800"
          height="450"
          sizes="480px 480:800px lg:600px"
          loading="lazy"
          class="w-full rounded-xl border border-default"
          alt="Integration settings" />
      </UPageSection>

      <!-- Multi language support -->
      <UPageSection
        v-bind="pageSectionUi"
        orientation="horizontal"
        headline="Languages"
        title="Use Reaparr in your language"
        description="Choose a language for the menus and settings, including English, French, German and Polish."
        :features="[
          {
            title: 'See language options',
            description: 'Find the language selector or help translate Reaparr.',
            icon: 'i-lucide-languages',
            to: '/docs/overview/features#interface-languages',
          },
        ]">
        <ProseImg
          src="/img/screenshots/silver-nova-settings-language.avif"
          width="800"
          height="450"
          sizes="480px 480:800px lg:600px"
          loading="lazy"
          class="w-full rounded-xl border border-default"
          alt="UI language settings" />
      </UPageSection>

      <!-- Deployment support -->
      <UPageSection
        v-bind="pageSectionUiReverse"
        orientation="horizontal"
        headline="Installation"
        title="Run Reaparr on your computer or NAS"
        description="Install the desktop app on Windows, macOS or Linux, or use Docker on a server, Unraid or Synology."
        :features="[
          {
            title: 'Choose an installation method',
            description: 'Find the guide for the device that will store your downloads.',
            icon: 'i-lucide-monitor',
            to: '/docs/overview/features#platforms',
          },
          {
            title: 'Check the queue from your phone',
            description: 'Open Reaparr in your browser while downloads run on your computer or server.',
            icon: 'i-lucide-smartphone',
            to: '/docs/overview/features#phone-access',
          },
        ]">
        <ProseImg
          src="/img/screenshots/silver-nova-settings-paths-movie.avif"
          width="800"
          height="450"
          sizes="480px 480:800px lg:600px"
          loading="lazy"
          class="w-full rounded-xl border border-default"
          alt="Movie destination folders on your computer or NAS" />
      </UPageSection>

      <UPageCTA
        title="Shut up and take my money!"
        description="Reaparr is free. If it’s helped you fill a gap in your collection, you can support development with a donation."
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
import { trailerPoster } from '~/utils/trailer';

const trailerOpen = ref(false);
const stableVersion = useStableVersion();
const launched = computed(() => Number(stableVersion.value?.slice(1).split('.')[0]) >= 1);

const pageHeroUi = {
  container: 'flex flex-col lg:grid py-10 sm:py-14 lg:py-18 gap-8 sm:gap-y-12',
  wrapper: 'text-center lg:text-start',
  links: 'justify-center lg:justify-start',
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
const downloadUrl = withSiteUrl('/download');
const screenshotUrl = withSiteUrl('/img/screenshots/silver-nova-tv-episode-selection.avif');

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
          {
            '@type': 'WebSite',
            '@id': `${homeUrl.value}#website`,
            name: 'Reaparr',
            url: homeUrl.value,
            publisher: { '@id': `${homeUrl.value}#organization` },
            about: { '@id': `${homeUrl.value}#software` },
          },
          {
            '@type': 'SoftwareApplication',
            '@id': `${homeUrl.value}#software`,
            name: 'Reaparr',
            description,
            url: homeUrl.value,
            applicationCategory: 'MultimediaApplication',
            operatingSystem: ['Windows', 'macOS', 'Linux'],
            downloadUrl: downloadUrl.value,
            screenshot: screenshotUrl.value,
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: 0, url: downloadUrl.value },
            publisher: { '@id': `${homeUrl.value}#organization` },
          },
          {
            '@type': 'Organization',
            '@id': `${homeUrl.value}#organization`,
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
</script>
