export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'sandwiches' | 'nuggets' | 'sides' | 'drinks' | 'desserts';
  image: string;
  spicy?: boolean;
  popular?: boolean;
  calories: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
  customizations?: string[];
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  zip: string;
  hours: string;
  phone: string;
  coordinates: { lat: number; lng: number };
}
