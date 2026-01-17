import { create } from "zustand";
import { useToast } from "@/hooks/use-toast";
import { Product } from "@/types/types";
import { persist, createJSONStorage } from "zustand/middleware";

interface CartItem extends Product {
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (data: Product) => void;
  removeItem: (id: string) => void;
  removeAll: () => void;
}

const useCart = create(
  persist<CartStore>(
    (set, get) => ({
      items: [],
      addItem: (data: Product) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((item) => item.id === data.id);

        if (existingItem) {
          return useToast.getState().toast({
            title: "Item already in cart",
            type: "error",
          });
        }

        set({ items: [...get().items, { ...data, quantity: 1 }] });
        useToast.getState().toast({
          title: "Item added to cart",
          type: "success",
        });
      },
      removeItem: (id: string) => {
        set({ items: [...get().items.filter((item) => item.id !== id)] });
        useToast.getState().toast({
          title: "Item removed from cart",
          type: "success",
        });
      },
      removeAll: () => set({ items: [] }),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export default useCart;
