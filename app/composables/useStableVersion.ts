export function useStableVersion() {
  const { data } = useFetch<{ value?: string }>(
    'https://img.shields.io/github/v/release/Reaparr/Reaparr.json?sort=date',
    { key: 'reaparr-stable-release', server: false, lazy: true, dedupe: 'defer', timeout: 5000, retry: 0 },
  );

  return computed(() => {
    const tag = data.value?.value;
    return typeof tag === 'string' && /^v\d+\.\d+\.\d+$/.test(tag) ? tag : null;
  });
}
