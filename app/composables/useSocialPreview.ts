export function useSocialPreview(name: 'download' | 'features' | 'screenshots' | 'trailer', alt: string) {
  const image = withSiteUrl(`/img/social/${name}.jpg`);
  const route = useRoute();
  const url = withSiteUrl(computed(() => route.path));

  useSeoMeta({
    ogUrl: url,
    ogImage: image,
    ogImageType: 'image/jpeg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: alt,
    twitterCard: 'summary_large_image',
    twitterImage: image,
    twitterImageAlt: alt,
  });
}
