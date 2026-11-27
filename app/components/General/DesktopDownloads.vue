<template>
  <div class="my-4">
    <p
      v-if="release"
      class="mb-2 text-sm text-muted">
      Latest dev release:
      <a
        class="underline"
        :href="release.html_url"
        target="_blank"
        rel="noreferrer">{{ release.tag_name }}</a>
      — latest changes, may be unstable.
    </p>

    <table class="w-full text-start">
      <thead>
        <tr class="border-b border-default">
          <th
            scope="col"
            class="px-4 py-3 text-sm font-semibold">
            Release channel
          </th>
          <th
            v-for="column in columns"
            :key="column.label"
            scope="col"
            class="px-4 py-3 text-sm font-semibold">
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th
            scope="row"
            class="border-b border-default px-4 py-3 text-sm font-medium">
            Stable — recommended
          </th>
          <td
            v-for="column in columns"
            :key="column.stableAsset"
            class="border-b border-default px-4 py-3 text-sm">
            <a
              class="text-primary underline"
              :href="stableDownload(column.stableAsset)">Download {{ extension }}</a>
          </td>
        </tr>
        <tr>
          <th
            scope="row"
            class="border-b border-default px-4 py-3 text-sm font-medium">
            Dev — may be unstable
          </th>
          <td
            v-for="column in columns"
            :key="column.devAsset"
            class="border-b border-default px-4 py-3 text-sm">
            <a
              v-if="devAssets.get(column.devAsset)"
              class="text-primary underline"
              :href="devAssets.get(column.devAsset)">Download {{ extension }}</a>
            <span
              v-else-if="!releases && !error"
              class="text-muted"
              role="status">Checking GitHub…</span>
            <a
              v-else-if="error"
              class="text-primary underline"
              href="https://github.com/Reaparr/Reaparr/releases"
              target="_blank"
              rel="noreferrer">Browse releases</a>
            <span
              v-else
              class="text-muted">Not available</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
type GitHubRelease = {
  draft: boolean;
  prerelease: boolean;
  tag_name: string;
  html_url: string;
  published_at: string;
  assets: Array<{
    name: string;
    state: string;
    browser_download_url: string;
  }>;
};

const props = defineProps<{ platform: 'windows' | 'macos' }>();

const { data: releases, error } = await useFetch<GitHubRelease[]>(
  'https://api.github.com/repos/Reaparr/Reaparr/releases?per_page=10',
  {
    server: false,
    lazy: true,
  },
);

const columns = props.platform === 'windows'
  ? [
      { label: 'Windows x64 — Intel/AMD', stableAsset: 'Reaparr-win-x64-stable-Setup.exe', devAsset: 'Reaparr-win-x64-dev-Setup.exe' },
      { label: 'Windows ARM64', stableAsset: 'Reaparr-win-arm64-stable-Setup.exe', devAsset: 'Reaparr-win-arm64-dev-Setup.exe' },
    ]
  : [
      { label: 'Apple silicon', stableAsset: 'Reaparr-osx-arm64-stable-Setup.pkg', devAsset: 'Reaparr-osx-arm64-dev-Setup.pkg' },
      { label: 'Intel Mac', stableAsset: 'Reaparr-osx-x64-stable-Setup.pkg', devAsset: 'Reaparr-osx-x64-dev-Setup.pkg' },
    ];

const release = computed(() => [...(releases.value ?? [])]
  .filter((candidate) => candidate.prerelease && !candidate.draft)
  .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
  .find((candidate) => columns.some((column) => candidate.assets.some((asset) =>
    asset.name === column.devAsset && asset.state === 'uploaded'))));

const devAssets = computed(() => new Map(
  (release.value?.assets ?? [])
    .filter((asset) => asset.state === 'uploaded')
    .map((asset) => [asset.name, asset.browser_download_url]),
));

const extension = props.platform === 'windows' ? '.exe' : '.pkg';

function stableDownload(assetName: string) {
  return `https://github.com/Reaparr/Reaparr/releases/latest/download/${assetName}`;
}
</script>
