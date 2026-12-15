import { defineNuxtPlugin } from '#app';

const installer = /^https:\/\/github\.com\/Reaparr\/Reaparr\/releases\/(?:latest\/download|download\/v\d+\.\d+\.\d+-dev\.\d+)\/Reaparr-(win|osx|linux)-(?:x64|arm64)-(stable|dev)(?:-Setup\.(?:exe|pkg)|\.AppImage)$/;
const platforms = { win: 'windows', osx: 'macos', linux: 'linux' } as const;

const setupLinks: Record<string, string> = {
  'https://hub.docker.com/r/reaparr/reaparr/': 'reaparr_docker_hub_click',
  'https://github.com/Reaparr/Reaparr/blob/dev/docker/docker-compose.yml': 'reaparr_docker_compose_reference_click',
  'https://ca.unraid.net/apps?q=reaparr': 'reaparr_unraid_catalog_click',
};

export default defineNuxtPlugin(() => {
  function trackInstallIntent(event: MouseEvent) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!(link instanceof HTMLAnchorElement)) return;

    const { href } = link;
    const match = installer.exec(href);
    const eventName = match
      ? `reaparr_${match[2]}_download_${platforms[match[1] as keyof typeof platforms]}_click`
      : setupLinks[link.origin === location.origin ? link.pathname + link.hash : href];
    if (!eventName) return;

    (window as Window & { clarity?: (action: 'event', name: string) => void }).clarity?.('event', eventName);
  }

  document.addEventListener('click', trackInstallIntent, { capture: true, passive: true });
  document.addEventListener('auxclick', trackInstallIntent, { capture: true, passive: true });
  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      document.removeEventListener('click', trackInstallIntent, true);
      document.removeEventListener('auxclick', trackInstallIntent, true);
    });
  }
});
