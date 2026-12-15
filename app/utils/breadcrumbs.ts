export function breadcrumbs(home: string, page: string, title: string) {
  const docs = new URL('/docs/getting-started', home).href;
  const trail = [{ name: 'Reaparr', item: home }];
  if (page.startsWith(`${home}docs/`) && page !== docs) {
    trail.push({ name: 'Docs', item: docs });
  }
  trail.push({ name: title, item: page });
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((entry, index) => ({ '@type': 'ListItem', position: index + 1, ...entry })),
  };
}
