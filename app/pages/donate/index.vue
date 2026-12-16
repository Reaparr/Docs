<template>
  <UContainer
    v-if="page"
    class="max-w-5xl py-10 sm:py-14">
    <header class="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">
        {{ page.title }}
      </h1>
      <p class="mt-4 text-pretty text-lg text-toned">
        {{ page.description }}
      </p>
    </header>

    <div class="grid gap-5 md:grid-cols-2">
      <UPageCard
        v-for="option in options"
        :key="option.to"
        :description="option.description"
        :ui="{ footer: 'w-full pt-6', description: 'text-base text-toned' }">
        <template #title>
          <h2 class="flex items-center gap-3 text-xl font-semibold">
            <UIcon
              :name="option.icon"
              class="size-8 shrink-0"
              aria-hidden="true" />
            {{ option.title }}
          </h2>
        </template>
        <template #footer>
          <UButton
            :to="option.to"
            :label="option.label"
            target="_blank"
            trailing-icon="i-lucide-arrow-up-right"
            size="xl"
            block />
        </template>
      </UPageCard>
    </div>

    <section class="my-10 sm:my-12">
      <h2 class="text-2xl font-semibold text-highlighted">
        What your support pays for
      </h2>
      <ul class="mt-5 grid gap-6 sm:grid-cols-3">
        <li
          v-for="benefit in benefits"
          :key="benefit.title">
          <h3 class="flex items-center gap-2 font-semibold text-highlighted">
            <UIcon
              :name="benefit.icon"
              class="size-5 shrink-0 text-primary"
              aria-hidden="true" />
            {{ benefit.title }}
          </h3>
          <p class="mt-2 text-pretty text-toned">
            {{ benefit.description }}
          </p>
        </li>
      </ul>
    </section>

    <section class="flex flex-wrap items-center justify-between gap-5 border-t border-default pt-8">
      <div class="max-w-xl">
        <h2 class="text-xl font-semibold text-highlighted">
          Other ways to help
        </h2>
        <p class="mt-2 text-pretty text-toned">
          Report a bug, translate Reaparr into your language or help another user get set up. Thanks for being part of the project.
        </p>
      </div>
      <UButton
        to="/docs/contributing/overview"
        label="See how to contribute"
        trailing-icon="i-lucide-arrow-right"
        size="lg"
        color="neutral"
        variant="subtle" />
    </section>
  </UContainer>
</template>

<script setup lang="ts">
const { data: page } = await useAsyncData('donate', () =>
  queryCollection('donate').first(),
);

const options = [
  {
    title: 'GitHub Sponsors',
    description: 'Sponsor the Reaparr project directly. Your contribution helps cover the ongoing costs of building and maintaining Reaparr.',
    icon: 'i-simple-icons-github',
    label: 'Sponsor Reaparr on GitHub',
    to: 'https://github.com/sponsors/Reaparr',
  },
  {
    title: 'Ko-fi',
    description: 'Want to say thanks to the developer? Send a personal tip to Jason Landbridge and leave a note about how you use Reaparr.',
    icon: 'i-simple-icons-kofi',
    label: 'Buy Jason a coffee on Ko-fi',
    to: 'https://ko-fi.com/jasonlandbridge',
  },
];

const benefits = [
  {
    title: 'Development',
    description: 'Time to build new features, fix bugs and keep the installation guides up to date.',
    icon: 'i-lucide-code-2',
  },
  {
    title: 'Hosting and testing',
    description: 'Hosting for this website and the test environments used to check new releases.',
    icon: 'i-lucide-server',
  },
  {
    title: 'Developer tools',
    description: 'Subscriptions for the software and AI coding tools used to develop Reaparr.',
    icon: 'i-lucide-wrench',
  },
];

const title = page.value?.seo?.title || page.value?.title;
const description = page.value?.seo?.description || page.value?.description;

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
});
</script>
