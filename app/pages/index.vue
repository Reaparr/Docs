<template>
  <div>
    <UPageHero
      :title="title"
      orientation="horizontal"
      description="Download movies, TV shows, music, photos and other videos from the Plex servers you have access to. Save them on your computer or add them to your own Plex server."
      :ui="pageHeroUi">
      <template #links>
        <UButton
          label="Download Reaparr"
          to="/download"
          size="lg"
          icon="i-lucide-download" />
        <UButton
          label="Get Started"
          to="/docs/getting-started"
          color="neutral"
          variant="subtle"
          size="lg"
          trailing-icon="i-lucide-arrow-right" />
        <UButton
          label="Donate"
          to="/donate"
          size="lg"
          icon="i-lucide-hand-coins"
          color="neutral"
          variant="link" />
        <p class="basis-full text-sm text-toned">
          Windows · macOS · Linux · Docker · Unraid · Synology · Umbrel
        </p>
        <NuxtLink
          v-if="latestUpdate"
          :to="latestUpdate.path"
          class="basis-full text-sm font-semibold text-highlighted underline decoration-primary underline-offset-4 hover:text-primary">
          {{ latestUpdate.title }}
        </NuxtLink>
        <MobileInstallShare class="basis-full text-left" />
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
      <ul
        aria-label="Reaparr community and development"
        class="grid grid-cols-2 gap-1 rounded-xl border border-default bg-elevated/75 p-2 sm:grid-cols-4">
        <li
          v-for="stat in communityStats"
          :key="stat.label">
          <NuxtLink
            :to="stat.to"
            class="group flex h-full flex-col items-center justify-center rounded-lg px-1 py-3 text-center hover:bg-accented focus-visible:outline-2 focus-visible:outline-primary">
            <span class="flex items-center gap-2 text-xl font-bold text-highlighted sm:text-2xl">
              <UIcon
                :name="stat.icon"
                class="size-5 text-primary" />
              {{ stat.value }}
            </span>
            <span class="text-sm text-toned underline-offset-4 group-hover:underline">{{ stat.label }}</span>
          </NuxtLink>
        </li>
      </ul>
    </UContainer>

    <div>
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
          src="/img/screenshots/silver-nova-movies-comparison.avif"
          width="800"
          height="450"
          sizes="480px 480:800px lg:600px"
          loading="lazy"
          class="w-full rounded-xl border border-default"
          alt="Filtering a Plex movie library by missing titles and available quality upgrades" />
      </UPageSection>

      <UContainer>
        <ScreenshotsMarquee />
      </UContainer>
      <UPageSection
        v-bind="pageSectionUi"
        title="Keep the original files"
        description="Plex Downloads lets you watch offline in the Plex app. A direct download with Reaparr gives you the original file. Save it in your Movies folder, open it in VLC or copy it to your NAS."
        :links="[
          { label: 'Download Reaparr', to: '/download', icon: 'i-lucide-download' },
          { label: 'See all features', to: '/docs/overview/features', color: 'neutral', variant: 'subtle' },
        ]" />

      <!-- Download Features -->
      <UPageSection
        v-bind="pageSectionUiReverse"
        orientation="horizontal"
        headline="Downloads"
        title="Multi-threaded downloads from Plex"
        description="Reaparr downloads several parts of a file at once. Each Plex server has its own queue, so you can download a movie from one server while a TV series downloads from another."
        :features="[
          {
            title: 'Automatic resume',
            description: 'If a Plex server goes offline during a direct download, Reaparr resumes where it stopped when the server comes back online.',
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
        title="Run Reaparr on your home server or NAS"
        description="Install Reaparr on Unraid, Synology or Umbrel, or run it in Docker. Start a download from your laptop, then close the lid. Your server does the rest."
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
const { data: updates } = await useUpdates();
const latestUpdate = computed(() => updates.value?.find((post) => post.publishedAt));
const repository = 'https://github.com/Reaparr/Reaparr';
const discord = 'https://discord.com/invite/k2KvDJbnNm';
const communityStats = [
  { label: 'GitHub stars', value: '700+', icon: 'i-lucide-star', to: repository },
  { label: 'Docker pulls', value: '160K+', icon: 'i-simple-icons-docker', to: 'https://hub.docker.com/r/reaparr/reaparr/' },
  { label: 'Discord members', value: '450+', icon: 'i-simple-icons-discord', to: discord },
  { label: 'In development', value: '6 years', icon: 'i-lucide-code', to: '/v1.0' },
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
const screenshotUrl = withSiteUrl('/img/screenshots/silver-nova-movies-comparison.avif');
const helpUrl = withSiteUrl('/docs/getting-started');
const changelogUrl = withSiteUrl('/changelog');
const license = `${repository}/blob/dev/LICENSE`;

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
            alternateName: 'PlexRipper',
            softwareVersion: stableVersion.value?.slice(1),
            license,
            softwareHelp: { '@type': 'WebPage', url: helpUrl.value },
            releaseNotes: changelogUrl.value,
            featureList: ['Plex library comparison', 'Multi-threaded downloads', 'Sonarr and Radarr integration', 'Download speed scheduling'],
            sameAs: repository,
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
            '@type': 'SoftwareSourceCode',
            codeRepository: repository,
            name: 'Reaparr',
            license,
            targetProduct: { '@id': `${homeUrl.value}#software` },
          },
          {
            '@type': 'Organization',
            '@id': `${homeUrl.value}#organization`,
            name: 'Reaparr',
            url: homeUrl.value,
            logo: logoUrl.value,
            sameAs: ['https://github.com/Reaparr', discord],
          },
        ],
      }),
    },
  ],
}));
</script>
