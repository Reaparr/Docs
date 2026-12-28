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
      <ul
        class="grid grid-cols-2 gap-3"
        :class="group.platforms.length === 4 ? '@lg:grid-cols-4' : '@sm:grid-cols-3'">
        <li
          v-for="platform in group.platforms"
          :key="platform.slug">
          <NuxtLink
            :to="platform.to"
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
import { containerPlatforms, desktopPlatforms } from '~/composables';

const groups = [
  {
    id: 'desktop-app',
    label: 'Desktop app',
    platforms: desktopPlatforms,
  },
  {
    id: 'container-or-nas',
    label: 'Container or NAS',
    platforms: containerPlatforms,
  },
];
</script>
