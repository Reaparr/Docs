<template>
  <UContainer class="max-w-5xl py-8 sm:py-14">
    <article ref="article">
      <header class="mx-auto max-w-3xl">
        <NuxtLink
          to="/updates"
          class="inline-flex min-h-11 items-center gap-2 text-toned hover:underline">
          <UIcon name="i-lucide-arrow-left" />
          All updates
        </NuxtLink>
        <h1 class="mt-4 text-balance text-4xl font-bold tracking-tight text-highlighted sm:text-5xl">
          {{ post.title }}
        </h1>
        <p class="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-toned">
          By {{ post.author }}
          <time
            v-if="post.publishedAt"
            :datetime="post.publishedAt">{{ updateDate(post.publishedAt) }}</time>
          <span
            v-else
            class="font-semibold text-warning">Local draft · Not published</span>
        </p>
      </header>
      <ContentRenderer
        class="release-body mt-8 text-lg leading-relaxed"
        :value="post" />
      <footer class="mx-auto mt-10 max-w-3xl space-y-5 border-t border-default pt-6">
        <template v-if="post.publishedAt">
          <div class="flex flex-wrap gap-3">
            <UButton
              to="/download"
              label="Download Reaparr" />
            <UButton
              :to="`https://github.com/Reaparr/Reaparr/releases/tag/v${post.version}`"
              color="neutral"
              variant="outline"
              :label="`Release notes for ${post.version}`" />
          </div>
          <CopyableValue
            label="Share this update"
            copy-label="Copy link"
            :value="url"
            @copied="trackShare" />
        </template>
        <NuxtLink
          to="/changelog"
          class="inline-block py-2 underline underline-offset-4 hover:text-primary">Full changelog</NuxtLink>
      </footer>
    </article>
  </UContainer>
</template>

<script setup lang="ts">
const route = useRoute();
const { data, error } = await useAsyncData(`update:${route.path}`, () =>
  queryCollection('updates').path(route.path).first(),
);
if (error.value) throw error.value;
const post = data.value;
if (!post || (!import.meta.dev && !post.publishedAt)) {
  throw createError({ statusCode: 404, statusMessage: 'Update not found', fatal: true });
}
const url = withSiteUrl(post.path);
const article = useTemplateRef<HTMLElement>('article');
const trackShare = useUpdateTracking(article, post.version);
useSeoMeta({
  title: post.title,
  description: post.description,
  author: post.author,
  robots: post.publishedAt ? undefined : 'noindex, nofollow',
  ogType: 'article',
  ogTitle: post.title,
  ogDescription: post.description,
  articlePublishedTime: post.publishedAt,
  twitterTitle: post.title,
  twitterDescription: post.description,
});
useSocialPreview(post.image, post.imageAlt);
</script>

<style scoped>
.release-body :deep(> :not(figure)) {
  max-width: 48rem;
  margin-inline: auto;
}

.release-body :deep(h2) {
  scroll-margin-top: calc(var(--ui-header-height) + 1rem);
}
</style>
