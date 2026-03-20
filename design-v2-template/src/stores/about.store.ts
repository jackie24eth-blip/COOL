import { create } from 'zustand';

interface AboutStore {
  _hydrated: boolean;
  navFocused: boolean;
  setNavFocused: (v: boolean) => void;
}

const useAboutStore = create<AboutStore>((set) => ({
  _hydrated: true,
  navFocused: false,
  setNavFocused: (v) => set({ navFocused: v }),
}));

export default useAboutStore;
