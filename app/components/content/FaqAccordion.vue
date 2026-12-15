<template>
  <UAccordion
    v-model="activeItems"
    :items="filteredItems"
    :hidden="!filteredItems.length"
    class="faq-group"
    type="multiple"
    :unmount-on-hide="false">
    <template #default="{ item }">
      <span
        :id="item.value"
        class="scroll-mt-[calc(var(--ui-header-height)+1rem)]">
        {{ item.label }}
      </span>
    </template>
    <template
      v-for="item in filteredItems"
      :key="item.value"
      #[`${item.slot}-body`]>
      <slot :name="item.slot" />
      <UButton
        :icon="copiedItem === item.value ? 'i-lucide-check' : 'i-lucide-link'"
        color="neutral"
        variant="ghost"
        size="sm"
        class="mt-2 cursor-pointer"
        label="Copy link"
        :aria-label="`Copy link to ${item.label}`"
        @click="copyLink(item.value)" />
    </template>
  </UAccordion>
</template>

<script setup lang="ts">
import type { AccordionItem } from '#ui/types';

interface Props {
  items: (AccordionItem & { label: string; slot: string; value: string })[];
}

const props = defineProps<Props>();
const route = useRoute();
const toast = useToast();
const searchQuery = useState('faq-search-query', () => '');
const searchResults = useState<Record<string, number>>('faq-search-results', () => ({}));

const activeItems = ref<string[]>([]);
const copiedItem = ref<string | null>(null);
const filteredItems = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  return query
    ? props.items.filter((item) => item.label.toLowerCase().includes(query))
    : props.items;
});

watchEffect(() => {
  const groupKey = props.items[0]?.value;
  if (groupKey) searchResults.value[groupKey] = filteredItems.value.length;
});

const copyLink = async (value: string) => {
  const url = `${window.location.origin}${route.path}#${value}`;

  try {
    await navigator.clipboard.writeText(url);
    copiedItem.value = value;
    toast.add({
      title: 'Link copied!',
      description:
        'The link to this question has been copied to your clipboard.',
      icon: 'i-lucide-circle-check',
      color: 'success',
    });

    setTimeout(() => {
      copiedItem.value = null;
    }, 2000);
  } catch (err) {
    toast.add({
      title: 'Failed to copy',
      description: 'Could not copy the link to your clipboard.' + err,
      icon: 'i-lucide-circle-x',
      color: 'error',
    });
  }
};

onMounted(() => {
  watch(() => route.hash, async (hash) => {
    const question = hash.slice(1);
    if (!props.items.some((item) => item.value === question)) return;

    searchQuery.value = '';
    if (!activeItems.value.includes(question)) {
      activeItems.value = [...activeItems.value, question];
    }

    await nextTick();
    document.getElementById(question)?.scrollIntoView();
  }, { immediate: true });
});
</script>

<style scoped>
:global(h2:has(+ .faq-group[hidden])) {
  display: none;
}
</style>
