<template>
  <div class="not-prose space-y-6">
    <section
      v-for="group in groups"
      :key="group.id"
      :aria-labelledby="group.id"
      class="@container">
      <h3
        :id="group.id"
        class="mb-3 text-sm font-semibold text-muted">
        {{ group.label }}
      </h3>
      <ul class="grid grid-cols-2 gap-3 @sm:grid-cols-3">
        <li
          v-for="platform in group.platforms"
          :key="platform.slug">
          <NuxtLink
            :to="`/docs/installation/${platform.slug}`"
            class="flex min-h-28 touch-manipulation flex-col items-center justify-center gap-3 rounded-lg border border-default bg-default/50 p-3 text-center font-semibold text-highlighted hover:border-primary hover:bg-elevated active:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <UIcon
              :name="platform.icon"
              class="size-9 text-primary"
              aria-hidden="true" />
            {{ platform.label }}
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
const groups = [
  {
    id: 'desktop-app',
    label: 'Desktop app',
    platforms: [
      { slug: 'windows', label: 'Windows', icon: 'i-simple-icons-windows' },
      { slug: 'macos', label: 'macOS', icon: 'i-simple-icons-apple' },
      { slug: 'linux', label: 'Linux', icon: 'i-simple-icons-linux' },
    ],
  },
  {
    id: 'container-or-nas',
    label: 'Container or NAS',
    platforms: [
      { slug: 'docker', label: 'Docker', icon: 'i-simple-icons-docker' },
      { slug: 'unraid', label: 'Unraid', icon: 'i-simple-icons-unraid' },
      { slug: 'synology', label: 'Synology', icon: 'i-simple-icons-synology' },
    ],
  },
];
</script>
