import { create } from 'zustand';

export type CartItem = {
  id: string;
  source: string;
  destination: string;
  description: string;
  quantity: number;
  category: string;
  image?: string;
};

export type OrderState = 'PENDING' | 'ACCEPTED' | 'IN_TRANSIT' | 'DELIVERED';

export type ActiveOrder = {
  id: string;
  items: CartItem[];
  status: OrderState;
  eta?: string;
  seller?: {
    name: string;
    phone: string;
  };
};

interface AppState {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  
  lastAddedItem: CartItem | null;
  cartAnimationKey: number;
  clearLastAddedItem: () => void;

  activeOrder: ActiveOrder | null;
  placeOrder: (instructions: string, paymentMethod: string) => void;
  simulateOrderProgress: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  cart: [],
  lastAddedItem: null,
  cartAnimationKey: 0,
  clearLastAddedItem: () => set({ lastAddedItem: null }),

  addToCart: (item) => {
    const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) };
    set((state) => ({ 
      cart: [...state.cart, newItem],
      lastAddedItem: newItem,
      cartAnimationKey: Date.now()
    }));
  },
  removeFromCart: (id) => {
    set((state) => ({ cart: state.cart.filter((item) => item.id !== id) }));
  },
  clearCart: () => set({ cart: [] }),

  activeOrder: null,
  placeOrder: (instructions, paymentMethod) => {
    const currentCart = get().cart;
    if (currentCart.length === 0) return;

    const newOrder: ActiveOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...currentCart],
      status: 'PENDING',
    };

    set({ activeOrder: newOrder, cart: [] });
    get().simulateOrderProgress();
  },
  
  simulateOrderProgress: () => {
    setTimeout(() => {
      set((state) => (state.activeOrder ? { activeOrder: { ...state.activeOrder, status: 'ACCEPTED', seller: { name: 'Basira Produce (Stall 4)', phone: '08123456789' } } } : state));
    }, 5000);

    setTimeout(() => {
      set((state) => (state.activeOrder ? { activeOrder: { ...state.activeOrder, status: 'IN_TRANSIT', eta: '5 mins' } } : state));
    }, 12000);

    setTimeout(() => {
      set((state) => (state.activeOrder ? { activeOrder: { ...state.activeOrder, status: 'DELIVERED' } } : state));
    }, 20000);
  }
}));
