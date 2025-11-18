// src/store/cartStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { type Product } from '@/APIs';
import { v4 as uuidv4 } from 'uuid'; // 1. 引入 uuid

// 1. CartItem 現在必須有自己的 cartItemId
export interface CartItem extends Product {
  cartItemId: string; // 唯一的購物車項目 ID
  quantity: number;
  notes?: string;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity: number, notes?: string) => void;
  removeItem: (cartItemId: string) => void; // 2. 改為使用 cartItemId
  updateItem: (
    cartItemId: string,
    newQuantity: number,
    newNotes?: string,
  ) => void; // 3. 改為使用 cartItemId
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    set => ({
      items: [],

      // 4. 重構 addItem 邏輯
      addItem: (product, quantity, notes) =>
        set(state => {
          // 檢查是否已存在「完全相同」的商品（ID 和 備註 都一樣）
          const existingItem = state.items.find(
            item => item.id === product.id && item.notes === notes,
          );

          if (existingItem) {
            // 如果已存在，則只增加數量（合併）
            return {
              items: state.items.map(item =>
                item.cartItemId === existingItem.cartItemId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }
          // 如果是新項目（或備註不同），則新增一個「全新」的項目
          const newCartItem: CartItem = {
            ...product,
            cartItemId: uuidv4(), // 賦予其唯一的 cartItemId
            quantity,
            notes,
          };
          return { items: [...state.items, newCartItem] };
        }),

      // 5. removeItem 邏輯更新
      removeItem: cartItemId =>
        set(state => ({
          items: state.items.filter(item => item.cartItemId !== cartItemId),
        })),

      // 6. updateItem 邏輯更新
      updateItem: (cartItemId, newQuantity, newNotes) =>
        set(state => ({
          items: state.items.map(item =>
            item.cartItemId === cartItemId
              ? { ...item, quantity: newQuantity, notes: newNotes }
              : item,
          ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'shopping-cart-storage',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
