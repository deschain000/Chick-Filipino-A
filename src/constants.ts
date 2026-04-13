import { MenuItem, Location } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 's1',
    name: 'Original Chicken Sandwich',
    description: 'A boneless breast of chicken seasoned to perfection, hand-breaded, pressure cooked in 100% refined peanut oil and served on a toasted, buttered bun with dill pickle chips.',
    price: 5.49,
    category: 'sandwiches',
    image: 'https://picsum.photos/seed/sandwich1/600/400',
    popular: true,
    calories: 440
  },
  {
    id: 's2',
    name: 'Spicy Chicken Sandwich',
    description: 'A boneless breast of chicken seasoned with a spicy blend of peppers, hand-breaded, pressure cooked in 100% refined peanut oil and served on a toasted, buttered bun with dill pickle chips.',
    price: 5.79,
    category: 'sandwiches',
    image: 'https://picsum.photos/seed/spicy/600/400',
    spicy: true,
    calories: 460
  },
  {
    id: 'n1',
    name: '8-Count Nuggets',
    description: 'Bite-sized pieces of boneless chicken breast, seasoned to perfection, hand-breaded and pressure cooked in 100% refined peanut oil.',
    price: 4.85,
    category: 'nuggets',
    image: 'https://picsum.photos/seed/nuggets/600/400',
    popular: true,
    calories: 250
  },
  {
    id: 'sd1',
    name: 'Waffle Potato Fries',
    description: 'Waffle-cut potatoes cooked in canola oil until crispy outside and tender inside. Sprinkled with Sea Salt.',
    price: 2.45,
    category: 'sides',
    image: 'https://picsum.photos/seed/fries/600/400',
    popular: true,
    calories: 420
  },
  {
    id: 'd1',
    name: 'Freshly-Brewed Iced Tea',
    description: 'Brewed fresh daily from a blend of tea leaves. Available sweetened with real cane sugar or unsweetened.',
    price: 2.15,
    category: 'drinks',
    image: 'https://picsum.photos/seed/tea/600/400',
    calories: 120
  },
  {
    id: 'ds1',
    name: 'Chocolate Chunk Cookie',
    description: 'Our large, warm, gooey cookies are baked fresh each day. They have both semi-sweet and milk chocolate chunks, along with wholesome oats.',
    price: 1.55,
    category: 'desserts',
    image: 'https://picsum.photos/seed/cookie/600/400',
    calories: 370
  }
];

export const LOCATIONS: Location[] = [
  {
    id: 'l1',
    name: 'Downtown Golden Grill',
    address: '123 Main St',
    city: 'Metropolis',
    zip: '10001',
    hours: '6:30 AM - 10:00 PM',
    phone: '(555) 123-4567',
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: 'l2',
    name: 'Westside Plaza',
    address: '456 West Ave',
    city: 'Metropolis',
    zip: '10002',
    hours: '6:30 AM - 10:00 PM',
    phone: '(555) 987-6543',
    coordinates: { lat: 40.7200, lng: -74.0100 }
  }
];
