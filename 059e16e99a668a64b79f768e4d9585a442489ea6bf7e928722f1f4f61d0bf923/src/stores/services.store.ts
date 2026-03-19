import { create } from 'zustand';

interface Service {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
}

interface ServicesStore {
  services: Service[];
}

const useServicesStore = create<ServicesStore>(() => ({
  services: window.App?.store?.services ?? [
    {
      id: 'design',
      icon: 'Palette',
      title: 'Design',
      subtitle: 'Visual & Brand Direction',
      description: 'Brand identity, visual systems, editorial design, art direction, and digital experience. From initial concept to final asset delivery.',
      cta: 'Get in Touch',
    },
    {
      id: 'bd',
      icon: 'Handshake',
      title: 'BD',
      subtitle: 'Business Development',
      description: 'Strategic partnerships, market entry consulting, and business development for creative agencies and lifestyle brands expanding in Asia.',
      cta: 'Get in Touch',
    },
    {
      id: 'mkt',
      icon: 'Megaphone',
      title: 'MKT',
      subtitle: 'Marketing Strategy',
      description: 'Brand narrative, content strategy, campaign planning, and influencer partnerships. Audience-first marketing built around genuine storytelling.',
      cta: 'Get in Touch',
    },
  ],
}));

export default useServicesStore;
