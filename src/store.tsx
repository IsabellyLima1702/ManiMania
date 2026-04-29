import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { CartItem, Order, Page, Product, User } from './types';
import { initialOrders } from './data';

interface AppState {
  page: Page;
  setPage: (p: Page) => void;
  cart: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  orders: Order[];
  placeOrder: (paymentMethod: string, notes: string) => Order;
  user: User | null;
  setUser: (u: User | null) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (u: User) => void;
}

const AppCtx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [user, setUser] = useState<User | null>(null);

  const addToCart = useCallback((p: Product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === p.id);
      if (found) {
        return prev.map((i) => (i.product.id === p.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { product: p, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== id));
      return;
    }
    setCart((prev) => prev.map((i) => (i.product.id === id ? { ...i, quantity: qty } : i)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + i.quantity * i.product.price, 0);

  const placeOrder = useCallback(
    (paymentMethod: string, _notes: string): Order => {
      const newOrder: Order = {
        id: `#${Math.floor(9000 + Math.random() * 999)}`,
        items: cart,
        total: cartTotal,
        status: 'Em progresso',
        date: new Date().toLocaleDateString('pt-BR'),
        paymentMethod,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      return newOrder;
    },
    [cart, cartTotal],
  );

  const login = useCallback((email: string, _password: string) => {
    if (!email) return false;
    setUser({
      name: email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || 'Cliente ManiMania',
      email,
      phone: '(11) 99999-0000',
      birthDate: '01/01/2000',
      address: 'Rua das Flores, 123 - São Paulo/SP',
    });
    return true;
  }, []);

  const register = useCallback((u: User) => {
    setUser(u);
  }, []);

  return (
    <AppCtx.Provider
      value={{
        page,
        setPage,
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartCount,
        cartTotal,
        orders,
        placeOrder,
        user,
        setUser,
        isAuthenticated: !!user,
        login,
        register,
      }}
    >
      {children}
    </AppCtx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
