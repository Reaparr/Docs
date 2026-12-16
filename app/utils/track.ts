type AnalyticsWindow = Window & {
  clarity?: (action: 'event', name: string) => void;
  gtag?: (...args: unknown[]) => void;
};

let enabled = false;
let googleEnabled = false;

function googleTag(...args: unknown[]) {
  (window as AnalyticsWindow).gtag?.(...args);
}

export function startAnalytics(measurementId: string) {
  if (import.meta.dev || location.hostname !== 'www.reaparr.rocks' || navigator.webdriver) return false;
  try {
    if (localStorage.getItem('reaparr.analytics.disabled') === '1') return false;
  } catch {
    return false;
  }
  enabled = true;
  googleEnabled = /^G-[A-Z0-9]+$/.test(measurementId);
  const client = window as AnalyticsWindow;
  const queue: string[][] = [];
  client.clarity ??= Object.assign((...args: string[]) => queue.push(args), { q: queue });
  const scripts = [{ src: 'https://www.clarity.ms/tag/vixss7ubk1', async: true }];
  if (googleEnabled) {
    const bootstrap = document.createElement('script');
    bootstrap.textContent = 'window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);}';
    document.head.append(bootstrap);
    googleTag('js', new Date());
    // Attribute the landing visit without sending the full query string or fragment.
    const query = new URLSearchParams(location.search);
    const campaign: Record<string, string> = {};
    for (const key of ['source', 'medium', 'campaign', 'content']) {
      const value = query.get(`utm_${key}`);
      if (value && /^[a-z0-9][a-z0-9_-]{0,63}$/i.test(value)) {
        campaign[key === 'campaign' ? 'campaign_name' : `campaign_${key}`] = value;
      }
    }
    googleTag('config', measurementId, {
      ...campaign,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    });
    scripts.push({ src: `https://www.googletagmanager.com/gtag/js?id=${measurementId}`, async: true });
  }
  useHead({ script: scripts });
  return true;
}

export function trackPage(path: string) {
  if (googleEnabled) googleTag('event', 'page_view', { page_location: location.origin + path });
}

export function track(eventName: string, details?: Record<string, string>) {
  if (!enabled) return;
  (window as AnalyticsWindow).clarity?.('event', eventName);
  if (!googleEnabled) return;
  const params = { ...details, page_location: location.origin + location.pathname };
  if (eventName.startsWith('reaparr_screenshot_open_')) {
    googleTag('event', 'reaparr_screenshot_open', { ...params, screenshot: eventName.slice('reaparr_screenshot_open_'.length) });
  } else {
    googleTag('event', eventName, params);
  }
}
