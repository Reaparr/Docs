import type { IScreenshot } from '@interfaces';

const _modalOpen = ref(false);
const _selectedImage = ref<IScreenshot | null>(null);
const _galleryImages = shallowRef<readonly IScreenshot[] | null>(null);
const _selectedIndex = shallowRef(0);

export function useImageModal() {
  function openModal(item: IScreenshot, galleryImages?: readonly IScreenshot[], index = 0) {
    _galleryImages.value = galleryImages ?? null;
    _selectedIndex.value = galleryImages ? index : 0;
    _selectedImage.value = item;
    _modalOpen.value = true;
  }

  function navigateGallery(direction: -1 | 1) {
    const images = _galleryImages.value;
    if (!images || images.length < 2) return;

    _selectedIndex.value = (_selectedIndex.value + direction + images.length) % images.length;
    _selectedImage.value = images[_selectedIndex.value] ?? null;
  }

  return {
    modalOpen: _modalOpen,
    selectedImage: _selectedImage,
    selectedIndex: _selectedIndex,
    isGallery: computed(() => Boolean(_galleryImages.value?.length)),
    openModal,
    navigateGallery,
  };
}
