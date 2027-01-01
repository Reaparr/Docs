<template>
  <figure class="my-6 overflow-hidden rounded-lg border border-default bg-elevated/50">
    <button
      v-if="src"
      type="button"
      class="block w-full hover:brightness-125 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
      :aria-label="`Enlarge image: ${caption}`"
      aria-haspopup="dialog"
      @click="openModal({ src, text: caption })">
      <img
        v-if="src.startsWith('/img/updates/')"
        :src="src"
        :width="width"
        :height="height"
        :alt="caption"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : 'auto'"
        class="block h-auto w-full">
      <NuxtImg
        v-else
        :src="src"
        sizes="640px sm:960px"
        quality="85"
        :width="width"
        :height="height"
        alt=""
        loading="lazy"
        decoding="async"
        class="mx-auto h-auto max-w-full" />
    </button>
    <div
      v-else
      class="grid aspect-[16/7] min-h-28 place-content-center justify-items-center gap-2 px-4 text-center text-muted">
      <UIcon
        name="i-lucide-image"
        aria-hidden="true"
        class="size-6" />
      <span class="text-sm font-medium">Screenshot placeholder</span>
    </div>
    <figcaption class="border-t border-default px-4 py-3 text-sm text-toned">
      {{ caption }}
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
defineProps<{ caption: string; src?: string; width?: string | number; height?: string | number; eager?: boolean }>();

const { openModal } = useImageModal();
</script>
