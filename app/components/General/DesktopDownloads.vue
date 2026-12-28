<template>
  <ProseTable class="@container download-buttons">
    <ProseThead>
      <ProseTr>
        <ProseTh scope="col">
          Architecture
        </ProseTh>
        <ProseTh scope="col">
          Stable
          <span
            v-if="stableVersion"
            class="block text-xs font-normal text-toned @xl:inline @xl:ms-2">{{ stableVersion }}</span>
        </ProseTh>
        <ProseTh scope="col">
          Dev
          <span
            v-if="devVersion"
            class="block text-xs font-normal text-toned @xl:inline @xl:ms-2">{{ devVersion }}</span>
        </ProseTh>
      </ProseTr>
    </ProseThead>
    <ProseTbody>
      <ProseTr
        v-for="build in builds"
        :key="build.stableAsset">
        <ProseTd>
          {{ build.label }}
        </ProseTd>
        <ProseTd>
          <UButton
            :href="stableDownload(build.stableAsset)"
            icon="i-lucide-download"
            class="whitespace-nowrap">
            {{ build.stableAsset }}
          </UButton>
        </ProseTd>
        <ProseTd>
          <UButton
            v-if="devVersion"
            :href="devDownload(build.devAsset)"
            color="neutral"
            variant="subtle"
            icon="i-lucide-download"
            class="whitespace-nowrap">
            {{ build.devAsset }}
          </UButton>
          <span
            v-else-if="status === 'pending'"
            class="text-muted"
            role="status">Loading downloads…</span>
          <UButton
            v-else
            href="https://github.com/Reaparr/Reaparr/releases"
            target="_blank"
            color="neutral"
            variant="subtle"
            icon="i-lucide-external-link"
            label="Releases" />
        </ProseTd>
      </ProseTr>
    </ProseTbody>
  </ProseTable>
</template>

<script setup lang="ts">
const props = defineProps<{ platform: 'windows' | 'macos' | 'linux' }>();
const stableVersion = useStableVersion();

const { data: devBadge, status } = useFetch<{ value?: string }>(
  'https://img.shields.io/github/v/release/Reaparr/Reaparr.json?include_prereleases&filter=v*-dev.*&sort=date',
  { key: 'reaparr-dev-release', server: false, lazy: true, dedupe: 'defer', timeout: 5000, retry: 0 },
);

const devVersion = computed(() => {
  const tag = devBadge.value?.value;
  return typeof tag === 'string' && /^v\d+\.\d+\.\d+-dev\.\d+$/.test(tag) ? tag : null;
});

const builds = {
  windows: [
    { label: 'x64 (Intel or AMD)', stableAsset: 'Reaparr-win-x64-stable-Setup.exe', devAsset: 'Reaparr-win-x64-dev-Setup.exe' },
    { label: 'ARM64', stableAsset: 'Reaparr-win-arm64-stable-Setup.exe', devAsset: 'Reaparr-win-arm64-dev-Setup.exe' },
    { label: 'Portable x64', stableAsset: 'Reaparr-win-x64-stable-Portable.zip', devAsset: 'Reaparr-win-x64-dev-Portable.zip' },
    { label: 'Portable ARM64', stableAsset: 'Reaparr-win-arm64-stable-Portable.zip', devAsset: 'Reaparr-win-arm64-dev-Portable.zip' },
  ],
  macos: [
    { label: 'Apple silicon (ARM64)', stableAsset: 'Reaparr-osx-arm64-stable-Setup.pkg', devAsset: 'Reaparr-osx-arm64-dev-Setup.pkg' },
    { label: 'Intel (x64)', stableAsset: 'Reaparr-osx-x64-stable-Setup.pkg', devAsset: 'Reaparr-osx-x64-dev-Setup.pkg' },
    { label: 'Portable Apple silicon', stableAsset: 'Reaparr-osx-arm64-stable-Portable.zip', devAsset: 'Reaparr-osx-arm64-dev-Portable.zip' },
    { label: 'Portable Intel', stableAsset: 'Reaparr-osx-x64-stable-Portable.zip', devAsset: 'Reaparr-osx-x64-dev-Portable.zip' },
  ],
  linux: [
    { label: 'x64 (Intel or AMD)', stableAsset: 'Reaparr-linux-x64-stable.AppImage', devAsset: 'Reaparr-linux-x64-dev.AppImage' },
    { label: 'ARM64', stableAsset: 'Reaparr-linux-arm64-stable.AppImage', devAsset: 'Reaparr-linux-arm64-dev.AppImage' },
  ],
}[props.platform];

function stableDownload(assetName: string) {
  return `https://github.com/Reaparr/Reaparr/releases/latest/download/${assetName}`;
}

function devDownload(assetName: string) {
  return `https://github.com/Reaparr/Reaparr/releases/download/${devVersion.value}/${assetName}`;
}
</script>

<style scoped>
.download-buttons :deep(:is(th, td)) {
  vertical-align: middle;
}

.download-buttons :deep(:is(th, td):not(:first-child)) {
  width: 40%;
  text-align: center;
}

@container (width < 52rem) {
  .download-buttons :deep(:is(th, td)) {
    padding-inline: 0.5rem;
  }

  .download-buttons :deep(a) {
    padding-inline: 0.5rem;
    font-size: 0.75rem;
  }
}

@container (width < 45rem) {
  .download-buttons :deep(tr) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .download-buttons :deep(th:first-child) {
    display: none;
  }

  .download-buttons :deep(:is(th, td):not(:first-child)) {
    width: auto;
    border-inline-start-width: 1px;
  }

  .download-buttons :deep(td) {
    grid-column: 1 / -1;
    text-align: center;
  }
}

@container (width < 22rem) {
  .download-buttons :deep(a [aria-hidden="true"]) {
    display: none;
  }
}
</style>
