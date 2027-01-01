<template>
  <div class="not-prose rounded-lg border border-default bg-elevated px-4 py-3">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div class="min-w-0">
        <p class="text-xs font-medium text-muted">
          {{ label }}
        </p>
        <code
          ref="valueEl"
          tabindex="-1"
          class="mt-0.5 block break-all rounded-sm font-mono text-base font-semibold text-highlighted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          v-text="value" />
      </div>
      <UButton
        type="button"
        color="neutral"
        variant="outline"
        class="min-h-11 shrink-0 self-start sm:self-auto"
        :label="state === 'copied' ? 'Copied' : buttonLabel"
        :icon="state === 'copied' ? 'i-lucide-check' : 'i-lucide-copy'"
        @click="copyValue" />
    </div>
    <p
      v-if="state === 'error'"
      role="alert"
      class="mt-3 text-sm text-error">
      Clipboard access failed. The value is selected — press Ctrl+C or Command+C to copy it.
    </p>
    <p
      class="sr-only"
      role="status"
      aria-live="polite"
      aria-atomic="true">
      {{ announcement }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string;
  value: string;
  copyLabel?: string;
}>();

const emit = defineEmits<{ copied: [] }>();
const valueEl = ref<HTMLElement | null>(null);
const state = ref<'idle' | 'copied' | 'error'>('idle');
const announcement = ref('');
const buttonLabel = computed(() => props.copyLabel ?? `Copy ${props.label.toLowerCase()}`);
let resetTimer: ReturnType<typeof setTimeout> | undefined;

function clearResetTimer() {
  if (resetTimer) {
    clearTimeout(resetTimer);
    resetTimer = undefined;
  }
}

function resetFeedback() {
  clearResetTimer();
  state.value = 'idle';
  announcement.value = '';
}

function selectValue() {
  const el = valueEl.value;
  if (!el) return;

  el.focus({ preventScroll: true });
  const range = document.createRange();
  range.selectNodeContents(el);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

async function copyValue() {
  resetFeedback();

  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error('Clipboard API is unavailable');
    }
    await navigator.clipboard.writeText(props.value);
  } catch {
    state.value = 'error';
    selectValue();
    return;
  }

  state.value = 'copied';
  announcement.value = `${props.label} copied to clipboard.`;
  emit('copied');
  resetTimer = setTimeout(() => {
    state.value = 'idle';
    announcement.value = '';
  }, 2500);
}

watch(() => props.value, resetFeedback);
onBeforeUnmount(clearResetTimer);
</script>
