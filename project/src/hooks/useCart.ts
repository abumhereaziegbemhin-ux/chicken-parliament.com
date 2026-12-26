import { useCallback, useMemo, useState } from 'react';
import type { CartItem, MenuItem } from '@/lib/supabase';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((menu_item: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.menu_item.id === menu_item.id);
      if (existing) {
        return prev.map((i) =>
          i.menu_item.id === menu_item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { menu_item, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((menuItemId: string) => {
    setItems((prev) => prev.filter((i) => i.menu_item.id !== menuItemId));
  }, []);

  const incrementItem = useCallback((menuItemId: string) => {
    setItems((prev) =>
      prev.map((i) =>
        i.menu_item.id === menuItemId ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  }, []);

  const decrementItem = useCallback((menuItemId: string) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.menu_item.id === menuItemId ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + i.menu_item.price * i.quantity, 0),
    [items]
  );

  return {
    items,
    addItem,
    removeItem,
    incrementItem,
    decrementItem,
    clearCart,
    totalItems,
    totalPrice,
  };
}
