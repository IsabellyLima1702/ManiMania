export type Category = 'Sorvetes' | 'Milkshakes' | 'Taças' | 'Tortas' | 'Combos';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  emoji: string;
  bgColor: string;
  image?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Em progresso' | 'Em entrega' | 'Finalizado';
  date: string;
  paymentMethod: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  address: string;
}

export type Page = 'home' | 'login' | 'register' | 'menu' | 'cart' | 'orders' | 'profile' | 'checkout';

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  timestamp: number;
}
