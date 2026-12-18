<template>
  <div
    ref="milestones"
    class="mt-8 space-y-6 rounded-xl border border-default bg-elevated px-3 py-6 sm:px-6">
    <section
      v-for="group in groups"
      :key="group.title">
      <h3 class="px-2 text-lg font-semibold text-highlighted">
        {{ group.title }}
      </h3>
      <ul class="mt-2 grid grid-cols-2 gap-1 sm:gap-3 md:grid-cols-4">
        <li
          v-for="stat in group.items"
          :key="stat.label">
          <a
            :href="stat.source"
            class="group flex h-full flex-col items-center gap-1.5 rounded-lg px-1 py-4 text-center hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-primary"
            :aria-label="`${stat.label}: ${numbers.format(stat.value)}`">
            <UIcon
              :name="stat.icon"
              class="size-5 text-muted group-hover:text-highlighted"
              aria-hidden="true" />
            <strong
              class="text-xl tabular-nums sm:text-3xl lg:text-4xl"
              :class="stat.color ?? 'text-highlighted'">
              {{ stat.sign }}{{ numbers.format(Math.round(stat.value * (started ? progress : 1))) }}
            </strong>
            <span class="text-sm text-toned underline-offset-4 group-hover:underline">{{ stat.label }}</span>
          </a>
        </li>
      </ul>
    </section>
    <p class="border-t border-default px-2 pt-5 text-sm leading-relaxed text-toned">
      Before 1.0, we published 47 stable releases and 66 prereleases. Desktop downloads count installers, AppImages and portable archives on GitHub since April 2026, excluding updates. Docker pulls include both
      <a
        class="underline underline-offset-4 hover:text-primary"
        href="https://hub.docker.com/r/plexripper/plexripper">PlexRipper</a> and
      <a
        class="underline underline-offset-4 hover:text-primary"
        :href="docker">Reaparr</a>.
    </p>
  </div>
</template>

<script setup lang="ts">
const repository = 'https://github.com/Reaparr/Reaparr';
const frequency = `${repository}/graphs/code-frequency`;
const releases = `${repository}/releases`;
const docker = 'https://hub.docker.com/r/reaparr/reaparr';
interface Milestone {
  label: string;
  value: number;
  icon: string;
  source: string;
  color?: string;
  sign?: string;
}

const groups: { title: string; items: Milestone[] }[] = [
  {
    title: 'Development',
    items: [
      { value: 8239, label: 'Commits on dev', icon: 'i-lucide-git-commit-horizontal', source: `${repository}/commits/dev/` },
      { value: 3450997, label: 'Lines of code added', icon: 'i-lucide-plus', source: frequency, color: 'text-green-400', sign: '+' },
      { value: 2800282, label: 'Lines of code removed', icon: 'i-lucide-minus', source: frequency, color: 'text-red-400', sign: '−' },
      { value: 650715, label: 'Net lines of code added', icon: 'i-lucide-chart-no-axes-combined', source: frequency, sign: '+' },
    ],
  },
  {
    title: 'Releases and adoption',
    items: [
      { value: 113, label: 'GitHub releases', icon: 'i-lucide-tag', source: releases },
      { value: 430235, label: 'Docker pulls', icon: 'i-simple-icons-docker', source: docker },
      { value: 2445, label: 'Desktop downloads', icon: 'i-lucide-monitor-down', source: releases },
      { value: 705, label: 'GitHub stars', icon: 'i-lucide-star', source: `${repository}/stargazers` },
    ],
  },
];

const numbers = new Intl.NumberFormat('en-US');
const milestones = useTemplateRef('milestones');
const started = ref(false);
const reducedMotion = usePreferredReducedMotion();
const progress = useTransition(() => Number(started.value), {
  duration: 2200,
  disabled: computed(() => reducedMotion.value === 'reduce'),
});
const { stop } = useIntersectionObserver(milestones, ([entry]) => {
  if (!entry?.isIntersecting) return;
  started.value = true;
  stop();
});
</script>
