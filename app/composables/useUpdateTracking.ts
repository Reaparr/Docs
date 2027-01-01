const minimumReadTime = 30_000;

export function useUpdateTracking(article: Readonly<Ref<HTMLElement | null>>, version: string) {
  const details = { update_version: version };
  const { modalOpen, selectedImage } = useImageModal();

  onMounted(() => {
    const root = article.value;
    if (!root || !isAnalyticsEnabled()) return;
    const body = root.querySelector('.release-body')!;
    track('reaparr_update_view', details);

    watch(modalOpen, (open) => {
      if (!open) return;
      const screenshot = selectedImage.value?.src.match(/^\/img\/updates\/[^/]+\/([\w-]+)\.\w+$/)?.[1];
      if (screenshot) track('reaparr_update_screenshot_open', { ...details, screenshot });
    });

    function trackDownload(event: MouseEvent) {
      if (event.type === 'auxclick' && event.button !== 1) return;
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (link instanceof HTMLAnchorElement && link.origin === location.origin && link.pathname === '/download') {
        track('reaparr_update_download_click', details);
      }
    }
    useEventListener(root, 'click', trackDownload, { capture: true });
    useEventListener(root, 'auxclick', trackDownload, { capture: true });

    let nextPercent = 25;
    let remaining = minimumReadTime;
    let visibleSince = performance.now();
    let timer: number | undefined;
    let completed = false;

    function measure() {
      if (document.hidden || completed) return;
      const { top, height, bottom } = body.getBoundingClientRect();
      if (!height) return;
      while (nextPercent < 100 && window.innerHeight - top >= height * nextPercent / 100) {
        track(`reaparr_update_read_${nextPercent}`, details);
        nextPercent += 25;
      }
      if (bottom > window.innerHeight + 1 || timer !== undefined) return;
      const delay = remaining - (performance.now() - visibleSince);
      if (delay > 0) {
        timer = window.setTimeout(() => {
          timer = undefined;
          measure();
        }, delay);
        return;
      }
      track('reaparr_update_read_complete', details);
      completed = true;
    }

    useEventListener(document, 'visibilitychange', () => {
      if (document.hidden) {
        remaining -= performance.now() - visibleSince;
        clearTimeout(timer);
        timer = undefined;
      } else {
        visibleSince = performance.now();
        measure();
      }
    });
    useEventListener(window, 'scroll', measure, { passive: true });
    useEventListener(window, 'resize', measure);
    onScopeDispose(() => clearTimeout(timer));
    measure();
  });

  return () => track('reaparr_update_share', details);
}
