export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', image: 'stationery' },
  { id: 'snacks', name: 'Study Snacks', image: 'snacks' },
  { id: 'study', name: 'Study Gear', image: 'study' },
  { id: 'bottles', name: 'Bottles', image: 'bottles' },
  { id: 'room', name: 'Room Essentials', image: 'room' },
];
