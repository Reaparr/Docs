export function useSearchTracking() {
  const { open } = useContentSearch();
  let tracked = false;

  watch(open, () => {
    tracked = false;
  });

  return (term: string) => {
    if (!term.trim()) {
      tracked = false;
    } else if (open.value && !tracked) {
      tracked = true;
      track('reaparr_docs_search');
    }
  };
}
