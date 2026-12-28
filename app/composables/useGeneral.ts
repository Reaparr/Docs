import type { IScreenshot } from '@interfaces';

export const desktopPlatforms = [
  { slug: 'windows', label: 'Windows', icon: 'i-simple-icons-windows', to: '/docs/installation/windows' },
  { slug: 'macos', label: 'macOS', icon: 'i-simple-icons-apple', to: '/docs/installation/macos' },
  { slug: 'linux', label: 'Linux', icon: 'i-simple-icons-linux', to: '/docs/installation/linux' },
] as const;

export const containerPlatforms = [
  { slug: 'docker', label: 'Docker', icon: 'i-simple-icons-docker', to: '/docs/installation/docker' },
  { slug: 'unraid', label: 'Unraid', icon: 'i-simple-icons-unraid', to: '/docs/installation/unraid' },
  { slug: 'synology', label: 'Synology', icon: 'i-simple-icons-synology', to: '/docs/installation/synology' },
  { slug: 'umbrel', label: 'Umbrel', icon: 'i-simple-icons-umbrel', to: 'https://apps.umbrel.com/app/reaparr' },
] as const;

function screenshot(id: string, text: string): IScreenshot {
  return { src: `/img/screenshots/silver-nova-${id}.avif`, text };
}

export const screenshotGroups = [
  {
    name: 'Movies',
    images: [
      screenshot('movies-posters', 'Browse movies by poster'),
      screenshot('movies-detail', 'Voidwalker in 4K'),
      screenshot('movies-search', 'Search movie titles for “light”'),
      screenshot('movies-table', 'Compare movie quality, duration and file size'),
      screenshot('movies-alphabet', 'Jump to a letter in the movie library'),
      screenshot('movies-sorting', 'Sort movies by title, year, size or quality'),
      screenshot('movies-filters', 'Browse the available movie filters'),
      screenshot('movies-genres', 'Filter movies by genre'),
      screenshot('movies-country', 'Filter movies by country'),
      screenshot('movies-comparison', 'Filter by library comparison status'),
      screenshot('movies-scifi', 'Browse science fiction movies'),
      screenshot('movies-quality', 'Choose a resolution for science fiction movies'),
      screenshot('movies-scifi-4k', 'Combine genre and 4K filters'),
    ],
  },
  {
    name: 'TV Shows',
    images: [
      screenshot('tv-posters', 'Browse shows by poster and season count'),
      screenshot('tv-series', 'Explore the seasons of Shadows of the City'),
      screenshot('tv-episode-selection', 'Select individual episodes from a season'),
      screenshot('tv-table', 'Compare shows in table view'),
    ],
  },
  {
    name: 'Music',
    images: [
      screenshot('music-artists', 'Browse artists and their album counts'),
      screenshot('music-albums', 'Explore albums by Elo Maris'),
      screenshot('music-selected-tracks', 'Pick individual tracks from Lowland Radio'),
      screenshot('music-table', 'View the music library as a table'),
    ],
  },
  {
    name: 'Photos',
    images: [
      screenshot('photos-grid', 'Browse photo albums'),
      screenshot('photos-album', 'Open the Aster Lake album'),
      screenshot('photos-viewer', 'View a photo at full size'),
      screenshot('photos-view-modes', 'Switch between albums, folders and all photos'),
      screenshot('photos-all-assets', 'Browse photos across albums'),
      screenshot('photos-search', 'Search for Blue Hour across albums'),
      screenshot('photos-selection', 'Select photos from search results'),
      screenshot('photos-table', 'View photo locations and file sizes'),
    ],
  },
  {
    name: 'Other Videos',
    images: [
      screenshot('videos-grid', 'Browse personal videos by thumbnail'),
      screenshot('videos-table', 'Review video details in a table'),
    ],
  },
  {
    name: 'Downloads',
    images: [
      screenshot('downloads-progress', 'Track download speed, progress and time remaining'),
      screenshot('downloads-details', 'Inspect a download’s file name, source and destination'),
      screenshot('movies-download-preview', 'Check the destination before downloading Voidwalker'),
      screenshot('movies-selection', 'Select multiple movies'),
      screenshot('movies-batch-options', 'Select movies by index range'),
      screenshot('movies-batch-preview', 'Review a selection of four movies'),
      screenshot('movies-bulk-download', 'Check the combined size of a large selection'),
      screenshot('tv-download-tree', 'Expand a season in the download preview'),
      screenshot('tv-batch', 'Review episodes from multiple seasons'),
      screenshot('music-track-preview', 'Review selected music tracks'),
      screenshot('videos-preview', 'Download several personal videos together'),
      screenshot('settings-paths-movie', 'Manage movie destination folders'),
      screenshot('settings-advanced', 'Configure the download manager'),
      screenshot('settings-schedule-editor', 'Set bandwidth limits for selected hours'),
    ],
  },
  {
    name: 'Integrations',
    images: [
      screenshot('settings-integrations', 'Manage connected services'),
      screenshot('settings-integration-picker', 'Choose an integration to add'),
      screenshot('settings-sonarr', 'Connect Sonarr for TV shows'),
      screenshot('settings-radarr', 'Connect Radarr for movies'),
      screenshot('settings-apprise', 'Set up Apprise notifications'),
      screenshot('settings-notification-events', 'Choose which events trigger notifications'),
      screenshot('settings-webhook', 'Configure a webhook and request headers'),
    ],
  },
  {
    name: 'Settings',
    images: [
      screenshot('settings-accounts', 'Manage Plex accounts'),
      screenshot('settings-add-account', 'Add a Plex account'),
      screenshot('settings-authentication', 'Manage Reaparr sign-in settings'),
      screenshot('settings-ui', 'Choose how account and server names appear'),
      screenshot('settings-language', 'Change the interface language'),
      screenshot('settings-date-time', 'Choose date and time formats'),
      screenshot('settings-confirmations', 'Choose which actions need confirmation'),
      screenshot('settings-network', 'Configure network and reverse proxy settings'),
      screenshot('settings-advanced-bottom', 'Access setup and debugging options'),
      screenshot('settings-logs-levels', 'Filter live logs by severity'),
    ],
  },
];

export const screenshots = screenshotGroups.flatMap((group) => group.images);
