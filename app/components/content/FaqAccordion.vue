<template>
  <UAccordion
    v-model="activeItems"
    :items="items"
    type="multiple"
    :unmount-on-hide="false">
    <template #default="{ item }">
      <span
        :id="item.value"
        class="scroll-mt-[calc(var(--ui-header-height)+1rem)]">
        {{ item.label }}
      </span>
    </template>
    <template #trailing="{ item }">
      <span class="ms-auto flex shrink-0 items-center gap-2">
        <UButton
          v-if="isMounted"
          :icon="copiedItem === item.value ? 'i-lucide-check' : 'i-lucide-link'"
          color="neutral"
          variant="ghost"
          size="xs"
          class="cursor-pointer text-muted hover:text-highlighted"
          :aria-label="`Copy link to ${item.label}`"
          :title="copiedItem === item.value ? 'Link copied!' : 'Copy link to this question'"
          @keydown.stop
          @click.stop.prevent="copyLink(item.value)" />
        <UIcon
          name="i-lucide-chevron-down"
          class="size-5 text-primary transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
      </span>
    </template>
    <template
      v-for="item in items"
      :key="item.value"
      #[`${item.slot}-body`]>
      <slot :name="item.slot" />
    </template>
  </UAccordion>
</template>

<script setup lang="ts">
import type { AccordionItem } from '#ui/types';

interface Props {
  items: (AccordionItem & { slot: string; value: string })[];
}

const props = defineProps<Props>();
const route = useRoute();
const toast = useToast();

const activeItems = ref<string[]>([]);
const copiedItem = ref<string | null>(null);
const isMounted = ref(false);

const copyLink = async (value: string) => {
  const url = `${window.location.origin}${route.path}#${value}`;

  try {
    await navigator.clipboard.writeText(url);
    copiedItem.value = value;
    toast.add({
      title: 'Link copied!',
      description:
        'The link to this question has been copied to your clipboard.',
      icon: 'i-heroicons-check-circle',
      color: 'success',
    });

    // Reset the copied state after 2 seconds
    setTimeout(() => {
      copiedItem.value = null;
    }, 2000);
  } catch (err) {
    toast.add({
      title: 'Failed to copy',
      description: 'Could not copy the link to your clipboard.' + err,
      icon: 'i-heroicons-x-circle',
      color: 'error',
    });
  }
};

onMounted(() => {
  isMounted.value = true;
  watch(() => route.hash, async (hash) => {
    const question = hash.slice(1);
    if (!props.items.some((item) => item.value === question)) return;

    if (!activeItems.value.includes(question)) {
      activeItems.value = [...activeItems.value, question];
    }

    await nextTick();
    document.getElementById(question)?.scrollIntoView();
  }, { immediate: true });
});
</script>
