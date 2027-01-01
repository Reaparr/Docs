export function useSocialPreview(name: string, alt: string) {
  const image = withSiteUrl(name.startsWith('/') ? name : `/img/social/${name}.jpg`);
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

  return image;
}
