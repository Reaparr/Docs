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
          to="/v1.0">What’s new in 1.0</NuxtLink>
      </UContainer>
    </aside>
    <UPageHero
      :title="title"
      orientation="horizontal"
      description="Build your own media library from the Plex servers you have access to. Reaparr downloads movies, TV shows, music, photos and other videos to your computer, home server or NAS."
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
        <div class="mt-1 flex basis-full flex-wrap items-center justify-center gap-2 lg:justify-start">
          <a
            v-for="badge in communityBadges"
            :key="badge.href"
            :href="badge.href"
            class="rounded-sm py-1 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <img
              :src="badge.src"
              :alt="badge.alt"
              :width="badge.width"
              height="20"
              class="h-5 object-contain"
              fetchpriority="low">
          </a>
        </div>
      </template>
      <template #top>
        <HeroBackground />
      </template>

      <template #title>
        <div class="flex flex-col items-center justify-center lg:w-fit">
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
        title="Download from Plex and keep the original files"
        description="Plex’s offline downloads stay in the Plex app. With a direct download, Reaparr saves the original file in a folder you choose. Play it in your favorite media player or save it where your own Plex server can find it."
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
        headline="Library comparison"
        title="Find missing episodes and 4K upgrades"
        description="Reaparr automatically compares your Plex library with the others you can access. See which server has the season finale you’re missing or a 4K copy of a movie you own in 1080p."
        :features="[
          {
            title: 'Narrow down a large library',
            description: 'Filter by genre, year or resolution. Switch to table view to compare file sizes and video quality side by side.',
            icon: 'i-lucide-layout-grid',
            to: '/docs/overview/features#library-browsing',
          },
          {
            title: 'See exactly what’s missing',
            description: 'Check individual episodes in a season or tracks on an album, even if you already have most of them.',
            icon: 'i-lucide-list-filter',
            to: '/docs/overview/features#media-comparison',
          },
          {
            title: 'Download only what you need',
            description: 'Select a few episodes or a whole series, check the total size and choose where to save them.',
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
        title="A resilient, multi-threaded download client"
        description="Reaparr can split a large file into parts and download them in parallel. You can also download from several Plex servers at once."
        :features="[
          {
            title: 'Pick up where you left off',
            description: 'Server went offline halfway through a 4K movie? Reaparr automatically resumes the direct download when the server comes back.',
            icon: 'i-lucide-refresh-cw',
            to: '/docs/overview/features#download-management',
          },
          {
            title: 'Track and control each download',
            description: 'Check the speed, progress and time remaining for each file. Pause a direct download whenever you need to and resume it later.',
            icon: 'i-lucide-pause',
            to: '/docs/overview/features#download-management',
          },
          {
            title: 'Set speed limits by server and time of day',
            description: 'Give each server its own speed limit. Set a weekly schedule to cap total bandwidth during work hours and lift that cap overnight.',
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
        title="One place for all your Plex accounts"
        description="Use one account for your own server and another for shared libraries? Connect both to Reaparr and download from either without signing out."
        :features="[
          {
            title: 'Browse shared libraries',
            description: 'Reaparr finds the servers and libraries available to each account when you connect it.',
            icon: 'i-lucide-users',
            to: '/docs/overview/features#multiple-plex-accounts',
          },
          {
            title: 'Tell your “Movies” libraries apart',
            description: 'Rename servers and libraries or hide the ones you never use. Your changes stay in Reaparr and won’t affect anyone else on Plex.',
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
        headline="Automation"
        title="Use Plex as a source for Sonarr and Radarr"
        description="Reaparr works as both an indexer and a download client. Sonarr and Radarr can search your Plex libraries for wanted episodes and movies, then ask Reaparr to download the matches automatically."
        :features="[
          {
            title: 'Let Sonarr and Radarr handle the import',
            description: 'Reaparr reports download progress, then leaves the finished file for Sonarr or Radarr to rename and move into your library.',
            icon: 'i-lucide-folder-input',
            to: '/docs/overview/features#sonarr-and-radarr',
          },
          {
            title: 'Choose which alerts go where',
            description: 'Send download confirmations through Apprise and use a custom webhook to alert you when a Plex server goes offline.',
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
        description="Switch the menus, buttons and settings to English, French, German, Polish or another available language."
        :features="[
          {
            title: 'Help translate Reaparr',
            description: 'Missing your language? Help add it, or fix a translation that doesn’t sound quite right.',
            icon: 'i-lucide-languages',
            to: '/docs/contributing/translating',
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
        title="Let your NAS do the downloading"
        description="Run Reaparr in Docker on your home server, Unraid or Synology NAS. Queue a season from your laptop, close the lid and let the server finish the downloads."
        :features="[
          {
            title: 'Prefer a desktop app?',
            description: 'Install Reaparr directly on Windows, macOS or Linux. You don’t need Docker or a separate server.',
            icon: 'i-lucide-monitor',
            to: '/docs/overview/features#platforms',
          },
          {
            title: 'Manage downloads from your phone',
            description: 'Browse libraries, start downloads and check progress in your phone’s browser. The files stay on the machine running Reaparr.',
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
        description="Finally found that one missing episode? Reaparr is free, but if you’d like to say thanks, a donation helps cover hosting and development costs."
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

const communityBadges = [
  {
    href: 'https://github.com/Reaparr/Reaparr/stargazers',
    src: 'https://img.shields.io/github/stars/Reaparr/Reaparr?style=flat&logo=github&label=GitHub%20stars&color=facc15',
    alt: 'Reaparr stars on GitHub',
    width: 127,
  },
  {
    href: 'https://hub.docker.com/r/reaparr/reaparr/',
    src: 'https://img.shields.io/docker/pulls/reaparr/reaparr?logo=docker&logoColor=white&label=Docker%20pulls&color=0d78d5',
    alt: 'Reaparr pulls on Docker Hub',
    width: 133,
  },
  {
    href: 'https://discord.com/invite/k2KvDJbnNm',
    src: 'https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdiscord.com%2Fapi%2Fv10%2Finvites%2Fk2KvDJbnNm%3Fwith_counts%3Dtrue&query=%24.approximate_member_count&label=Discord&suffix=%20members&logo=discord&logoColor=white&color=5865F2',
    alt: 'Reaparr Discord members — join the server',
    width: 155,
  },
];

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
