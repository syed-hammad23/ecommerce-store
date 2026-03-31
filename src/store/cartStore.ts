import { create } from 'zustand';
import { cartService } from '../services/cartService';
import { Product } from '../data/products';

export interface CartItem extends Product {
  quantity: number;
}

interface CartStore {
  cart: CartItem[];
  isLoading: boolean;
  initializeCart: () => void;
  saveToLocalStorage: (cartItems: CartItem[]) => void;
  loadFromFirestore: (userId: string) => Promise<void>;
  saveToFirestore: (userId: string, cartItems: CartItem[]) => Promise<void>;
  migrateLocalCart: (userId: string) => Promise<void>;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  syncWithFirestore: (userId: string) => Promise<void>;
  persistToFirestore: (userId: string) => Promise<void>;
  getTotal: () => number;
}

const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  isLoading: false,

  // Load cart from localStorage initially
  initializeCart: () => {
    const savedCart = localStorage.getItem('localCart');
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart);
        set({ cart: cartItems });
      } catch (error) {
        console.error('Error loading local cart:', error);
      }
    }
  },

  // Save cart to localStorage
  saveToLocalStorage: (cartItems: CartItem[]) => {
    try {
      localStorage.setItem('localCart', JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  // Load cart from Firestore for authenticated user
  loadFromFirestore: async (userId) => {
    set({ isLoading: true });
    try {
      const cartItems = await cartService.loadCart(userId);
      set({ cart: cartItems, isLoading: false });
      // Clear local storage since we're using Firestore now
      localStorage.removeItem('localCart');
    } catch (error) {
      console.error('Error loading cart from Firestore:', error);
      set({ isLoading: false });
    }
  },

  // Save cart to Firestore for authenticated user
  saveToFirestore: async (userId, cartItems) => {
    try {
      await cartService.saveCart(userId, cartItems);
    } catch (error) {
      console.error('Error saving cart to Firestore:', error);
    }
  },

  // Migrate local cart to Firestore when user logs in
  migrateLocalCart: async (userId) => {
    const savedCart = localStorage.getItem('localCart');
    if (savedCart) {
      try {
        const localCartItems = JSON.parse(savedCart);
        if (localCartItems.length > 0) {
          const success = await cartService.migrateLocalCart(userId, localCartItems);
          if (success) {
            // Load the merged cart
            await get().loadFromFirestore(userId);
            localStorage.removeItem('localCart');
          }
        }
      } catch (error) {
        console.error('Error migrating local cart:', error);
      }
    }
  },

  addToCart: (product) => set((state) => {
    const existingItem = state.cart.find(item => item.id === product.id);
    let newCart;

    if (existingItem) {
      newCart = state.cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newCart = [...state.cart, { ...product, quantity: 1 }];
    }

    // Save to localStorage for non-authenticated users
    get().saveToLocalStorage(newCart);

    return { cart: newCart };
  }),

  removeFromCart: (id) => set((state) => {
    const newCart = state.cart.filter(item => item.id !== id);

    // Save to localStorage for non-authenticated users
    get().saveToLocalStorage(newCart);

    return { cart: newCart };
  }),

  updateQuantity: (id, quantity) => set((state) => {
    let newCart;

    if (quantity <= 0) {
      newCart = state.cart.filter(item => item.id !== id);
    } else {
      newCart = state.cart.map(item =>
        item.id === id
          ? { ...item, quantity }
          : item
      );
    }

    // Save to localStorage for non-authenticated users
    get().saveToLocalStorage(newCart);

    return { cart: newCart };
  }),

  clearCart: () => {
    // Clear from localStorage
    localStorage.removeItem('localCart');
    set({ cart: [] });
  },

  // Sync cart with Firestore (call this when user logs in)
  syncWithFirestore: async (userId) => {
    if (userId) {
      // Migrate any local cart items first
      await get().migrateLocalCart(userId);
      // Then load from Firestore
      await get().loadFromFirestore(userId);
    }
  },

  // Save current cart to Firestore (call this after cart operations for authenticated users)
  persistToFirestore: async (userId) => {
    if (userId) {
      const { cart } = get();
      await get().saveToFirestore(userId, cart);
    }
  },

  getTotal: () => {
    const { cart } = get();
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }
}));

export default useCartStore;