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
  removeFromCart: (productId: number, sizeLabel?: string) => void;
  updateQuantity: (productId: number, quantity: number, sizeLabel?: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((product: Product, size?: SizeOption) => {
    setItems((prev) => {
      const key = size ? `${product.id}-${size.label}` : `${product.id}`;
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize?.label === size?.label
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id &&
          item.selectedSize?.label === size?.label
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, selectedSize: size }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number, sizeLabel?: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize?.label === sizeLabel
          )
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: number, quantity: number, sizeLabel?: string) => {
      if (quantity <= 0) {
        removeFromCart(productId, sizeLabel);
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId &&
          item.selectedSize?.label === sizeLabel
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => {
    const price = item.selectedSize ? item.selectedSize.price : item.product.price;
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
