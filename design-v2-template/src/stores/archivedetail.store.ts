import { create } from 'zustand';
import { ARCHIVE_PROJECTS, ArchiveProject } from './archive.store';

interface ArchiveDetailStore {
  currentSlug: string;
  projects: ArchiveProject[];
  setCurrentSlug: (slug: string) => void;
  initFromParams: () => void;
}

const useArchiveDetailStore = create<ArchiveDetailStore>((set, get) => ({
  currentSlug: (window.App as any)?.params?.slug ?? ARCHIVE_PROJECTS[0]?.slug ?? 'brand-systems',
  projects: ARCHIVE_PROJECTS,
  setCurrentSlug: (slug) => set({ currentSlug: slug }),
  initFromParams: () => {
    const paramSlug = (window.App as any)?.params?.slug;
    if (paramSlug && paramSlug !== get().currentSlug) {
      set({ currentSlug: paramSlug });
    }
  },
}));

export default useArchiveDetailStore;
