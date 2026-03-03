import { create } from 'zustand';
import { Product } from '@/types';

interface WishlistState {
  productIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  productIds: [],

  toggleWishlist: (productId: string) => {
    set(state => {
      const exists = state.productIds.includes(productId);
      return {
        productIds: exists
          ? state.productIds.filter(id => id !== productId)
          : [...state.productIds, productId],
      };
    });
  },

  isWishlisted: (productId: string) => get().productIds.includes(productId),
}));
