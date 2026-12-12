<template>
  <ProseTable>
    <ProseThead>
      <ProseTr>
        <ProseTh scope="col">
          Architecture
        </ProseTh>
        <ProseTh scope="col">
          Stable download
        </ProseTh>
        <ProseTh scope="col">
          Dev download
        </ProseTh>
      </ProseTr>
    </ProseThead>
    <ProseTbody>
      <ProseTr
        v-for="build in builds"
        :key="build.stableAsset">
        <ProseTd>{{ build.label }}</ProseTd>
        <ProseTd>
          <ProseA
            :href="stableDownload(build.stableAsset)"
            class="wrap-anywhere">
            {{ build.stableAsset }}
          </ProseA>
        </ProseTd>
        <ProseTd>
          <template v-if="devVersion">
            <ProseA
              :href="`https://github.com/Reaparr/Reaparr/releases/download/${devVersion}/${build.devAsset}`"
              class="wrap-anywhere">
              {{ build.devAsset }}
            </ProseA>
            <span class="block text-sm text-muted">{{ devVersion }}</span>
          </template>
          <span
            v-else-if="status === 'pending'"
            class="text-muted"
            role="status">Loading downloads…</span>
          <ProseA
            v-else
            href="https://github.com/Reaparr/Reaparr/releases"
            target="_blank"
            rel="noreferrer">
            Browse releases
          </ProseA>
        </ProseTd>
      </ProseTr>
    </ProseTbody>
  </ProseTable>
</template>

<script setup lang="ts">
const props = defineProps<{ platform: 'windows' | 'macos' | 'linux' }>();

const { data: badge, status } = await useFetch<{ value?: string }>(
  'https://img.shields.io/github/v/release/Reaparr/Reaparr.json?include_prereleases&filter=v*-dev.*&sort=date',
  { key: 'reaparr-dev-release', server: false, lazy: true, timeout: 5000, retry: 0 },
);

const devVersion = computed(() => {
  const tag = badge.value?.value;
  return typeof tag === 'string' && /^v\d+\.\d+\.\d+-dev\.\d+$/.test(tag) ? tag : null;
});

const builds = {
  windows: [
    { label: 'x64 (Intel or AMD)', stableAsset: 'Reaparr-win-x64-stable-Setup.exe', devAsset: 'Reaparr-win-x64-dev-Setup.exe' },
    { label: 'ARM64', stableAsset: 'Reaparr-win-arm64-stable-Setup.exe', devAsset: 'Reaparr-win-arm64-dev-Setup.exe' },
  ],
  macos: [
    { label: 'Apple silicon (ARM64)', stableAsset: 'Reaparr-osx-arm64-stable-Setup.pkg', devAsset: 'Reaparr-osx-arm64-dev-Setup.pkg' },
    { label: 'Intel (x64)', stableAsset: 'Reaparr-osx-x64-stable-Setup.pkg', devAsset: 'Reaparr-osx-x64-dev-Setup.pkg' },
  ],
  linux: [
    { label: 'x64 (Intel or AMD)', stableAsset: 'Reaparr-linux-x64-stable.AppImage', devAsset: 'Reaparr-linux-x64-dev.AppImage' },
    { label: 'ARM64', stableAsset: 'Reaparr-linux-arm64-stable.AppImage', devAsset: 'Reaparr-linux-arm64-dev.AppImage' },
  ],
}[props.platform];

function stableDownload(assetName: string) {
  return `https://github.com/Reaparr/Reaparr/releases/latest/download/${assetName}`;
}
</script>
