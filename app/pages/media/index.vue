<template>
  <UContainer class="py-12 sm:py-16">
    <header class="mb-10 max-w-2xl">
      <h1 class="text-balance text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">
        Reaparr in the Wild
      </h1>
      <p class="mt-4 text-pretty text-lg text-toned">
        Thanks to everyone who’s recommended Reaparr, packaged it for a new platform or talked about it on a podcast. You’ll find some of the older mentions under our original name, PlexRipper.
      </p>
    </header>

    <UPageGrid>
      <UPageCard
        v-for="(entry, index) in entries"
        :key="entry.href"
        as="article"
        :to="entry.href"
        :description="entry.description"
        :ui="{ root: 'overflow-hidden bg-default', container: 'gap-0 p-0 sm:p-0', wrapper: 'w-full p-5', header: 'w-full' }">
        <template #header>
          <div class="-mx-5 -mt-5 grid aspect-video place-items-center overflow-hidden border-b border-default bg-elevated">
            <img
              v-if="entry.image"
              :src="`/img/media/${entry.image}.webp`"
              alt=""
              :width="entry.width"
              :height="entry.height"
              :loading="index === 0 ? 'eager' : 'lazy'"
              :fetchpriority="index === 0 ? 'high' : undefined"
              :class="entry.wide ? 'size-full object-cover' : 'h-2/3 w-auto max-w-[75%] object-contain'"
              decoding="async">
            <UIcon
              v-else
              :name="entry.icon"
              aria-hidden="true"
              class="size-16 text-primary" />
          </div>
        </template>

        <template #title>
          <h2 class="text-lg font-semibold text-highlighted">
            {{ entry.title }}
          </h2>
        </template>

        <template #footer>
          <div class="flex w-full items-center justify-between gap-3">
            <UUser
              :name="entry.publisher"
              :description="entry.kind"
              :avatar="{ icon: entry.icon }"
              size="sm" />
            <UIcon
              name="i-lucide-arrow-up-right"
              aria-hidden="true"
              class="size-5 shrink-0 text-primary" />
          </div>
        </template>
      </UPageCard>
    </UPageGrid>
  </UContainer>
</template>

<script setup lang="ts">
const title = 'Reaparr in the Wild';
const description = 'Podcasts, software directories, and community projects that have featured Reaparr, formerly PlexRipper.';

useSeoMeta({ title, ogTitle: title, description, ogDescription: description });

const entries = [
  {
    title: 'Reaparr on Umbrel', publisher: 'Umbrel App Store', kind: 'App listing', icon: 'i-simple-icons-umbrel',
    href: 'https://apps.umbrel.com/app/reaparr',
    description: 'Install Reaparr from the Umbrel App Store and connect it to Sonarr or Radarr on the same Umbrel.',
  },
  {
    title: 'Reaparr for Unraid', publisher: 'Unraid Community Apps', kind: 'App listing', icon: 'i-simple-icons-unraid',
    href: 'https://ca.unraid.net/apps/reaparr-1bmq45414gn61w',
    description: 'The Unraid template lets you choose the web interface port and map your download folders during installation.',
  },
  {
    title: 'The Btrfs Blues', publisher: 'LINUX Unplugged', kind: 'Podcast pick', icon: 'i-lucide-mic',
    href: 'https://linuxunplugged.com/626?t=3810', image: 'linux-unplugged', width: 540, height: 540,
    description: 'Listen to the LINUX Unplugged crew talk about PlexRipper at 1:03:30 in episode 626.',
  },
  {
    title: 'Community Picks', publisher: 'Jupiter Broadcasting', kind: 'Podcast pick index', icon: 'i-lucide-mic',
    href: 'https://www.jupiterbroadcasting.com/community/picks/', image: 'linux-unplugged', width: 540, height: 540,
    description: 'Look for Reaparr or PlexRipper in Jupiter Broadcasting’s collection of listener and host recommendations.',
  },
  {
    title: 'Episode 626 Show Notes', publisher: 'Jupiter Broadcasting', kind: 'Episode notes', icon: 'i-lucide-book-open',
    href: 'https://github.com/selfhostedshow/show-notes/blob/main/docs/linux-unplugged/2025/episode-626.md', image: 'linux-unplugged', width: 540, height: 540,
    description: 'The original notes from the episode, including the PlexRipper links the hosts shared at the time.',
  },
  {
    title: 'Awesome *Arr', publisher: 'Ravencentric', kind: 'Community roundup', icon: 'i-simple-icons-github',
    href: 'https://github.com/Ravencentric/awesome-arr#complimenting-apps',
    description: 'Reaparr made the list of apps that work alongside Sonarr and Radarr.',
  },
  {
    title: 'Awesome README', publisher: 'Matias Singers', kind: 'Project showcase', icon: 'i-simple-icons-github',
    href: 'https://github.com/matiassingers/awesome-readme',
    description: 'Matias Singers picked out the banner, trailer and screenshot gallery in our GitHub README.',
  },
  {
    title: 'Download Management', publisher: 'Selfhost.directory', kind: 'Directory listing', icon: 'i-lucide-folder-down',
    href: 'https://selfhost.directory/project/reaparr',
    description: 'A short explanation of how Sonarr and Radarr use Torznab and the qBittorrent API to download from Plex through Reaparr.',
  },
  {
    title: 'Reaparr Project Profile', publisher: 'Opensaurus', kind: 'Project profile', icon: 'i-lucide-chart-no-axes-combined',
    href: 'https://opensaurus.org/project/reaparr/',
    description: 'Opensaurus tracks how often we update Reaparr and lists the project’s license.',
  },
  {
    title: 'Self-hosting Reaparr', publisher: 'unsubbed.co', kind: 'Directory listing', icon: 'i-lucide-server',
    href: 'https://unsubbed.co/tools/reaparr/',
    description: 'Ivan Protsko lists Reaparr among the media tools you can run on your own server.',
  },
  {
    title: 'Media Management', publisher: 'Awesome Selfhosted', kind: 'Directory listing', icon: 'i-lucide-list',
    href: 'https://github.com/awesome-selfhosted/awesome-selfhosted#media-management', image: 'awesome-selfhosted', width: 460, height: 460,
    description: 'Lists Reaparr alongside self-hosted tools for managing media collections.',
  },
  {
    title: 'Plex Tools', publisher: 'FMHY', kind: 'Community roundup', icon: 'i-lucide-book-open',
    href: 'https://fmhy.net/video-tools/#plex-tools', image: 'fmhy', width: 960, height: 504, wide: true,
    description: 'Includes Reaparr in its roundup of tools for Plex users.',
  },
  {
    title: 'Reaparr Listing', publisher: 'SelfHost Hub', kind: 'Directory listing', icon: 'i-lucide-list',
    href: 'https://selfhost-hub.com/en/plexripper/', image: 'selfhost-hub', width: 180, height: 180,
    description: 'Lists Reaparr in Media Management with its official website, source code, and desktop and Docker platforms.',
  },
  {
    title: 'PlexRipper Project Entry', publisher: 'OpenApps', kind: 'Directory source', icon: 'i-lucide-list',
    href: 'https://github.com/openappssh/openapps/blob/main/projects/media-management/plexripper.mdx',
    description: 'The original PlexRipper entry from the OpenApps directory, still available on GitHub.',
  },
  {
    title: 'Reaparr Helm Chart', publisher: 'TrueCharts', kind: 'Community package', icon: 'i-lucide-package',
    href: 'https://truecharts.org/charts/stable/reaparr/', image: 'truecharts', width: 189, height: 233,
    description: 'Maintains a community Helm chart for running Reaparr on Kubernetes.',
  },
  {
    title: 'Portainer App Catalog', publisher: 'Pi-Hosted', kind: 'Historical listing', icon: 'i-lucide-archive',
    href: 'https://github.com/novaspirit/pi-hosted/blob/master/docs/AppList.md', image: 'pi-hosted', width: 320, height: 320,
    description: 'The Pi-Hosted team included PlexRipper in their collection of Portainer app templates.',
  },
  {
    title: 'PlexRipper Application', publisher: 'NewPush Labs', kind: 'Application documentation', icon: 'i-lucide-book-open',
    href: 'https://labs.newpush.com/applications/PlexRipper.html',
    description: 'An older guide to running PlexRipper with the Pi-Hosted template.',
  },
  {
    title: 'December 8, 2024 Archive', publisher: 'Track Awesome List', kind: 'Historical listing', icon: 'i-lucide-archive',
    href: 'https://www.trackawesomelist.com/2024/12/08/',
    description: 'The day PlexRipper appeared in the Awesome Selfhosted roundup.',
  },
  {
    title: 'Week 49, 2024 Archive', publisher: 'Track Awesome List', kind: 'Historical listing', icon: 'i-lucide-archive',
    href: 'https://www.trackawesomelist.com/2024/49/',
    description: 'PlexRipper and the other projects added to Awesome Selfhosted that week.',
  },
];
</script>
