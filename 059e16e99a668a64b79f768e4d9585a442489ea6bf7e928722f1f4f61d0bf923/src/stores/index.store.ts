import { create } from 'zustand';

interface City {
  id: string;
  name: string;
  coordinates: [number, number];
  image: string;
  tags: string[];
}

interface DesignWork {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
}

interface Service {
  id: string;
  icon?: string;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
}

interface IndexStore {
  _hydrated: boolean;
  cities: City[];
  designWorks: DesignWork[];
  services: Service[];
  activeWorkIndex: number;
  isArchiveOpen: boolean;
  setActiveWorkIndex: (idx: number) => void;
  setIsArchiveOpen: (v: boolean) => void;
}

const useIndexStore = create<IndexStore>((set) => ({
  _hydrated: true,
  cities: (window.App?.store?.cities ?? []) as City[],
  designWorks: (window.App?.store?.designWorks ?? []) as DesignWork[],
  services: (window.App?.store?.services ?? []) as Service[],
  activeWorkIndex: 0,
  isArchiveOpen: false,
  setActiveWorkIndex: (idx: number) => set({ activeWorkIndex: idx }),
  setIsArchiveOpen: (v: boolean) => set({ isArchiveOpen: v }),
}));

export default useIndexStore;
