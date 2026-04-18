import React, { createContext, useContext, useState, useCallback } from "react";
import type { Product, SizeOption } from "../data/products";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: SizeOption;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, size?: SizeOption) => void;
  removeFromCart: (productId: number, sizePrice?: number) => void;
  updateQuantity: (productId: number, quantity: number, sizePrice?: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // ✅ ADD TO CART
  const addToCart = useCallback((product: Product, size?: SizeOption) => {
    setItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          (item.selectedSize?.price || 0) === (size?.price || 0)
      );

      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id &&
          (item.selectedSize?.price || 0) === (size?.price || 0)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { product, quantity: 1, selectedSize: size }];
    });
  }, []);

  // ✅ REMOVE FROM CART
  const removeFromCart = useCallback((productId: number, sizePrice?: number) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            (item.selectedSize?.price || 0) === (sizePrice || 0)
          )
      )
    );
  }, []);

  // ✅ UPDATE QUANTITY
  const updateQuantity = useCallback(
    (productId: number, quantity: number, sizePrice?: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, sizePrice);
        return;
      }

      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId &&
          (item.selectedSize?.price || 0) === (sizePrice || 0)
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setItems([]), []);

  // ✅ TOTAL ITEMS
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  // ✅ TOTAL PRICE
  const totalPrice = items.reduce((sum, item) => {
    const price = item.selectedSize?.price ?? item.product.price;
    return sum + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}