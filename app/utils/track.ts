export function track(eventName: string) {
  if (import.meta.client) {
    (window as Window & { clarity?: (action: 'event', name: string) => void }).clarity?.('event', eventName);
  }
}
