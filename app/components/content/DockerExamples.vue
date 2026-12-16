<template>
  <div class="not-prose my-6 space-y-6">
    <div
      role="group"
      aria-label="Docker release channel"
      class="flex flex-wrap items-center gap-2">
      <UButton
        v-for="option in channels"
        :key="option"
        :label="option === 'stable' ? 'Stable' : 'Dev'"
        :aria-pressed="channel === option"
        :variant="channel === option ? 'solid' : 'outline'"
        class="min-h-11"
        @click="channel = option" />
      <code class="text-sm text-toned">{{ image }}</code>
    </div>
    <section
      v-for="example in examples"
      :key="example.id"
      :aria-labelledby="example.id">
      <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3
          :id="example.id"
          class="scroll-mt-24 font-semibold text-highlighted">
          {{ example.title }}
        </h3>
        <UButton
          color="neutral"
          variant="outline"
          class="min-h-11"
          :label="copied === example.code ? 'Copied' : example.label"
          :icon="copied === example.code ? 'i-lucide-check' : 'i-lucide-copy'"
          @click="copy(example.code, example.event)" />
      </div>
      <pre class="overflow-x-auto rounded-lg border border-default bg-elevated p-4 text-sm"><code>{{ example.code }}</code></pre>
      <p
        v-if="failed === example.code"
        role="alert"
        class="mt-2 text-sm text-error">
        Clipboard access failed. Select and copy the example manually.
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const channels = ['stable', 'dev'] as const;
const channel = ref<typeof channels[number]>('stable');
const image = computed(() => `reaparr/reaparr:${channel.value === 'stable' ? 'latest' : 'dev'}`);
const copied = ref('');
const failed = ref('');
let timer: ReturnType<typeof setTimeout>;

onMounted(() => {
  watch(() => route.hash, (hash) => {
    if (hash === '#dev' || hash === '#stable') channel.value = hash === '#dev' ? 'dev' : 'stable';
  }, { immediate: true });
});

watch(channel, () => {
  copied.value = failed.value = '';
});
onUnmounted(() => clearTimeout(timer));

async function copy(code: string, event: string) {
  clearTimeout(timer);
  copied.value = failed.value = '';
  try {
    await navigator.clipboard.writeText(code);
    copied.value = code;
    timer = setTimeout(() => {
      copied.value = '';
    }, 2500);
  } catch {
    failed.value = code;
    return;
  }
  track(event);
  track('reaparr_install_intent', { platform: 'docker', action: event });
}

const examples = computed(() => [
  {
    id: 'option-a-docker-run',
    event: 'reaparr_docker_run_copied',
    title: 'Option A: docker run',
    label: 'Copy command',
    code: `docker run -d \\
  --name Reaparr \\
  -p 7000:7000 \\
  -e PUID=1000 \\
  -e PGID=1000 \\
  -e TZ=America/New_York \\
  -v "$HOME/Reaparr/Config:/Config" \\
  -v "$HOME/Reaparr/Downloads:/Downloads" \\
  -v "$HOME/Reaparr/Movies:/Movies" \\
  -v "$HOME/Reaparr/TvShows:/TvShows" \\
  ${image.value}`,
  },
  {
    id: 'option-b-docker-compose',
    event: 'reaparr_docker_compose_copied',
    title: 'Option B: Docker Compose',
    label: 'Copy Compose file',
    code: `services:
  reaparr:
    container_name: Reaparr
    image: ${image.value}
    ports:
      - '7000:7000'
    restart: unless-stopped
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=America/New_York
      - UNMASKED=false
      # - LOG_LEVEL=DEBUG
    volumes:
      - ./Config:/Config
      - ./Downloads:/Downloads
      - ./Movies:/Movies
      - ./TvShows:/TvShows`,
  },
]);
</script>
