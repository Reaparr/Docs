<template>
  <UAccordion
    v-model="openFeatures"
    :items="items"
    type="multiple"
    value-key="slot"
    :unmount-on-hide="false"
    aria-label="Feature highlights"
    class="my-6 rounded-xl border border-default bg-elevated px-2 py-1 sm:px-3"
    :ui="{
      trigger: 'min-h-11 rounded-md px-3 text-highlighted hover:bg-muted hover:text-primary data-[state=open]:text-primary sm:text-base',
      content: 'motion-reduce:animate-none',
      trailingIcon: 'text-primary motion-reduce:transition-none',
    }">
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
      #[item.slot]>
      <div class="grid gap-4 px-3 pt-1 pb-5 text-sm text-toned sm:text-base [&>p]:my-0 [&>p]:max-w-prose [&>p]:leading-relaxed [&>figure]:my-0">
        <slot :name="item.slot" />
      </div>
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
