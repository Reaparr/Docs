<template>
  <UApp>
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-white focus:outline-none">
      Skip to content
    </a>

    <BackGround />
    <ClientOnly>
      <LazyUContentSearch
        :files="files"
        shortcut="meta_k"
        :navigation="navigation"
        :links="links"
        :color-mode="false"
        :fuse="{ resultLimit: 42 }"
        @update:search-term="trackSearch" />
    </ClientOnly>

    <AppHeader />
    <ImageModal />

    <UMain id="main-content">
      <slot />
    </UMain>
  </UApp>
</template>

<script setup lang="ts">
const route = useRoute();
const trackSearch = useSearchTracking();
const canonicalUrl = withSiteUrl(computed(() => route.path));
const homeUrl = withSiteUrl('/');
const { footerLinks: links } = useNavigation();
const currentLink = computed(() => links.find((link) => link.to === route.path));

useHead(() => ({
  link: [{ rel: 'canonical', href: canonicalUrl.value }],
  script: currentLink.value
    ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(breadcrumbs(homeUrl.value, canonicalUrl.value, currentLink.value.label)) }]
    : [],
}));

const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('docs'), {
  transform: (data) => data.find((item) => item.path === '/docs')?.children || [],
});
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('docs'), {
  server: false,
});
</script>
