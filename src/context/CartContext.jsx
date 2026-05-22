import React, { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const getCartKey = (product) =>
    [product.id, product.selectedColor || "default", product.selectedSize || "default"].join("-");

  const addToCart = (product, quantity = 1) => {
    setItems((currentItems) => {
      const cartKey = getCartKey(product);
      const existingItem = currentItems.find((item) => item.cartKey === cartKey);

      if (existingItem) {
        return currentItems.map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + quantity } : item
        );
      }

      return [...currentItems, { ...product, cartKey, quantity }];
    });
  };

  const removeFromCart = (cartKey) => {
    setItems((currentItems) => currentItems.filter((item) => item.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey, quantity) => {
    if (quantity < 1) {
      removeFromCart(cartKey);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) => (item.cartKey === cartKey ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setItems([]);

  const value = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 120 || subtotal === 0 ? 0 : 12;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    return {
      items,
      itemCount,
      subtotal,
      shipping,
      tax,
      total,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
