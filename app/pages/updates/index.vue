<template>
  <UContainer class="max-w-6xl py-10 sm:py-16">
    <header class="mb-10 border-b border-default pb-7">
      <h1 class="text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">
        Reaparr updates
      </h1>
      <p class="mt-4 text-lg text-toned">
        {{ description }}
        <NuxtLink
          to="/changelog"
          class="underline underline-offset-4 hover:text-primary">View the full changelog</NuxtLink>.
      </p>
    </header>
    <ul class="divide-y divide-default">
      <li
        v-for="(post, index) in posts"
        :key="post.path">
        <NuxtLink
          :to="post.path"
          class="group grid items-center gap-5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          :class="index === 0 ? 'pb-10 md:grid-cols-2 md:gap-10' : 'py-7 sm:grid-cols-[12rem_1fr]'">
          <img
            v-if="index === 0"
            :src="post.image"
            :alt="post.imageAlt"
            width="1200"
            height="630"
            fetchpriority="high"
            class="h-auto w-full rounded-lg border border-default">
          <time
            v-else-if="post.publishedAt"
            :datetime="post.publishedAt"
            class="self-start text-toned">{{ updateDate(post.publishedAt) }}</time>
          <div>
            <time
              v-if="index === 0 && post.publishedAt"
              :datetime="post.publishedAt"
              class="text-toned">{{ updateDate(post.publishedAt) }}</time>
            <span
              v-if="!post.publishedAt"
              class="text-warning">Local draft</span>
            <h2
              class="text-balance font-bold tracking-tight text-highlighted group-hover:underline underline-offset-4"
              :class="index === 0 ? 'mt-3 text-3xl sm:text-4xl' : 'text-2xl'">
              {{ post.title }}
            </h2>
            <p class="mt-3 max-w-prose leading-relaxed text-toned">
              {{ post.description }}
            </p>
          </div>
        </NuxtLink>
      </li>
    </ul>
  </UContainer>
</template>

<script setup lang="ts">
const { data, error } = await useUpdates();
if (error.value) throw error.value;
if (import.meta.prerender) {
  // Nitro treats the last part of a version like 1.1 as a file extension and skips the link.
  prerenderRoutes((data.value ?? []).filter((post) => post.publishedAt).map((post) => post.path));
}
const posts = computed(() => [
  ...(data.value ?? []).filter((post) => !post.publishedAt),
  ...(data.value ?? []).filter((post) => post.publishedAt),
]);
const title = 'Reaparr updates';
const description = 'See what changed in each stable release, with screenshots and upgrade notes.';
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, twitterTitle: title, twitterDescription: description });
</script>
