import React from "react";
import { Link } from "react-router-dom";
import ProductList from "../components/products/ProductList";
import { useWishlist } from "../context/WishlistContext";

export default function Wishlist() {
  const { items } = useWishlist();

  return (
    <section className="container page-layout">
      <div className="page-title">
        <span className="eyebrow">Wishlist</span>
        <h1>Saved products</h1>
      </div>
      {items.length === 0 ? (
        <div className="empty-state">
          <p>No saved items yet.</p>
          <Link to="/shop" className="button primary">
            Browse products
          </Link>
        </div>
      ) : (
        <ProductList products={items} />
      )}
    </section>
  );
}
