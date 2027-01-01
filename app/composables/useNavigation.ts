import type { NavigationMenuItem } from '@nuxt/ui';

export const useNavigation = () => {
  const route = useRoute();

  const headerItems = computed<NavigationMenuItem[]>(() => [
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
      label: 'Updates',
      icon: 'i-lucide-newspaper',
      to: '/updates',
      active: route.path.startsWith('/updates') || route.path === '/v1.0',
    },
    {
      label: 'Changelog',
      icon: 'i-lucide-history',
      to: '/changelog',
      active: route.path.startsWith('/changelog'),
    },
    {
      label: 'Community',
      icon: 'i-lucide-users',
      active: route.path === '/media' || route.path === '/credits',
      children: [
        { label: 'Media', icon: 'i-lucide-newspaper', to: '/media' },
        { label: 'Credits', icon: 'i-lucide-heart', to: '/credits' },
        { label: 'Discord', icon: 'i-simple-icons-discord', to: 'https://discord.com/invite/k2KvDJbnNm', target: '_blank', rel: 'noopener' },
        { label: 'X (Twitter)', icon: 'i-simple-icons-x', to: 'https://x.com/ReaparrApp', target: '_blank', rel: 'noopener' },
        { label: 'GitHub', icon: 'i-mdi-github', to: 'https://github.com/Reaparr/Reaparr', target: '_blank', rel: 'noopener' },
      ],
    },
    {
      label: 'Donate',
      icon: 'i-lucide-hand-coins',
      to: '/donate',
      active: route.path === '/donate',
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
      label: 'Updates',
      icon: 'i-lucide-newspaper',
      to: '/updates',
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
