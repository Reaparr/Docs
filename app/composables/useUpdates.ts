export function useUpdates() {
  return useAsyncData('updates', () => queryCollection('updates')
    .select('path', 'title', 'description', 'version', 'publishedAt', 'image', 'imageAlt')
    .order('publishedAt', 'DESC')
    .all(),
  );
}

export function updateDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
}
