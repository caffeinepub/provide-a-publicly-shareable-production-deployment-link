import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/backend';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  updateQuantity: (productId: bigint, quantity: number) => void;
  removeItem: (productId: bigint) => void;
  clearCart: () => void;
  total: number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      
      addItem: (product, quantity) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id
          );

          let newItems: CartItem[];
          if (existingItem) {
            newItems = state.items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
          } else {
            newItems = [...state.items, { product, quantity }];
          }

          const total = newItems.reduce(
            (sum, item) => sum + Number(item.product.priceCents) * item.quantity,
            0
          );

          return { items: newItems, total };
        });
      },

      updateQuantity: (productId, quantity) => {
        set((state) => {
          const newItems = state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          );

          const total = newItems.reduce(
            (sum, item) => sum + Number(item.product.priceCents) * item.quantity,
            0
          );

          return { items: newItems, total };
        });
      },

      removeItem: (productId) => {
        set((state) => {
          const newItems = state.items.filter(
            (item) => item.product.id !== productId
          );

          const total = newItems.reduce(
            (sum, item) => sum + Number(item.product.priceCents) * item.quantity,
            0
          );

          return { items: newItems, total };
        });
      },

      clearCart: () => {
        set({ items: [], total: 0 });
      },
    }),
    {
      name: 'basketball-cart-storage',
    }
  )
);
