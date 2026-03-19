import { create } from 'zustand';

interface ContactStore {
  name: string;
  email: string;
  message: string;
  submitted: boolean;
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  setMessage: (v: string) => void;
  submit: () => void;
  reset: () => void;
}

const useContactStore = create<ContactStore>((set) => ({
  name: '',
  email: '',
  message: '',
  submitted: false,

  setName: (v) => set({ name: v }),
  setEmail: (v) => set({ email: v }),
  setMessage: (v) => set({ message: v }),
  submit: () => set({ submitted: true }),
  reset: () => set({ name: '', email: '', message: '', submitted: false }),
}));

export default useContactStore;
