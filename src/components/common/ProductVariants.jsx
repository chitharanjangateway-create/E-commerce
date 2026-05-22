import React from "react";

export default function ProductVariants({ product, selectedColor, selectedSize, onColorChange, onSizeChange }) {
  return (
    <div className="product-variants">
      {product.colors && product.colors.length > 0 && (
        <div className="variant-group">
          <label>Color: <strong>{selectedColor}</strong></label>
          <div className="variant-options color-options">
            {product.colors.map((color) => (
              <button
                key={color}
                className={`variant-option color-option ${selectedColor === color ? "active" : ""}`}
                type="button"
                onClick={() => onColorChange(color)}
                title={color}
                aria-label={`Select ${color} color`}
              >
                <span
                  className="color-swatch"
                  style={{ backgroundColor: product.colorSwatches?.[color] || "#d9d9d9" }}
                />
                <span>{color}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {product.sizes && product.sizes.length > 0 && (
        <div className="variant-group">
          <label>Size: <strong>{selectedSize}</strong></label>
          <div className="variant-options">
            {product.sizes.map((size) => (
              <button
                key={size}
                className={`variant-option ${selectedSize === size ? "active" : ""}`}
                type="button"
                onClick={() => onSizeChange(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
