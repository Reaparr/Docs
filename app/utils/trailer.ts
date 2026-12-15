const trailerBase = 'https://media.reaparr.rocks/trailers/v1';

export const trailerPoster = `${trailerBase}/poster.webp`;
export const trailerSources = [
  { label: '1080p · 60 fps', url: `${trailerBase}/reaparr-1080p60.mp4` },
  { label: '1080p · 30 fps', url: `${trailerBase}/reaparr-1080p30.mp4` },
  { label: '720p · 30 fps', url: `${trailerBase}/reaparr-720p30.mp4` },
] as const;
