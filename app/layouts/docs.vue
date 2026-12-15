<template>
  <UApp>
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

    <UMain>
      <UContainer>
        <UPage>
          <template #left>
            <UPageAside :ui="{ root: 'lg:h-[calc(100dvh-var(--ui-header-height))] lg:!overflow-hidden', container: 'lg:flex lg:h-full lg:min-h-0 lg:flex-col', topBody: 'px-2' }">
              <template #top>
                <UContentSearchButton :collapsed="false" />
              </template>

              <div class="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pe-6">
                <UContentNavigation
                  :navigation="navigation"
                  highlight />
              </div>
            </UPageAside>
          </template>

          <slot />
        </UPage>
      </UContainer>
    </UMain>
  </UApp>
</template>

<script setup lang="ts">
const route = useRoute();
const trackSearch = useSearchTracking();
const canonicalUrl = withSiteUrl(computed(() => route.path));

useHead(() => ({
  link: [{ rel: 'canonical', href: canonicalUrl.value }],
}));

const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('docs'), {
  transform: (data) => data.find((item) => item.path === '/docs')?.children || [],
});
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('docs'), {
  server: false,
});

const { footerLinks: links } = useNavigation();

const docsNavigation = useDocsNavigation();
docsNavigation.value = navigation.value ?? null;

onUnmounted(() => {
  docsNavigation.value = null;
});
</script>
