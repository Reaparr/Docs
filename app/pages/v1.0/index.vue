<template>
  <UContainer class="py-10 sm:py-16">
    <article>
      <header class="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div class="space-y-5">
          <time
            datetime="2026-12-18"
            class="font-semibold text-primary">December 18, 2026</time>
          <h1 class="text-5xl font-bold tracking-tight text-highlighted sm:text-6xl">
            Reaparr 1.0
          </h1>
          <p class="text-xl leading-relaxed text-highlighted">
            Six years ago today, I released the first alpha of a Plex downloader called PlexRipper.
            <strong>8,239 commits and 113 releases later, Reaparr 1.0 is finally here.</strong>
          </p>
          <p class="text-lg leading-relaxed text-toned">
            I’ve poured tens of thousands of hours into what started as PlexRipper and became Reaparr. After six hard-fought years, getting to put “1.0” next to that name means the world to me. This is my magnum opus, and I’m damn proud to share it with you.
          </p>
          <p class="text-lg leading-relaxed text-toned">
            Reaparr has become so much more than I ever hoped it would. I can’t put into words how incredible it feels to see people all over the world install my passion project on their own servers and have it just work.
          </p>
          <div class="flex flex-wrap gap-3">
            <UButton
              to="/download"
              icon="i-lucide-download"
              size="lg"
              label="Download Reaparr" />
            <UButton
              to="/changelog"
              size="lg"
              color="neutral"
              variant="subtle"
              label="Full changelog" />
          </div>
        </div>
        <TrailerPlayer class="border border-default shadow-xl" />
      </header>
      <section class="mt-14 border-y border-default py-10 sm:mt-20">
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
        <dl class="my-8 grid grid-cols-2 gap-x-4 gap-y-8 text-center sm:grid-cols-3">
          <div
            v-for="stat in milestones"
            :key="stat.label"
            class="flex flex-col-reverse justify-end gap-2 last:col-span-full">
            <dt class="text-sm text-toned sm:text-base">
              {{ stat.label }}
            </dt>
            <dd class="text-2xl font-bold tabular-nums text-highlighted sm:text-4xl">
              {{ stat.value }}
            </dd>
          </div>
        </dl>
        <p class="mx-auto max-w-3xl text-base leading-relaxed text-muted">
          Before 1.0, we published 47 stable releases and 66 prereleases.
          GitHub’s desktop download counts start in April 2026. They cover installers, AppImages and portable archives, not updates or Docker pulls.
          See the
          <a
            class="underline underline-offset-4 hover:text-primary"
            href="https://github.com/Reaparr/Reaparr/graphs/contributors">contributor graph</a>,
          <a
            class="underline underline-offset-4 hover:text-primary"
            href="https://github.com/Reaparr/Reaparr/graphs/code-frequency">code frequency graph</a>
          and
          <a
            class="underline underline-offset-4 hover:text-primary"
            href="https://github.com/Reaparr/Reaparr/releases">release history</a>.
        </p>
      </section>

      <section class="mx-auto max-w-3xl space-y-6 pt-12 text-lg leading-relaxed text-toned">
        <h2 class="text-3xl font-bold tracking-tight text-highlighted">
          514 bug-fix commits since last stable release
        </h2>
        <p>
          Of the 1,404 commits since the last stable release, more than a third were bug fixes. A few you might notice right away:
        </p>
        <ul class="list-disc space-y-3 pl-6 marker:text-primary">
          <li>Go back to your TV library after opening a show and your filters, sort order and scroll position are still there.</li>
          <li>Resume a download and Reaparr checks how much space you need for the rest of the file, not the whole thing.</li>
          <li>If Plex returns only part of a library during a sync, Reaparr keeps the entries it already has.</li>
        </ul>
      </section>

      <section class="mx-auto max-w-3xl space-y-6 pt-12 text-lg leading-relaxed text-toned">
        <h2 class="text-3xl font-bold tracking-tight text-highlighted">
          To everyone who helped get us here
        </h2>
        <p>
          Whether you’ve been here since the PlexRipper days or just installed your first Dev build, thank you. Every time someone took the time to reproduce a bug, send logs, translate a screen or help a stranger on Discord, it made Reaparr better.
        </p>
        <p>
          A huge thank you to <strong>@lowercaserichard</strong>, <strong>@kratos998</strong>, <strong>@Betamax</strong> and <strong>@setingher</strong> for donating to Reaparr.
          You helped me get Reaparr to 1.0, and I’m incredibly grateful to all four of you.
        </p>
        <p>I want to end by thanking my girlfriend [@LentySprangers](https://github.com/LentySprangers) for always being there and being the greatest support an overly passionate guy can dream of, thank you.</p>
        <p>Jason Landbridge</p>
      </section>

      <section class="mt-14 sm:mt-20">
        <h2 class="text-3xl font-bold tracking-tight text-highlighted sm:text-4xl">
          What’s new in this v1.0 release
        </h2>
        <div
          v-for="(feature, index) in highlights"
          :key="feature.image"
          class="grid items-center gap-6 border-b border-default py-10 lg:grid-cols-5 lg:gap-12 lg:py-14">
          <div
            class="space-y-4 lg:col-span-2"
            :class="{ 'lg:order-last': index % 2 }">
            <h3 class="text-2xl font-semibold tracking-tight text-highlighted sm:text-3xl">
              {{ feature.title }}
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

      <footer class="mx-auto max-w-3xl space-y-6 pt-12 text-lg leading-relaxed text-toned">
        <p>
          Reaparr is free and open source. Run it on Windows, macOS or Linux, or use Docker on your home server, Unraid or Synology NAS. If you’re upgrading, back up your configuration and database first.
        </p>
        <div class="flex flex-wrap gap-3">
          <UButton
            to="/download"
            label="Download Reaparr"
            size="lg"
            icon="i-lucide-download" />
          <UButton
            to="https://discord.com/invite/k2KvDJbnNm"
            label="Join Discord"
            icon="i-simple-icons-discord"
            size="lg"
            color="neutral"
            variant="subtle" />
          <UButton
            to="/donate"
            label="Support Reaparr"
            icon="i-lucide-heart"
            size="lg"
            color="neutral"
            variant="subtle" />
        </div>
      </footer>
    </article>
  </UContainer>
</template>

<script setup lang="ts">
const title = 'Reaparr 1.0: What’s new in the Plex media downloader';
const description = 'Reaparr 1.0 adds full support for Plex music, photos and other videos, plus language filters, scheduled download speeds and notifications.';

useSeoMeta({
  title,
  description,
  ogType: 'article',
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
});
useSocialPreview('trailer', 'Reaparr launch trailer');

const milestones = [
  { value: '8,239', label: 'Commits on the dev branch' },
  { value: '3,450,997', label: 'Lines of code added' },
  { value: '2,800,282', label: 'Lines of code removed' },
  { value: '113', label: 'GitHub releases before 1.0' },
  { value: '300.000+', label: 'Docker pulls' },
  { value: '2,443', label: 'Desktop downloads' },
  { value: '+650,715', label: 'Net change in lines of code' },
];

const highlights = [
  {
    title: 'Full support for music, photos and other videos',
    text: 'Reaparr now supports all five Plex library types. Alongside movies and TV shows, you can download an artist’s entire discography, browse family photos in full screen or pick a recording from Other Videos. Each media type can have its own destination folder.',
    image: '/img/docs/features/plex-media-types-supported.avif',
    width: 1672,
    height: 941,
    caption: 'Reaparr supports movies, TV shows, music, photos and other videos.',
  },
  {
    title: 'Find movies and shows in your language',
    text: 'Want to watch a Japanese film with Dutch subtitles? Choose Japanese under Audio language and Dutch under Subtitle language. You can also search for a dub in your native language without opening every movie to check the audio tracks.',
    image: '/img/screenshots/silver-nova-language-filters.avif',
    width: 806,
    height: 299,
    caption: 'Look for Japanese in the audio menu and Dutch in the subtitle menu.',
  },
  {
    title: 'Keep your favorite filters at the top',
    text: 'Click the star next to a language you use often. The next time you open the filter, your favorites appear first. You can also star genres and countries.',
    image: '/img/screenshots/silver-nova-favorite-languages.avif',
    width: 600,
    height: 448,
    compact: true,
    caption: 'Dutch and English are pinned to the top of the audio language list.',
  },
  {
    title: 'Go straight from a download to its source',
    text: 'Which copy of that movie did you queue? Click its title in Downloads to open the exact entry in the Plex library you picked it from. There’s no need to search each server for the same title again.',
    image: '/img/screenshots/silver-nova-download-source.avif',
    width: 872,
    height: 532,
    caption: 'The link beside Voidwalker takes you back to the movie while it’s still downloading.',
  },
  {
    title: 'Schedule your download speeds',
    text: 'Working from home? Set a speed limit for direct downloads from 9 am to 6 pm on weekdays. Reaparr lifts the scheduled limit after work, so you don’t have to remember to change it back. Individual server limits still apply.',
    image: '/img/screenshots/silver-nova-settings-schedule-editor.avif',
    caption: 'Set speed limits in half-hour blocks for any day of the week.',
  },
  {
    title: 'Trigger automations with Apprise and custom webhooks',
    text: 'Have Apprise send a notification to your phone when a download finishes, or use a webhook to turn a light red when a Plex server goes offline. You choose which events each integration receives.',
    image: '/img/screenshots/silver-nova-settings-notification-events.avif',
    caption: 'In Apprise, choose which download, library, server and account events should send a notification.',
    link: { to: '/docs/configuration/notifications', label: 'Set up Apprise or a webhook' },
  },
  {
    title: 'See what’s on a Plex server',
    text: 'Every Plex server now has its own Server Stats tab. Open Server Settings for the server you want to check, then select Server Stats. Choose Summary to see totals across all indexed libraries or Detailed to see the numbers for each library separately. You can export either view as a PNG.',
    image: '/img/screenshots/silver-nova-server-stats.avif',
    width: 1200,
    height: 1200,
    compact: true,
    caption: 'The Summary view shows 339 TV shows with 18,665 episodes on this server. Server name changed for privacy.',
  },
  {
    title: 'Know when Plex requires a subscription',
    text: 'Some servers require a Plex Pass or Remote Watch Pass for certain downloads. Reaparr now shows which subscriptions your account has. If Plex blocks a download because you need a pass, Reaparr explains why and lets you retry once you have access.',
    image: '/img/screenshots/silver-nova-subscription-badges.avif',
    width: 910,
    height: 342,
    caption: 'The Plex Accounts screen shows which accounts have Plex Pass. Names changed for privacy.',
  },
  {
    title: 'Find the missing tracks on an album',
    text: 'If your copy of an album jumps from track three to track six, Reaparr can now show you where to find tracks four and five. Compare your music library with other Plex servers you can access and download just the songs you’re missing.',
    image: '/img/screenshots/silver-nova-music-selected-tracks.avif',
    caption: 'Select individual tracks and check their audio quality before downloading.',
  },
  {
    title: 'Better search results in Sonarr and Radarr',
    text: 'Sonarr can now find daily episodes by air date and search season zero for specials. When Sonarr or Radarr asks what language a release is in, Reaparr reports the audio tracks Plex lists instead of assuming everything is in English.',
    image: '/img/screenshots/silver-nova-sonarr-radarr.avif',
    width: 1414,
    height: 350,
    caption: 'Check the status of both connections under Settings → Integrations.',
    link: { to: '/docs/integration/sonarr-radarr', label: 'Connect Sonarr and Radarr' },
  },
];
</script>
