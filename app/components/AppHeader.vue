<template>
  <UHeader :ui="headerUi">
    <template #left>
      <NuxtLink
        to="/"
        class="flex items-center gap-2">
        <ReaparrLogo :size="32" />
        <span class="hidden sm:block lg:hidden xl:block">
          <ReaparrLogoTitle :height="32" />
        </span>
      </NuxtLink>
    </template>

    <UNavigationMenu
      :items="items"
      orientation="horizontal"
      content-orientation="vertical"
      :color="scrolled ? 'primary' : 'neutral'"
      :ui="navUi"
      class="hidden lg:flex" />

    <template #right>
      <UTooltip
        :delay-duration="0"
        :text="backgroundLabel">
        <UButton
          class="mx-1 cursor-pointer"
          variant="outline"
          :ui="btnUi"
          :icon="showAnimated ? 'mdi:image-off' : 'mdi:image'"
          :aria-label="backgroundLabel"
          @click="toggle" />
      </UTooltip>
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        :ui="{ linkLabel: 'text-white', linkLeadingIcon: 'text-white shrink-0 size-5', linkLabelExternalIcon: 'text-white' }"
        class="-mx-2.5" />

      <UContentNavigation
        v-if="docsNavigation"
        :navigation="docsNavigation"
        class="mt-4 border-t pt-4"
        highlight />
    </template>
  </UHeader>
</template>

<script setup lang="ts">
const { headerItems: items } = useNavigation();
const { isAnimated, toggle } = useBackgroundEffect();
const docsNavigation = useDocsNavigation();

const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
const showAnimated = computed(() => mounted.value && isAnimated.value);
const backgroundLabel = computed(() => showAnimated.value ? 'Switch to static background' : 'Switch to animated background');
const { y } = useWindowScroll();
const scrolled = computed(() => y.value > 32);

const btnUi = computed(() => scrolled.value
  ? { base: 'ring ring-inset ring-primary/50 text-primary hover:bg-primary/10 transition-colors duration-300' }
  : { base: 'ring ring-inset ring-white/50 text-white hover:bg-white/10 transition-colors duration-300' },
);

const headerUi = computed(() => ({
  toggle: `lg:hidden -me-1.5 transition-colors duration-300 ${scrolled.value ? 'text-primary' : 'text-white'}`,
}));

const navUi = computed(() => ({
  viewport: 'bg-neutral-950',
  childLink: 'text-white hover:before:bg-white/10',
  childLinkIcon: 'text-white group-hover:text-white',
  childLinkLabelExternalIcon: 'text-white',
  ...scrolled.value
    ? {
        link: 'group hover:before:bg-primary/10 data-[active]:before:bg-primary/15 data-[active]:before:ring-1 data-[active]:before:ring-primary/50',
        linkLabel: 'text-primary group-data-[active]:text-primary transition-colors duration-300',
        linkLeadingIcon: 'text-primary! group-data-[active]:text-primary! shrink-0 size-5 transition-colors duration-300',
      }
    : {
        linkLabel: 'text-white transition-colors duration-300',
        linkLeadingIcon: 'text-white shrink-0 size-5 transition-colors duration-300',
      },
}));
</script>
