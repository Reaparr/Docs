<template>
  <div class="not-prose my-4 rounded-lg border border-default bg-elevated/60 p-3 sm:hidden sm:[&+h2]:mt-0">
    <p class="text-sm/6 text-toned">
      <strong class="text-highlighted">On a phone?</strong>
      Install Reaparr on a computer, server or NAS first. Then manage downloads from your phone’s browser.
    </p>
    <UButton
      class="mt-2"
      :icon="canShare ? 'i-lucide-share-2' : 'i-lucide-copy'"
      :label="canShare ? 'Share installation link' : 'Copy installation link'"
      :loading="busy"
      color="neutral"
      variant="subtle"
      @click="shareInstallLink" />
    <p
      class="mt-2 text-sm break-words empty:hidden"
      role="status">
      {{ feedback }}
    </p>
  </div>
</template>

<script setup lang="ts">
const installUrl = withSiteUrl('/docs/getting-started');
const canShare = ref(false);
const busy = ref(false);
const feedback = ref('');

onMounted(() => {
  canShare.value = typeof navigator.share === 'function';
});

async function shareInstallLink() {
  busy.value = true;
  feedback.value = '';
  try {
    if (canShare.value) {
      try {
        await navigator.share({ title: 'Install Reaparr', url: installUrl.value });
        feedback.value = 'Installation link shared.';
        track('reaparr_install_link_shared', { method: 'native' });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(installUrl.value);
    } catch {
      feedback.value = `Copy this link to open on your computer: ${installUrl.value}`;
      return;
    }
    feedback.value = 'Link copied. Open it on your computer to install Reaparr.';
    track('reaparr_install_link_shared', { method: 'copy' });
  } finally {
    busy.value = false;
  }
}
</script>
