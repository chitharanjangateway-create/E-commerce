import React, { createContext, useContext, useMemo, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);

  const toggleWishlist = (product) => {
    setItems((currentItems) => {
      const isSaved = currentItems.some((item) => item.id === product.id);

      if (isSaved) {
        return currentItems.filter((item) => item.id !== product.id);
      }

      return [...currentItems, product];
    });
  };

  const isInWishlist = (id) => items.some((item) => item.id === id);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      toggleWishlist,
      isInWishlist
    }),
    [items]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }

  return context;
}
