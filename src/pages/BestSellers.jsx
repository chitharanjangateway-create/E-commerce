import React from "react";
import ProductList from "../components/products/ProductList";
import { products } from "../data/products";

export default function BestSellers() {
  const bestSellers = products
    .slice()
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);

  return (
    <section className="container page-layout">
      <div className="page-title">
        <span className="eyebrow">Company</span>
        <h1>Best sellers</h1>
        <p>{bestSellers.length} customer-favorite essentials with strong ratings, loved colors, and reliable size availability.</p>
      </div>
      <ProductList products={bestSellers} />
    </section>
  );
}
