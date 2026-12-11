<template>
  <UContainer class="py-12 sm:py-16">
    <header class="mb-10 max-w-2xl">
      <h1 class="text-balance text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">
        Reaparr in the Wild
      </h1>
      <p class="mt-4 text-pretty text-lg text-toned">
        A shout-out to the people who talked about Reaparr, listed it, or helped others run it. Some knew us back when we went by PlexRipper.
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
    title: 'The Btrfs Blues', publisher: 'LINUX Unplugged', kind: 'Podcast pick', icon: 'i-lucide-mic',
    href: 'https://linuxunplugged.com/626?t=3810', image: 'linux-unplugged', width: 540, height: 540,
    description: 'Episode 626 features PlexRipper in the Picks segment. The link jumps to the pick at 1:03:30.',
  },
  {
    title: 'Community Picks', publisher: 'Jupiter Broadcasting', kind: 'Podcast pick index', icon: 'i-lucide-mic',
    href: 'https://www.jupiterbroadcasting.com/community/picks/', image: 'linux-unplugged', width: 540, height: 540,
    description: 'Indexes the PlexRipper pick from LINUX Unplugged episode 626. A Reaparr name and link correction has been requested.',
  },
  {
    title: 'Episode 626 Show Notes', publisher: 'Jupiter Broadcasting', kind: 'Episode notes', icon: 'i-lucide-book-open',
    href: 'https://github.com/selfhostedshow/show-notes/blob/main/docs/linux-unplugged/2025/episode-626.md', image: 'linux-unplugged', width: 540, height: 540,
    description: 'Preserves the original PlexRipper pick and documentation links in the separate show-notes archive.',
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
    title: 'PlexRipper Listing', publisher: 'SelfHost Hub', kind: 'Directory listing', icon: 'i-lucide-list',
    href: 'https://selfhost-hub.com/en/plexripper/', image: 'selfhost-hub', width: 180, height: 180,
    description: 'Catalogs the project under its original name, PlexRipper. A Reaparr branding and link update is awaiting review.',
  },
  {
    title: 'PlexRipper Project Entry', publisher: 'OpenApps', kind: 'Directory source', icon: 'i-lucide-list',
    href: 'https://github.com/openappssh/openapps/blob/main/projects/media-management/plexripper.mdx',
    description: 'Lists PlexRipper in its media-management directory. Links to the source entry because the public site is unavailable; a Reaparr update is awaiting review.',
  },
  {
    title: 'Reaparr Helm Chart', publisher: 'TrueCharts', kind: 'Community package', icon: 'i-lucide-package',
    href: 'https://truecharts.org/charts/stable/reaparr/', image: 'truecharts', width: 189, height: 233,
    description: 'Maintains a community Helm chart for running Reaparr on Kubernetes.',
  },
  {
    title: 'Legacy PlexRipper Chart', publisher: 'TrueCharts', kind: 'Historical package', icon: 'i-lucide-archive',
    href: 'https://truecharts.org/charts/stable/plexripper/', image: 'truecharts', width: 189, height: 233,
    description: 'Preserves the older PlexRipper chart. Reaparr has a separate maintained chart; a rename documentation page is awaiting review.',
  },
  {
    title: 'Portainer App Catalog', publisher: 'Pi-Hosted', kind: 'Historical listing', icon: 'i-lucide-archive',
    href: 'https://github.com/novaspirit/pi-hosted/blob/master/docs/AppList.md', image: 'pi-hosted', width: 320, height: 320,
    description: 'Lists PlexRipper in its app catalog. A Reaparr template update with the current image and ARM64 support is awaiting review.',
  },
  {
    title: 'README Examples', publisher: 'Awesome README', kind: 'Community roundup', icon: 'i-lucide-book-open',
    href: 'https://github.com/matiassingers/awesome-readme#examples', image: 'awesome-readme', width: 320, height: 320,
    description: 'Highlights the original PlexRipper README. A Reaparr name, link, and description correction is awaiting review.',
  },
  {
    title: 'December 8, 2024 Archive', publisher: 'Track Awesome List', kind: 'Historical listing', icon: 'i-lucide-archive',
    href: 'https://www.trackawesomelist.com/2024/12/08/',
    description: 'Records the PlexRipper entry in an Awesome Selfhosted update. A homepage-link and star-count correction is awaiting review.',
  },
  {
    title: 'Week 49, 2024 Archive', publisher: 'Track Awesome List', kind: 'Historical listing', icon: 'i-lucide-archive',
    href: 'https://www.trackawesomelist.com/2024/49/',
    description: 'Includes the same PlexRipper mention in the weekly archive. A homepage-link and star-count correction is awaiting review.',
  },
];
</script>
