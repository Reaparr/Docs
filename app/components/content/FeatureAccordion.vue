<template>
  <UAccordion
    v-model="openFeatures"
    :items="items"
    type="multiple"
    value-key="slot"
    :unmount-on-hide="false"
    aria-label="Feature highlights">
    <template #default="{ item }">
      <span
        :id="item.slot"
        class="scroll-mt-[calc(var(--ui-header-height)+1rem)]">
        {{ item.label }}
      </span>
    </template>
    <template
      v-for="item in items"
      :key="item.slot"
      #[`${item.slot}-body`]>
      <slot :name="item.slot" />
    </template>
  </UAccordion>
</template>

<script setup lang="ts">
import type { AccordionItem } from '#ui/types';

const props = defineProps<{
  items: (AccordionItem & { slot: string })[];
}>();

const route = useRoute();
const openFeatures = ref<string[]>([]);

onMounted(() => {
  watch(() => route.hash, async (hash) => {
    const feature = hash.slice(1);
    if (!props.items.some((item) => item.slot === feature)) return;

    if (!openFeatures.value.includes(feature)) {
      openFeatures.value = [...openFeatures.value, feature];
    }

    await nextTick();
    document.getElementById(feature)?.scrollIntoView();
  }, { immediate: true });
});
</script>
