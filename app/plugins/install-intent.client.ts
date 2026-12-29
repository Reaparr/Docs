import { defineNuxtPlugin } from '#app';
import { containerPlatforms, desktopPlatforms, screenshotGroups } from '~/composables/useGeneral';

const installer = /^https:\/\/github\.com\/Reaparr\/Reaparr\/releases\/(?:latest\/download|download\/v\d+\.\d+\.\d+-dev\.\d+)\/Reaparr-(win|osx|linux)-(?:x64|arm64)-(stable|dev)(?:-Setup\.(?:exe|pkg)|\.AppImage|-Portable\.zip)$/;
const platforms = { win: 'windows', osx: 'macos', linux: 'linux' } as const;

const setupLinks: Record<string, string> = {
  'https://github.com/sponsors/Reaparr': 'reaparr_donation_intent',
  'https://ko-fi.com/jasonlandbridge': 'reaparr_kofi_donation_intent',
  'https://github.com/Reaparr/Reaparr': 'reaparr_github_click',
  'https://aur.archlinux.org/packages/reaparr-bin': 'reaparr_aur_stable_click',
  'https://aur.archlinux.org/packages/reaparr-dev-bin': 'reaparr_aur_dev_click',
  'https://discord.com/invite/k2KvDJbnNm': 'reaparr_discord_click',
  'https://hub.docker.com/r/reaparr/reaparr/': 'reaparr_docker_hub_click',
  'https://github.com/Reaparr/Reaparr/blob/dev/docker/docker-compose.yml': 'reaparr_docker_compose_reference_click',
  'https://ca.unraid.net/apps?q=reaparr': 'reaparr_unraid_catalog_click',
  'https://apps.umbrel.com/app/reaparr': 'reaparr_umbrel_store_click',
};

const pageEvents: Record<string, string> = {
  '/donate': 'reaparr_donate_view',
  '/': 'reaparr_home_view',
  '/trailer': 'reaparr_trailer_view',
  '/docs/overview/features': 'reaparr_features_view',
  '/docs/getting-started': 'reaparr_getting_started_view',
  '/download': 'reaparr_download_view',
};

for (const { slug, to } of [...desktopPlatforms, ...containerPlatforms]) {
  setupLinks[to] = `reaparr_install_${slug}_click`;
}

const installActions: Record<string, string> = {
  reaparr_docker_hub_click: 'docker',
  reaparr_docker_compose_reference_click: 'docker',
  reaparr_unraid_catalog_click: 'unraid',
  reaparr_umbrel_store_click: 'umbrel',
  reaparr_aur_stable_click: 'linux',
  reaparr_aur_dev_click: 'linux',
};

function trackFeature(id: string, group: string) {
  let feature = 'browsing';
  if (id === 'movies-comparison') feature = 'comparison';
  else if (group === 'Downloads') feature = 'downloads';
  else if (group === 'Settings') feature = 'configuration';
  else if (group === 'Integrations') feature = /apprise|notification|webhook/.test(id) ? 'notifications' : 'automation';
  track('reaparr_feature_interest', { feature });
  track(`reaparr_feature_${feature}`);
}

export default defineNuxtPlugin(() => {
  if (!startAnalytics(useRuntimeConfig().public.gaMeasurementId)) return;
  const route = useRoute();
  const stop = watch(() => route.path, (path) => {
    trackPage(path);
    const eventName = pageEvents[path];
    if (eventName) track(eventName);
  }, { immediate: true });

  const { modalOpen, selectedImage } = useImageModal();
  const stopGallery = watch([modalOpen, selectedImage], ([open, image], [wasOpen]) => {
    if (!open || !image) return;
    const group = screenshotGroups.find(({ images }) => images.some((item) => item.src === image.src));
    const id = image.src.match(/\/silver-nova-([a-z0-9-]+)\.avif$/)?.[1];
    if (!group || !id) return;
    if (!wasOpen) track(`reaparr_screenshot_open_${id.replaceAll('-', '_')}`);
    trackFeature(id, group.name);
  });

  function trackPlayback(event: Event) {
    const video = event.target;
    if (!(video instanceof HTMLVideoElement) || !video.hasAttribute('data-trailer')) return;
    if (event.type === 'playing' && !video.dataset.tracked) {
      video.dataset.tracked = 'true';
      track('reaparr_trailer_started');
    }
    if (!video.dataset.tracked || video.seeking || !Number.isFinite(video.duration) || video.duration <= 0) return;
    let watched = 0;
    const played = video.played;
    for (let i = 0; i < played.length; i++) watched += played.end(i) - played.start(i);
    for (const percent of [25, 50, 75]) {
      const key = `watched${percent}`;
      if (!video.dataset[key] && watched >= video.duration * percent / 100) {
        video.dataset[key] = 'true';
        track(`reaparr_trailer_${percent}_percent`);
      }
    }
    if (event.type === 'ended' && !video.dataset.completed && watched >= video.duration - 0.5) {
      video.dataset.completed = 'true';
      track('reaparr_trailer_completed');
    }
  }

  function observeCopy(button: HTMLButtonElement) {
    const code = button.nextElementSibling;
    if (!(code instanceof HTMLPreElement) || !button.querySelector('[class~="i-lucide:copy"]')) return;
    const text = code.textContent.trim();
    let platform = '';
    if (route.path === '/docs/installation/linux' && /^yay -S reaparr(-dev)?-bin$/.test(text)) platform = 'linux';
    else if (route.path === '/docs/installation/docker' && /^(curl -fL -o ~\/Reaparr\/docker-compose.yml |docker compose -f )/.test(text)) platform = 'docker';
    else if (route.path === '/docs/installation/synology' && text.includes('image: reaparr/reaparr:')) platform = 'synology';
    else if (!text.startsWith('environment:')) return;

    // Nuxt UI changes the icon only after the clipboard write succeeds.
    const observer = new MutationObserver(() => {
      if (!button.querySelector('[class~="i-lucide:copy-check"]')) return;
      observer.disconnect();
      clearTimeout(timeout);
      if (!platform) {
        track('reaparr_environment_example_copied');
        return;
      }
      const action = platform === 'synology' ? 'reaparr_synology_compose_copied' : 'reaparr_install_command_copied';
      track(action, { platform });
      track('reaparr_install_intent', { platform, action });
    });
    const timeout = setTimeout(() => observer.disconnect(), 5000);
    observer.observe(button, { attributes: true, childList: true, subtree: true });
  }

  function trackInstallIntent(event: MouseEvent) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('button');
    if (button && event.type === 'click') observeCopy(button);
    const link = event.target.closest('a[href]');
    if (!(link instanceof HTMLAnchorElement)) return;

    const { href } = link;
    const match = installer.exec(href);
    const eventName = match
      ? `reaparr_${match[2]}_download_${platforms[match[1] as keyof typeof platforms]}_click`
      : setupLinks[link.origin === location.origin ? link.pathname.replace(/\/$/, '') : href];
    if (!eventName) return;
    const details = match ? { format: href.endsWith('.zip') ? 'portable' : 'installer' } : undefined;
    track(eventName, details);
    if (eventName === 'reaparr_docker_hub_click' && route.path === '/') return;
    const platform = match ? platforms[match[1] as keyof typeof platforms] : installActions[eventName];
    if (platform) track('reaparr_install_intent', { platform, action: eventName, ...details });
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
