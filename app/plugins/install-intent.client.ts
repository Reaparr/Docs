import { defineNuxtPlugin } from '#app';
import { containerPlatforms, desktopPlatforms, screenshots } from '~/composables/useGeneral';

const installer = /^https:\/\/github\.com\/Reaparr\/Reaparr\/releases\/(?:latest\/download|download\/v\d+\.\d+\.\d+-dev\.\d+)\/Reaparr-(win|osx|linux)-(?:x64|arm64)-(stable|dev)(?:-Setup\.(?:exe|pkg)|\.AppImage)$/;
const platforms = { win: 'windows', osx: 'macos', linux: 'linux' } as const;

const setupLinks: Record<string, string> = {
  'https://discord.com/invite/k2KvDJbnNm': 'reaparr_discord_click',
  'https://hub.docker.com/r/reaparr/reaparr/': 'reaparr_docker_hub_click',
  'https://github.com/Reaparr/Reaparr/blob/dev/docker/docker-compose.yml': 'reaparr_docker_compose_reference_click',
  'https://ca.unraid.net/apps?q=reaparr': 'reaparr_unraid_catalog_click',
};

const pageEvents: Record<string, string> = {
  '/': 'reaparr_home_view',
  '/trailer': 'reaparr_trailer_view',
  '/docs/overview/features': 'reaparr_features_view',
  '/docs/getting-started': 'reaparr_getting_started_view',
  '/download': 'reaparr_download_view',
};

for (const { slug } of [...desktopPlatforms, ...containerPlatforms]) {
  setupLinks[`/docs/installation/${slug}`] = `reaparr_install_${slug}_click`;
}

export default defineNuxtPlugin(() => {
  const route = useRoute();
  const stop = watch(() => route.path, (path) => {
    const eventName = pageEvents[path];
    if (eventName) track(eventName);
  }, { immediate: true });

  const { modalOpen, selectedImage } = useImageModal();
  const stopGallery = watch(modalOpen, (open) => {
    if (!open) return;
    const src = selectedImage.value?.src;
    const id = src?.match(/\/silver-nova-([a-z0-9-]+)\.avif$/)?.[1];
    if (id && screenshots.some((item) => item.src === src)) {
      track(`reaparr_screenshot_open_${id.replaceAll('-', '_')}`);
    }
  });

  function trackPlayback(event: Event) {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement) || !video.hasAttribute('data-trailer')) return;
    if (event.type === 'playing' && !video.dataset.tracked) {
      video.dataset.tracked = 'true';
      track('reaparr_trailer_started');
    }
    if (!video.dataset.tracked || video.seeking || !Number.isFinite(video.duration) || video.duration <= 0) return;
    if (!video.dataset.midpoint && video.currentTime >= video.duration / 2) {
      video.dataset.midpoint = 'true';
      track('reaparr_trailer_50_percent');
    }
    if (event.type === 'ended' && !video.dataset.completed) {
      video.dataset.completed = 'true';
      track('reaparr_trailer_completed');
    }
  }

  function trackInstallIntent(event: MouseEvent) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!(link instanceof HTMLAnchorElement)) return;

    const { href } = link;
    const match = installer.exec(href);
    const eventName = match
      ? `reaparr_${match[2]}_download_${platforms[match[1] as keyof typeof platforms]}_click`
      : setupLinks[link.origin === location.origin ? link.pathname.replace(/\/$/, '') : href];
    if (eventName) track(eventName);
  }

  document.addEventListener('playing', trackPlayback, true);
  document.addEventListener('timeupdate', trackPlayback, true);
  document.addEventListener('ended', trackPlayback, true);
  document.addEventListener('click', trackInstallIntent, { capture: true, passive: true });
  document.addEventListener('auxclick', trackInstallIntent, { capture: true, passive: true });
  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      stop();
      stopGallery();
      document.removeEventListener('timeupdate', trackPlayback, true);
      document.removeEventListener('playing', trackPlayback, true);
      document.removeEventListener('ended', trackPlayback, true);
      document.removeEventListener('click', trackInstallIntent, true);
      document.removeEventListener('auxclick', trackInstallIntent, true);
    });
  }
});
