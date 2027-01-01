type AnalyticsWindow = Window & {
  clarity?: (...args: ['event', string] | ['set', string, string]) => void;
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
    // Explicit UTMs take precedence as a set; never forward arbitrary ref values.
    const ref = query.get('ref');
    if (ref && !Object.keys(campaign).length) {
      const referral = [
        ['app', 'reaparr', 'app', 'product_help', 'app'],
        ['update', 'reaparr', 'app', 'product_help', 'update_dialog'],
        ['github', 'github', 'referral', 'launch_trailer', 'org_profile'],
        ['github-readme', 'github.com', 'referral', 'github_readme', 'readme'],
        ['github-release', 'github.com', 'referral', 'github_release', 'release_notes'],
        ['reddit', 'reddit', 'social', 'launch_trailer', 'post'],
        ['youtube', 'youtube', 'video', 'launch_trailer', 'description'],
        ['discord', 'discord', 'community', 'launch_trailer', 'announcement'],
        ['yt-arr', 'youtube', 'video', 'feature_showcase', 'sonarr_radarr'],
        ['yt-mobile', 'youtube', 'video', 'feature_showcase', 'mobile'],
      ].find(([code]) => code === ref);
      if (referral) {
        const [, source, medium, name, content] = referral;
        Object.assign(campaign, { campaign_source: source, campaign_medium: medium, campaign_name: name, campaign_content: content });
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

export function isAnalyticsEnabled() {
  return enabled;
}

export function trackPage(path: string) {
  if (googleEnabled) googleTag('event', 'page_view', { page_location: location.origin + path });
}

export function track(eventName: string, details?: Record<string, string>) {
  if (!enabled) return;
  const { clarity } = window as AnalyticsWindow;
  if (details?.update_version) {
    clarity?.('set', 'update_version', details.update_version);
    if (details.screenshot) clarity?.('set', 'update_screenshot', details.screenshot);
  }
  clarity?.('event', eventName);
  if (!googleEnabled) return;
  const params = { ...details, page_location: location.origin + location.pathname };
  if (eventName.startsWith('reaparr_screenshot_open_')) {
    googleTag('event', 'reaparr_screenshot_open', { ...params, screenshot: eventName.slice('reaparr_screenshot_open_'.length) });
  } else {
    googleTag('event', eventName, params);
  }
}
