import {
  doc,
  setDoc,
  getDoc,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../firebase';
import { CartItem } from '../store/cartStore';
import { Product } from '../data/products';

class CartService {
  // Save cart to Firestore for authenticated user
  async saveCart(userId: string, cartItems: CartItem[]): Promise<boolean> {
    try {
      const cartRef = doc(db, 'carts', userId);
      await setDoc(cartRef, {
        items: cartItems,
        lastUpdated: new Date(),
        userId: userId
      });
      return true;
    } catch (error) {
      console.error('Error saving cart:', error);
      return false;
    }
  }

  // Load cart from Firestore for authenticated user
  async loadCart(userId: string): Promise<CartItem[]> {
    try {
      const cartRef = doc(db, 'carts', userId);
      const cartSnap = await getDoc(cartRef);

      if (cartSnap.exists()) {
        const cartData = cartSnap.data();
        return cartData.items || [];
      } else {
        return [];
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      return [];
    }
  }

  // Clear cart from Firestore
  async clearCart(userId: string): Promise<boolean> {
    try {
      const cartRef = doc(db, 'carts', userId);
      await deleteDoc(cartRef);
      return true;
    } catch (error) {
      console.error('Error clearing cart:', error);
      return false;
    }
  }

  // Update specific cart item quantity
  async updateCartItem(userId: string, productId: number, quantity: number): Promise<boolean> {
    try {
      const cartItems = await this.loadCart(userId);
      const updatedItems = cartItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );

      return await this.saveCart(userId, updatedItems);
    } catch (error) {
      console.error('Error updating cart item:', error);
      return false;
    }
  }

  // Remove item from cart
  async removeCartItem(userId: string, productId: number): Promise<boolean> {
    try {
      const cartItems = await this.loadCart(userId);
      const updatedItems = cartItems.filter(item => item.id !== productId);

      return await this.saveCart(userId, updatedItems);
    } catch (error) {
      console.error('Error removing cart item:', error);
      return false;
    }
  }

  // Add item to cart
  async addCartItem(userId: string, product: Product): Promise<boolean> {
    try {
      const cartItems = await this.loadCart(userId);
      const existingItem = cartItems.find(item => item.id === product.id);

      let updatedItems;
      if (existingItem) {
        updatedItems = cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedItems = [...cartItems, { ...product, quantity: 1 }];
      }

      return await this.saveCart(userId, updatedItems);
    } catch (error) {
      console.error('Error adding cart item:', error);
      return false;
    }
  }

  // Get cart total
  async getCartTotal(userId: string): Promise<number> {
    try {
      const cartItems = await this.loadCart(userId);
      return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    } catch (error) {
      console.error('Error calculating cart total:', error);
      return 0;
    }
  }

  // Migrate local cart to Firestore (when user logs in)
  async migrateLocalCart(userId: string, localCartItems: CartItem[]): Promise<boolean> {
    try {
      if (localCartItems && localCartItems.length > 0) {
        const existingCart = await this.loadCart(userId);

        // Merge local cart with existing Firestore cart
        const mergedCart = [...existingCart];
        localCartItems.forEach(localItem => {
          const existingItem = mergedCart.find(item => item.id === localItem.id);
          if (existingItem) {
            existingItem.quantity += localItem.quantity;
          } else {
            mergedCart.push(localItem);
          }
        });

        return await this.saveCart(userId, mergedCart);
      }
      return true;
    } catch (error) {
      console.error('Error migrating local cart:', error);
      return false;
    }
  }
}

export const cartService = new CartService();