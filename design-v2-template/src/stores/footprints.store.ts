import { create } from 'zustand';

interface City {
  id: string;
  name: string;
  coordinates: [number, number];
  image: string;
  tags: string[];
}

interface FootprintsStore {
  selectedCityId: string;
  cities: City[];
  setSelectedCity: (cityId: string) => void;
}

const useFootprintsStore = create<FootprintsStore>((set) => ({
  selectedCityId: window.App?.store?.cities?.[0]?.id ?? 'tokyo',
  cities: window.App?.store?.cities ?? [],

  setSelectedCity: (cityId) => set({ selectedCityId: cityId }),
}));

export default useFootprintsStore;
