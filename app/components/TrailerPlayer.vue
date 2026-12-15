<template>
  <div class="overflow-hidden rounded-lg bg-black text-white">
    <button
      v-if="!started"
      type="button"
      aria-label="Play the Reaparr launch trailer (1 minute 49 seconds)"
      class="block w-full hover:brightness-125 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
      @click="start">
      <img
        :src="trailerPoster"
        alt=""
        width="1600"
        height="900"
        class="block w-full">
    </button>
    <video
      v-else
      ref="player"
      data-trailer
      aria-label="Reaparr launch trailer"
      class="block aspect-video w-full"
      :class="{ 'max-h-[calc(100dvh-12rem)]': playOnOpen }"
      controls
      playsinline
      preload="none"
      @error="failed = true" />
    <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm">
      <label class="flex items-center gap-2">
        Quality
        <select
          v-model="source"
          class="min-h-11 rounded-md border border-white/30 bg-black px-2 text-base hover:border-white"
          @change="switchSource">
          <option
            v-for="quality in trailerSources"
            :key="quality.url"
            :value="quality.url">
            {{ quality.label }}
          </option>
        </select>
      </label>
      <NuxtLink
        v-if="playOnOpen"
        to="/trailer"
        class="inline-flex min-h-11 items-center gap-1 underline underline-offset-4 hover:text-primary">
        Trailer page <UIcon name="i-lucide-arrow-up-right" />
      </NuxtLink>
    </div>
    <p
      v-if="failed"
      role="alert"
      class="px-4 pb-4">
      The trailer couldn’t play. Try a different quality or
      <a
        :href="source"
        class="underline hover:text-primary">open the MP4 directly</a>.
    </p>
  </div>
</template>

<script setup lang="ts">
import { trailerPoster, trailerSources } from '~/utils/trailer';

const props = defineProps<{ playOnOpen?: boolean }>();
const player = useTemplateRef('player');
const source = ref<string>(trailerSources[0].url);
const started = ref(false);
const failed = ref(false);

async function start() {
  started.value = true;
  await nextTick();
  player.value?.focus();
  switchSource();
}

function switchSource() {
  const video = player.value;
  if (!video) return;

  const resume = !video.src || !video.paused || failed.value;
  const position = video.currentTime;
  failed.value = false;
  video.src = source.value;
  video.preload = 'metadata';
  video.currentTime = position;
  if (resume) {
    video.play().catch((error: DOMException) => {
      if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') failed.value = true;
    });
  }
}

onMounted(() => {
  if (props.playOnOpen) start();
});

onBeforeUnmount(() => player.value?.pause());
</script>
