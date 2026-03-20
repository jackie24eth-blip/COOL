import { create } from 'zustand';

interface PhotosStore {
  isDragging: boolean;
  panX: number;
  panY: number;
  setIsDragging: (v: boolean) => void;
  setPan: (x: number, y: number) => void;
}

const usePhotosStore = create<PhotosStore>((set) => ({
  isDragging: false,
  panX: 0,
  panY: 0,
  setIsDragging: (v) => set({ isDragging: v }),
  setPan: (x, y) => set({ panX: x, panY: y }),
}));

export default usePhotosStore;
