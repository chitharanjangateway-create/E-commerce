import React from "react";
import ProductList from "../components/products/ProductList";
import { products } from "../data/products";

export default function NewArrivals() {
  const newestProducts = products.slice().sort((a, b) => b.id - a.id);

  return (
    <section className="container page-layout">
      <div className="page-title">
        <span className="eyebrow">Company</span>
        <h1>New arrivals</h1>
        <p>{newestProducts.length} newly added essentials selected for fit, fabric, color, and everyday style.</p>
      </div>
      <ProductList products={newestProducts} />
    </section>
  );
}
