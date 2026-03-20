import { create } from 'zustand';

export interface ArchiveProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  aspectRatio: '3/4' | '4/3' | '1/1';
}

interface ArchiveStore {
  projects: ArchiveProject[];
  isDragging: boolean;
  hoveredSlug: string;
  setIsDragging: (v: boolean) => void;
  setHoveredSlug: (slug: string) => void;
}

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'proj-1',
    slug: 'brand-systems',
    title: 'Brand Systems',
    category: 'Identity',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1761044593489-36b3ddd2ef3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    aspectRatio: '3/4',
  },
  {
    id: 'proj-2',
    slug: 'ai-interfaces',
    title: 'AI Interfaces',
    category: 'Product',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1770169272345-9636d5ef2681?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    aspectRatio: '4/3',
  },
  {
    id: 'proj-3',
    slug: 'editorial-series',
    title: 'Editorial Series',
    category: 'Photography',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1564518160120-94178fcdf5d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    aspectRatio: '3/4',
  },
  {
    id: 'proj-4',
    slug: 'crypto-visual',
    title: 'Crypto Visual',
    category: 'Brand',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1644925801116-fc0383792016?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    aspectRatio: '4/3',
  },
  {
    id: 'proj-5',
    slug: 'urban-fragments',
    title: 'Urban Fragments',
    category: 'Photography',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1683318854956-e0271a2be82d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    aspectRatio: '3/4',
  },
  {
    id: 'proj-6',
    slug: 'motion-identity',
    title: 'Motion Identity',
    category: 'Design',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1760037028636-6f42428aeeee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    aspectRatio: '1/1',
  },
];

const useArchiveStore = create<ArchiveStore>((set) => ({
  projects: ARCHIVE_PROJECTS,
  isDragging: false,
  hoveredSlug: '',
  setIsDragging: (v) => set({ isDragging: v }),
  setHoveredSlug: (slug) => set({ hoveredSlug: slug }),
}));

export default useArchiveStore;
