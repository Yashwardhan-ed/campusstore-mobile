export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  { id: 'quad-notebook', categoryId: 'stationery', name: 'Quad Ruled Notebook', price: 85, quantity: 'A5 · 160 pages', image: 'notebook' },
  { id: 'workshop-pencils', categoryId: 'stationery', name: 'Workshop HB Pencils', price: 45, quantity: 'Pack of 6', image: 'pencils' },
  { id: 'oat-cookies', categoryId: 'snacks', name: 'Between-Class Oat Cookies', price: 55, quantity: 'Pack of 4', image: 'cookies' },
  { id: 'trail-mix', categoryId: 'snacks', name: 'Library Trail Mix', price: 65, quantity: '60 g pouch', image: 'trail-mix' },
  { id: 'reading-lamp', categoryId: 'study', name: 'Clip-On Reading Lamp', price: 299, quantity: '1 USB lamp', image: 'lamp' },
  { id: 'headphones', categoryId: 'study', name: 'Quiet Desk Headphones', price: 499, quantity: '1 wired pair', image: 'headphones' },
  { id: 'steel-bottle', categoryId: 'bottles', name: 'North Quad Steel Bottle', price: 349, quantity: '750 mL', image: 'steel-bottle' },
  { id: 'flask', categoryId: 'bottles', name: 'First Lecture Tea Flask', price: 449, quantity: '500 mL', image: 'flask' },
  { id: 'laundry-basket', categoryId: 'room', name: 'Hostel Laundry Basket', price: 249, quantity: '1 foldable basket', image: 'laundry' },
  { id: 'room-hooks', categoryId: 'room', name: 'Desk-Side Wall Hooks', price: 79, quantity: 'Pack of 3', image: 'hooks' },
];
