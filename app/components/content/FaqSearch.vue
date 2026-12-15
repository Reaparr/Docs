<template>
  <div
    role="search"
    class="my-6 block"
    aria-label="Search frequently asked questions">
    <label
      for="faq-search"
      class="mb-2 block font-medium">Search questions</label>
    <div class="flex flex-wrap items-center gap-2">
      <UInput
        id="faq-search"
        v-model="query"
        type="search"
        name="q"
        placeholder="Search question titles"
        size="xl"
        icon="i-lucide-search"
        class="min-w-0 flex-1"
        @keydown.esc="query = ''" />
      <UButton
        v-if="hasSearch"
        type="button"
        label="Clear search"
        color="neutral"
        variant="outline"
        class="cursor-pointer"
        @click="query = ''" />
    </div>
    <p
      v-if="hasSearch"
      class="mt-2 text-sm text-muted"
      role="status">
      {{ matchCount ? `${matchCount} matching ${matchCount === 1 ? 'question' : 'questions'}` : 'No questions match this search. Try another term or clear the search.' }}
    </p>
  </div>
</template>

<script setup lang="ts">
const query = useState('faq-search-query', () => '');
const results = useState<Record<string, number>>('faq-search-results', () => ({}));
const matchCount = computed(() => Object.values(results.value).reduce((total, count) => total + count, 0));
const hasSearch = computed(() => query.value.trim().length > 0);

onUnmounted(() => {
  query.value = '';
  results.value = {};
});
</script>
