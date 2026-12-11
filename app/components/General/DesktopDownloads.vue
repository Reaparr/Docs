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
          <ProseA
            v-if="devAssets.get(build.devAsset)"
            :href="devAssets.get(build.devAsset)"
            class="wrap-anywhere">
            {{ build.devAsset }}
          </ProseA>
          <span
            v-else-if="!releases && !error"
            class="text-muted"
            role="status">Checking GitHub…</span>
          <ProseA
            v-else-if="error"
            href="https://github.com/Reaparr/Reaparr/releases"
            target="_blank"
            rel="noreferrer">
            Browse releases
          </ProseA>
          <span
            v-else
            class="text-muted">Not available</span>
        </ProseTd>
      </ProseTr>
    </ProseTbody>
  </ProseTable>
</template>

<script setup lang="ts">
type GitHubRelease = {
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  assets: Array<{
    name: string;
    state: string;
    browser_download_url: string;
  }>;
};

const props = defineProps<{ platform: 'windows' | 'macos' | 'linux' }>();

const { data: releases, error } = await useFetch<GitHubRelease[]>(
  'https://api.github.com/repos/Reaparr/Reaparr/releases?per_page=10',
  {
    server: false,
    lazy: true,
  },
);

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

const release = computed(() => [...(releases.value ?? [])]
  .filter((candidate) => candidate.prerelease && !candidate.draft)
  .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
  .find((candidate) => builds.some((build) => candidate.assets.some((asset) =>
    asset.name === build.devAsset && asset.state === 'uploaded'))));

const devAssets = computed(() => new Map(
  (release.value?.assets ?? [])
    .filter((asset) => asset.state === 'uploaded')
    .map((asset) => [asset.name, asset.browser_download_url]),
));

function stableDownload(assetName: string) {
  return `https://github.com/Reaparr/Reaparr/releases/latest/download/${assetName}`;
}
</script>
