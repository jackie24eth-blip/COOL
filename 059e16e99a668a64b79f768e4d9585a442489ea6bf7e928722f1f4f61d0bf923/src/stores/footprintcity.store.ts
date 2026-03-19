import { create } from 'zustand';

export interface CityCard {
  id: string;
  type: 'photo' | 'food' | 'video' | 'note';
  title: string;
  /** Single image (legacy / non-photo types) */
  image?: string;
  /** Multiple photos array for photo/food carousel cards */
  photos?: string[];
  note?: string;
  foodNote?: string;
  date?: string;
}

export interface CityData {
  name: string;
  country: string;
  cards: CityCard[];
}

const CITY_CARD_DATA: Record<string, CityData> = {
  tokyo: {
    name: 'Tokyo',
    country: 'Japan',
    cards: [
      {
        id: 'tk1',
        type: 'photo',
        title: 'Shinjuku at Dusk',
        photos: [
          'https://images.unsplash.com/photo-1613487897980-50cc440ce118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
          'https://images.unsplash.com/photo-1750853369208-342cdddac847?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
          'https://images.unsplash.com/photo-1639054515809-891da98351c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
        ],
      },
      {
        id: 'tk2',
        type: 'food',
        title: 'Tsukiji Tuna',
        photos: [
          'https://images.unsplash.com/photo-1638000181959-db4b4c89c565?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
          'https://images.unsplash.com/photo-1573455494057-12684d151bf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
        ],
        foodNote: 'Otoro sashimi at dawn — nothing compares.',
      },
      { id: 'tk3', type: 'note', title: '', date: 'Nov 2023', note: 'The city moves like a perfect machine. Every detail considered — even the silence.' },
      { id: 'tk4', type: 'photo', title: 'Senso-ji Temple', photos: ['https://images.unsplash.com/photo-1645632001751-0759c19bc0a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'tk5', type: 'video', title: 'Shibuya Crossing', image: 'https://images.unsplash.com/photo-1573455494185-1c49b918ab28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600' },
      { id: 'tk6', type: 'food', title: 'Ramen at Ichiran', photos: ['https://images.unsplash.com/photo-1758881606455-26cc1c2c8de4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'], foodNote: 'Solo booth, perfect broth. A ritual.' },
      { id: 'tk7', type: 'note', title: '', date: 'Nov 2023', note: 'Konbini culture is unmatched. Bought a coffee at 2am and stood outside watching taxis.' },
      { id: 'tk8', type: 'photo', title: 'Harajuku Side Streets', photos: ['https://images.unsplash.com/photo-1770062422145-c4c08e1f5cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
    ],
  },
  paris: {
    name: 'Paris',
    country: 'France',
    cards: [
      {
        id: 'pa1',
        type: 'photo',
        title: 'Le Marais Morning',
        photos: [
          'https://images.unsplash.com/photo-1763142214125-604820520003?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
          'https://images.unsplash.com/photo-1559177612-6a16357e0052?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
          'https://images.unsplash.com/photo-1756674105228-a38734ec856d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
        ],
      },
      {
        id: 'pa2',
        type: 'food',
        title: 'Croissant at Du Pain',
        photos: [
          'https://images.unsplash.com/photo-1766847733852-dc8a272d1e6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
          'https://images.unsplash.com/photo-1756674105261-673149ea8bb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
        ],
        foodNote: 'Still warm. Shattered at first bite. Perfection.',
      },
      { id: 'pa3', type: 'note', title: '', date: 'Sep 2023', note: 'Paris rewards slow movement. The best moments are found by not trying.' },
      { id: 'pa4', type: 'photo', title: 'Seine at Golden Hour', photos: ['https://images.unsplash.com/photo-1575224890151-a198c1c93e2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'pa5', type: 'video', title: 'Palais Royal Garden', image: 'https://images.unsplash.com/photo-1768295985108-47d5105fb027?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600' },
      { id: 'pa6', type: 'food', title: 'Wine at Cave à Michel', photos: ['https://images.unsplash.com/photo-1758243116171-30deeaa2fd1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'], foodNote: 'Natural wine, standing room only, no menu.' },
      { id: 'pa7', type: 'note', title: '', date: 'Sep 2023', note: 'Everyone told me Paris was overrated. Everyone was wrong.' },
    ],
  },
  barcelona: {
    name: 'Barcelona',
    country: 'Spain',
    cards: [
      {
        id: 'bc1',
        type: 'photo',
        title: 'Sagrada Família',
        photos: [
          'https://images.unsplash.com/photo-1722434537322-0790ef1a745e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
          'https://images.unsplash.com/photo-1722545331003-bc5507a8bdf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
          'https://images.unsplash.com/photo-1722433507809-e23f7c4bbf19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
        ],
      },
      {
        id: 'bc2',
        type: 'food',
        title: 'Tapas at El Xampanyet',
        photos: [
          'https://images.unsplash.com/photo-1722434689138-f5c400949085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
          'https://images.unsplash.com/photo-1756674105291-fe4affba8d3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
        ],
        foodNote: 'Pan con tomate and anchovies. Simple perfection.',
      },
      { id: 'bc3', type: 'note', title: '', date: 'Jul 2024', note: 'The city breathes architecture. Every corner is a Gaudí echo or a Modernista surprise.' },
      { id: 'bc4', type: 'photo', title: 'Gothic Quarter', photos: ['https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'bc5', type: 'video', title: 'La Barceloneta at Sunset', image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600' },
      { id: 'bc6', type: 'note', title: '', date: 'Jul 2024', note: 'Mercado de la Boqueria before 9am. That is the only way to experience it.' },
    ],
  },
  newyork: {
    name: 'New York',
    country: 'USA',
    cards: [
      { id: 'ny1', type: 'photo', title: 'Lower East Side', photos: ['https://images.unsplash.com/photo-1683318854956-e0271a2be82d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'ny2', type: 'food', title: 'Bagel at Russ & Daughters', photos: ['https://images.unsplash.com/photo-1683318854827-39c8b3f5060f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'], foodNote: 'Lox, cream cheese, capers. A religious experience.' },
      { id: 'ny3', type: 'note', title: '', date: 'Mar 2024', note: 'The energy is relentless. You absorb it whether you want to or not.' },
      { id: 'ny4', type: 'video', title: 'Manhattan at Night', image: 'https://images.unsplash.com/photo-1755825172148-b86be706e264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600' },
      { id: 'ny5', type: 'photo', title: 'Williamsburg Morning', photos: ['https://images.unsplash.com/photo-1683318854628-a185b5c5a1c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'ny6', type: 'note', title: '', date: 'Mar 2024', note: "Jazz at Small's until 3am. The kind of evening that resets everything." },
    ],
  },
  london: {
    name: 'London',
    country: 'UK',
    cards: [
      { id: 'lo1', type: 'photo', title: 'Borough Market', photos: ['https://images.unsplash.com/photo-1724177910122-e896738bb9b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'lo2', type: 'food', title: 'Monmouth Coffee', photos: ['https://images.unsplash.com/photo-1683318854862-061953bf2ab0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'], foodNote: 'Queued 20 minutes. Worth every second.' },
      { id: 'lo3', type: 'note', title: '', date: 'Oct 2023', note: 'London layers centuries effortlessly. Georgian townhouses beside brutalist towers beside glass.' },
      { id: 'lo4', type: 'video', title: 'Tate Modern Turbine Hall', image: 'https://images.unsplash.com/photo-1683318854213-894aa2ec5855?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600' },
      { id: 'lo5', type: 'photo', title: 'Shoreditch Walk', photos: ['https://images.unsplash.com/photo-1770062422145-c4c08e1f5cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'lo6', type: 'note', title: '', date: 'Oct 2023', note: 'Pub culture is a social architecture. Everything happens at the local.' },
    ],
  },
  bangkok: {
    name: 'Bangkok',
    country: 'Thailand',
    cards: [
      { id: 'bk1', type: 'photo', title: 'Chatuchak Weekend', photos: ['https://images.unsplash.com/photo-1643369540597-b5744024a0aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'bk2', type: 'food', title: 'Pad See Ew, Street Cart', photos: ['https://images.unsplash.com/photo-1771243107732-44dc8cdf6231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'], foodNote: 'Wok hei so strong it perfumes the whole block.' },
      { id: 'bk3', type: 'note', title: '', date: 'Jan 2024', note: 'Bangkok runs on contradiction. Ancient temples beside 7-Elevens, tuk-tuks beside Teslas.' },
      { id: 'bk4', type: 'video', title: 'Chao Phraya Sunset', image: 'https://images.unsplash.com/photo-1770062422093-ae32c8fed2a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600' },
      { id: 'bk5', type: 'food', title: 'Mango Sticky Rice', photos: ['https://images.unsplash.com/photo-1770062422145-c4c08e1f5cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'], foodNote: 'Warm coconut rice, cold mango. The perfect dessert.' },
      { id: 'bk6', type: 'note', title: '', date: 'Jan 2024', note: 'Nightlife here is sincere in a way other cities have forgotten.' },
    ],
  },
  singapore: {
    name: 'Singapore',
    country: 'Singapore',
    cards: [
      { id: 'sg1', type: 'photo', title: 'Gardens by the Bay', photos: ['https://images.unsplash.com/photo-1596938131106-fa297da27740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'sg2', type: 'food', title: 'Hawker Chilli Crab', photos: ['https://images.unsplash.com/photo-1758395455832-d43a0d0d5633?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'], foodNote: 'Newton Circus, midnight, three people, one crab. Essential.' },
      { id: 'sg3', type: 'note', title: '', date: 'Feb 2024', note: 'The city runs like a product. Every detail optimized. Sometimes uncomfortably beautiful.' },
      { id: 'sg4', type: 'video', title: 'Marina Bay Night Walk', image: 'https://images.unsplash.com/photo-1752447844280-d5d77c2d0eda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600' },
      { id: 'sg5', type: 'photo', title: 'Tiong Bahru Bakeries', photos: ['https://images.unsplash.com/photo-1770062422145-c4c08e1f5cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'] },
      { id: 'sg6', type: 'note', title: '', date: 'Feb 2024', note: 'Hawker centres are the real social infrastructure. Democracy through cheap, excellent food.' },
    ],
  },
};

// Fallback for cities not explicitly mapped
const DEFAULT_CITY: CityData = {
  name: 'Unknown',
  country: '',
  cards: [
    { id: 'def1', type: 'note', title: '', date: '2024', note: 'Exploring this city. Notes coming soon.' },
  ],
};

interface FootprintCityStore {
  cityId: string;
  cityData: CityData;
  setCityId: (id: string) => void;
}

const useFootprintCityStore = create<FootprintCityStore>((set) => {
  const initialId = (window.App as any)?.params?.city ?? 'tokyo';
  return {
    cityId: initialId,
    cityData: CITY_CARD_DATA[initialId] ?? { ...DEFAULT_CITY, name: initialId },
    setCityId: (id) =>
      set({
        cityId: id,
        cityData: CITY_CARD_DATA[id] ?? { ...DEFAULT_CITY, name: id },
      }),
  };
});

export default useFootprintCityStore;
