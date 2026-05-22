import React from "react";

export default function ProductSpecs({ specifications }) {
  return (
    <section className="product-specs">
      <h3>Product Details</h3>
      <div className="specs-grid">
        {Object.entries(specifications).map(([key, value]) => (
          <div key={key} className="spec-item">
            <div className="spec-label">{key.charAt(0).toUpperCase() + key.slice(1)}</div>
            <div className="spec-value">{value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
