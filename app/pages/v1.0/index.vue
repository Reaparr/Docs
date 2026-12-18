<template>
  <UContainer class="py-10 sm:py-16">
    <article>
      <header class="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div class="space-y-5">
          <p class="flex flex-wrap items-baseline gap-x-3 text-sm text-toned">
            <time
              :datetime="published"
              class="font-semibold text-primary">December 18, 2026</time>
            <a
              :href="author.url"
              class="hover:underline">By {{ author.name }}</a>
          </p>
          <h1 class="text-5xl font-bold tracking-tight text-highlighted sm:text-6xl">
            Reaparr 1.0
          </h1>
          <p class="text-xl leading-relaxed text-highlighted">
            Exactly 6 years ago today, I released the first alpha of a Plex downloader called PlexRipper.
            <strong>8,239 commits and 113 releases later, Reaparr 1.0 is finally here.</strong>
          </p>
          <p class="text-lg leading-relaxed text-toned">
            I’ve poured tens of thousands of hours into what started as PlexRipper and became Reaparr. After six hard-fought years, getting to put “1.0” next to that name means the world to me. This is my magnum opus, and I’m damn proud to share it with you.
          </p>
          <p class="text-lg leading-relaxed text-toned">
            Reaparr has become so much more than I ever hoped it would. I can’t put into words how incredible it feels to see people all over the world install my passion project on their devices and have it just work!
          </p>
          <div class="flex flex-wrap gap-3">
            <UButton
              to="/download"
              icon="i-lucide-download"
              size="lg"
              label="Download Reaparr" />
            <UButton
              to="#whats-new"
              size="lg"
              color="neutral"
              variant="subtle"
              trailing-icon="i-lucide-arrow-down"
              label="What’s new in 1.0" />
            <UButton
              to="/changelog"
              size="lg"
              color="neutral"
              variant="link"
              label="Full changelog" />
          </div>
        </div>
        <TrailerPlayer class="border border-default shadow-xl" />
      </header>

      <section class="mt-12 border-b border-default pb-10 sm:mt-16">
        <div class="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-toned">
          <h2 class="text-3xl font-bold tracking-tight text-highlighted">
            Six years to the day
          </h2>
          <p>
            I made the
            <a
              class="underline underline-offset-4 hover:text-primary"
              href="https://github.com/Reaparr/Reaparr/commit/4da31164c0a26198638bef26a0386257844020b7">first commit</a>
            in April 2020. On December 18 that year, I published
            <a
              class="underline underline-offset-4 hover:text-primary"
              href="https://github.com/Reaparr/Reaparr/releases/tag/v0.1.1-alpha">PlexRipper v0.1.1-alpha</a>.
            Exactly six years later, here’s what went into getting to 1.0.
          </p>
        </div>
        <LaunchMilestones />
        <div class="mx-auto max-w-3xl space-y-5 pt-10 text-lg leading-relaxed text-toned">
          <h3 class="text-2xl font-bold tracking-tight text-highlighted">
            What took you six years?
          </h3>
          <p>
            I went back and read the
            <a
              class="underline underline-offset-4 hover:text-primary"
              href="https://github.com/Reaparr/Reaparr/blob/v0.1.1-alpha/README.md#upcoming-features">first alpha’s README</a>.
            My entire list of upcoming features was two bullet points: download music and photos, and let people search and filter their libraries.
          </p>
          <p>
            Well, I can finally cross both of those off.
          </p>
          <p>
            Somewhere along the way, “download music” turned into “compare two copies of an album on different servers and tell me which tracks I’m missing.” I think that explains where a good chunk of those six years went.
          </p>
          <p>
            I also found this
            <a
              class="underline underline-offset-4 hover:text-primary"
              href="https://forums.unraid.net/topic/114103-support-reaparr-a-cross-platform-plex-media-downloader-that-seamlessly-adds-media-from-other-plex-servers-to-your-own/#comment-1038335">screenshot from 2021</a>.
            The entire home page said “WORKING!” Naturally, it was attached to a bug report.
          </p>
        </div>
        <div class="mt-8 grid gap-5 md:grid-cols-2">
          <FeatureScreenshot
            class="my-0 md:[&>button]:aspect-video md:[&>button]:bg-[#333] md:[&>button]:content-start"
            src="/img/screenshots/plexripper-2021-home.avif"
            :width="721"
            :height="215"
            caption="2021 · The PlexRipper home page" />
          <FeatureScreenshot
            class="my-0"
            src="/img/screenshots/silver-nova-movies-posters.avif"
            :width="2880"
            :height="1620"
            caption="2026 · The movie library in Reaparr 1.0" />
        </div>
      </section>

      <section class="mx-auto max-w-3xl space-y-6 pt-12 text-lg leading-relaxed text-toned">
        <h2 class="text-3xl font-bold tracking-tight text-highlighted">
          514 bug-fix commits since the last stable release
        </h2>
        <p>
          Of the 1,404 commits since the last stable release, more than a third were bug fixes! But also performance improvements, new features, translations, documentation and more. I’m proud of every single one of them.
        </p>
      </section>

      <section class="mx-auto max-w-3xl space-y-6 pt-12 text-lg leading-relaxed text-toned">
        <h2 class="text-3xl font-bold tracking-tight text-highlighted">
          To everyone who helped get us here
        </h2>
        <p>
          Whether you’ve been here since the PlexRipper days or just installed your first Dev build, thank you. Every time someone took the time to reproduce a bug, send logs, translate a screen or help a stranger on Discord, it made Reaparr better.
        </p>
        <p class="border-l-2 border-primary pl-5">
          A huge thank you to <strong class="text-highlighted">@lowercaserichard</strong>, <strong class="text-highlighted">@kratos998</strong>, <strong class="text-highlighted">@Betamax</strong> and <strong class="text-highlighted">@setingher</strong> for donating to Reaparr.
          Your support helped me get to 1.0, and I’m incredibly grateful to all four of you.
        </p>
        <p>
          And finally, a very special thank you to my girlfriend.
          Thank you for always being there for me and for being the greatest support an overly passionate developer could ever ask for.
        </p>
        <p class="font-medium text-highlighted">
          Cheers! <br> {{ author.name }}
        </p>
      </section>

      <section class="mt-14 sm:mt-20">
        <h2
          id="whats-new"
          class="scroll-mt-24 text-3xl font-bold tracking-tight text-highlighted sm:text-4xl">
          What’s new in Reaparr 1.0
        </h2>
        <div
          v-for="(feature, index) in highlights"
          :id="feature.id"
          :key="feature.id"
          class="grid scroll-mt-16 items-center gap-6 border-b border-default py-10 lg:grid-cols-5 lg:gap-12 lg:py-14">
          <div
            class="space-y-4 lg:col-span-2"
            :class="{ 'lg:order-last': index % 2 }">
            <h3 class="text-2xl font-semibold tracking-tight text-highlighted sm:text-3xl">
              <a
                :href="`#${feature.id}`"
                class="group hover:text-primary">
                {{ feature.title }}
                <UIcon
                  name="i-lucide-link"
                  class="size-4 text-muted group-hover:text-primary"
                  aria-hidden="true" />
              </a>
            </h3>
            <p class="text-lg leading-relaxed text-toned">
              {{ feature.text }}
            </p>
            <ULink
              v-if="feature.link"
              :to="feature.link.to"
              class="inline-flex items-center gap-2 font-medium text-primary underline underline-offset-4">
              {{ feature.link.label }}
              <UIcon name="i-lucide-arrow-right" />
            </ULink>
          </div>
          <FeatureScreenshot
            class="my-0 lg:col-span-3"
            :src="feature.image"
            :class="{ 'mx-auto w-full max-w-md': feature.compact }"
            :width="feature.width ?? 2880"
            :height="feature.height ?? 1620"
            :caption="feature.caption" />
        </div>
      </section>

      <footer class="space-y-10 pt-12">
        <div class="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-toned">
          <h2 class="text-3xl font-bold tracking-tight text-highlighted">
            So, what’s next?
          </h2>
          <p>
            It took me six years to cross those <a
              class="underline underline-offset-4 hover:text-primary"
              href="https://github.com/Reaparr/Reaparr/blob/v0.1.1-alpha/README.md#upcoming-features">two bullet points</a> off my list.
          </p>
          <p>
            Plex was the first media server I wanted Reaparr to support. It won’t be the last. My long-term plans include support for Jellyfin, Emby and Silo.
            I want you to be able to browse, compare and download media across all four, even if you run Jellyfin at home and your friends use Plex.
          </p>
          <p>
            Getting to 1.0 was a huge personal milestone, but in many ways I feel like I’m just getting started. One thing won’t change: Reaparr will remain free and open source.
          </p>
          <p>
            If you’d like to follow along, keep an eye on the
            <a
              class="underline underline-offset-4 hover:text-primary"
              href="https://github.com/Reaparr/Reaparr/releases">releases on GitHub</a>
            or come say hello on
            <a
              class="underline underline-offset-4 hover:text-primary"
              href="https://discord.com/invite/k2KvDJbnNm">Discord</a>.
            I’d love to hear what you’re running at home and what you’d like me to tackle next.
          </p>
          <p class="font-semibold text-highlighted">
            Here’s to the next six years!
          </p>
        </div>
        <UPageCTA
          title="Download Reaparr 1.0"
          description="Install Reaparr on Windows, macOS or Linux, or run it with Docker on your home server or NAS."
          :links="[
            { label: 'Download Reaparr', to: '/download', icon: 'i-lucide-download', size: 'xl' },
            { label: 'Join Discord', to: 'https://discord.com/invite/k2KvDJbnNm', icon: 'i-simple-icons-discord', color: 'neutral', variant: 'subtle', size: 'xl' },
            { label: 'Support Reaparr', to: '/donate', icon: 'i-lucide-heart', color: 'neutral', variant: 'subtle', size: 'xl' },
          ]" />
        <div class="flex flex-wrap items-center justify-center gap-2">
          <span class="mr-2 font-medium text-toned">Share this release</span>
          <UButton
            label="Copy link"
            icon="i-lucide-link"
            color="neutral"
            variant="ghost"
            @click="copyLink" />
          <UButton
            label="Reddit"
            icon="i-simple-icons-reddit"
            color="neutral"
            variant="ghost"
            :to="`https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`"
            target="_blank" />
          <UButton
            label="X"
            icon="i-simple-icons-x"
            color="neutral"
            variant="ghost"
            :to="`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`"
            target="_blank" />
          <UButton
            v-if="canShare"
            label="Share…"
            icon="i-lucide-share-2"
            color="neutral"
            variant="ghost"
            @click="shareRelease" />
        </div>
      </footer>
    </article>
  </UContainer>
</template>

<script setup lang="ts">
const title = 'Reaparr 1.0: What’s new in the Plex media downloader';
const description = 'Reaparr 1.0 adds full support for Plex music, photos and other videos, plus language filters, scheduled download speeds and notifications.';
const published = '2026-12-18';
const author = { '@type': 'Person', name: 'Jason Landbridge', url: 'https://github.com/JasonLandbridge' };
const url = withSiteUrl('/v1.0');
const homeUrl = withSiteUrl('/');
const encodedUrl = computed(() => encodeURIComponent(url.value));
const encodedTitle = encodeURIComponent(title);
const toast = useToast();
const { share, isSupported: canShare } = useShare();

async function copyLink() {
  try {
    await navigator.clipboard.writeText(url.value);
    toast.add({ title: 'Link copied!', color: 'success' });
  } catch {
    toast.add({ title: 'Copy this link to share the release', description: url.value });
  }
}

async function shareRelease() {
  try {
    await share({ title, url: url.value });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return;
    toast.add({ title: 'Couldn’t open sharing', description: url.value, color: 'error' });
  }
}

useSeoMeta({
  title,
  description,
  ogType: 'article',
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
});
const image = useSocialPreview('v1.0', 'Reaparr 1.0: Six years in the making. The movie library on December 18, 2026.');

useHead(() => ({
  meta: [
    { name: 'author', content: author.name },
    { property: 'article:author', content: author.url },
    { property: 'article:published_time', content: published },
  ],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url.value}#article`,
      mainEntityOfPage: url.value,
      headline: title,
      description,
      image: image.value,
      datePublished: published,
      author,
      publisher: { '@id': `${homeUrl.value}#organization`, '@type': 'Organization', name: 'Reaparr' },
      about: { '@id': `${homeUrl.value}#software`, '@type': 'SoftwareApplication', name: 'Reaparr' },
    }),
  }],
}));

const highlights = [
  {
    id: 'media-types',
    title: 'Music, photos and home videos are fully supported',
    text: 'Reaparr now supports all five Plex library types. Alongside movies and TV shows, you can download an artist’s entire discography, browse family photos in full screen or pick a recording from Other Videos. Each media type can have its own destination folder.',
    image: '/img/docs/features/plex-media-types-supported.avif',
    width: 1672,
    height: 941,
    caption: 'Reaparr supports all five Plex library types: Movies, TV Shows, Music, Photos and Other Videos.',
  },
  {
    id: 'language-filters',
    title: 'Filter by audio and subtitle language',
    text: 'Want to watch a Japanese film with Dutch subtitles? Choose Japanese under Audio language and Dutch under Subtitle language. You can also search for a dub in your native language without opening every movie to check the audio tracks.',
    image: '/img/screenshots/silver-nova-language-filters.avif',
    width: 806,
    height: 299,
    caption: 'Look for Japanese in the audio menu and Dutch in the subtitle menu.',
  },
  {
    id: 'favorite-filters',
    title: 'Favorite your most-used filters',
    text: 'Click the star next to a language you use often. The next time you open the filter, your favorites appear first. You can also star genres and countries.',
    image: '/img/screenshots/silver-nova-favorite-languages.avif',
    width: 600,
    height: 448,
    compact: true,
    caption: 'Dutch and English are pinned to the top of the audio language list.',
  },
  {
    id: 'download-source',
    title: 'Jump from a download to its original Plex library',
    text: 'Which copy of that movie did you queue? Click its title in Downloads to open the exact entry in the Plex library you picked it from. There’s no need to search each server for the same title again.',
    image: '/img/screenshots/silver-nova-download-source.avif',
    width: 872,
    height: 532,
    caption: 'The link beside Voidwalker takes you back to the movie while it’s still downloading.',
  },
  {
    id: 'download-scheduling',
    title: 'Automatic download speed scheduling',
    text: 'Working from home? Set a speed limit for direct downloads from 9 am to 6 pm on weekdays. Reaparr lifts the scheduled limit after work, so you don’t have to remember to change it back. Individual server limits still apply.',
    image: '/img/screenshots/silver-nova-settings-schedule-editor.avif',
    caption: 'Set speed limits in half-hour blocks for any day of the week.',
  },
  {
    id: 'notifications',
    title: 'Apprise notifications and custom webhooks',
    text: 'Have Apprise send a notification to your phone when a download finishes, or use a webhook to turn a light red when a Plex server goes offline. You choose which events each integration receives.',
    image: '/img/screenshots/silver-nova-settings-notification-events.avif',
    caption: 'In Apprise, choose which download, library, server and account events should send a notification.',
    link: { to: '/docs/configuration/notifications', label: 'Set up Apprise or a webhook' },
  },
  {
    id: 'server-stats',
    title: 'Detailed Plex server and library statistics',
    text: 'Every Plex server now has its own Server Stats tab. Open Server Settings for the server you want to check, then select Server Stats. Choose Summary to see totals across all indexed libraries or Detailed to see the numbers for each library separately. You can export either view as a PNG.',
    image: '/img/screenshots/silver-nova-server-stats.avif',
    width: 1200,
    height: 1200,
    compact: true,
    caption: 'The Summary view shows 339 TV shows with 18,665 episodes on this server. Server name changed for privacy.',
  },
  {
    id: 'plex-pass',
    title: 'Plex Pass and Remote Watch Pass detection',
    text: 'Some servers require a Plex Pass or Remote Watch Pass for certain downloads. Reaparr now shows which subscriptions your account has. If Plex blocks a download because you need a pass, Reaparr explains why and lets you retry once you have access.',
    image: '/img/screenshots/silver-nova-subscription-badges.avif',
    width: 910,
    height: 342,
    caption: 'The Plex Accounts screen shows which accounts have Plex Pass. Names changed for privacy.',
  },
  {
    id: 'missing-tracks',
    title: 'Find missing tracks in your music collection',
    text: 'If your copy of an album jumps from track three to track six, Reaparr can now show you where to find tracks four and five. Compare your music library with other Plex servers you can access and download just the songs you’re missing.',
    image: '/img/screenshots/silver-nova-music-selected-tracks.avif',
    caption: 'Select individual tracks and check their audio quality before downloading.',
  },
  {
    id: 'sonarr-radarr',
    title: 'Improved Sonarr and Radarr integration',
    text: 'Sonarr can now find daily episodes by air date and search season zero for specials. When Sonarr or Radarr asks what language a release is in, Reaparr reports the audio tracks Plex lists instead of assuming everything is in English.',
    image: '/img/screenshots/silver-nova-sonarr-radarr.avif',
    width: 1414,
    height: 350,
    caption: 'Check the status of both connections under Settings → Integrations.',
    link: { to: '/docs/integration/sonarr-radarr', label: 'Connect Sonarr and Radarr' },
  },
];
</script>
