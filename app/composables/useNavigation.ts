interface NavigationItem {
  label: string;
  to: string;
  icon?: string;
  active?: boolean;
}

export const useNavigation = () => {
  const route = useRoute();

  const headerItems = computed<NavigationItem[]>(() => [
    {
      label: 'Docs',
      icon: 'i-lucide-book',
      to: '/docs/getting-started',
      active: route.path.startsWith('/docs'),
    },
    {
      label: 'Download',
      icon: 'i-lucide-download',
      to: '/download',
      active: route.path === '/download',
    },
    {
      label: 'Screenshots',
      icon: 'i-lucide-image',
      to: '/screenshots',
      active: route.path.startsWith('/screenshots'),
    },
    {
      label: 'Changelog',
      icon: 'i-lucide-history',
      to: '/changelog',
      active: route.path.startsWith('/changelog'),
    },
    {
      label: 'Media',
      icon: 'i-lucide-newspaper',
      to: '/media',
      active: route.path === '/media',
    },
    {
      label: 'Credits',
      icon: 'i-lucide-heart',
      to: '/credits',
      active: route.path.startsWith('/credits'),
    },
    {
      label: 'Donate',
      icon: 'i-lucide-hand-coins',
      to: '/donate',
      active: route.path.startsWith('/donate'),
    },
  ]);

  const footerLinks = [
    {
      label: 'Download',
      icon: 'i-lucide-download',
      to: '/download',
    },
    {
      label: 'Docs',
      icon: 'i-lucide-book',
      to: '/docs/getting-started',
    },
    {
      label: 'Screenshots',
      icon: 'i-lucide-image',
      to: '/screenshots',
    },
    {
      label: 'Trailer',
      icon: 'i-lucide-play',
      to: '/trailer',
    },
    {
      label: 'Changelog',
      icon: 'i-lucide-history',
      to: '/changelog',
    },
    {
      label: 'Media',
      icon: 'i-lucide-newspaper',
      to: '/media',
    },
    {
      label: 'Credits',
      icon: 'i-lucide-heart',
      to: '/credits',
    },
    {
      label: 'Donate',
      icon: 'i-lucide-hand-coins',
      to: '/donate',
    },
  ];

  return {
    headerItems,
    footerLinks,
  };
};
