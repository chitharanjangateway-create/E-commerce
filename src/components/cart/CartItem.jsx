import { Minus, Plus, Trash2, X } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function CartItem({ item, index }) {
  const { removeFromCart, updateQuantity } = useCart();
  const [isRemoving, setIsRemoving] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleRemove = () => {
    setIsRemoving(true);
    setTimeout(() => {
      removeFromCart(item.cartKey);
    }, 300);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) {
      setShowConfirm(true);
    } else {
      updateQuantity(item.cartKey, newQuantity);
    }
  };

  const lineTotal = (item.price * item.quantity).toFixed(2);

  return (
    <>
      <article
        className={`cart-item-wrapper transition-all duration-300 ${isRemoving ? "opacity-0 -translate-x-4 scale-95" : "opacity-100 translate-x-0 scale-100"}`}
        style={{ animationDelay: `${index * 0.05}s` }}
      >
        <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 hover:shadow-md transition-shadow">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start">
            {/* Product Image */}
            <div className="sm:col-span-3">
              <Link to={`/product/${item.id}`} className="block relative group">
                <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                {/* Mobile Remove Button - shown on small screens */}
                <button
                  onClick={() => setShowConfirm(true)}
                  className="sm:hidden absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors"
                  aria-label="Remove item"
                >
                  <X size={16} className="text-red-500" />
                </button>
              </Link>
            </div>

            {/* Product Details */}
            <div className="sm:col-span-7 flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">
                    {item.category || "Category"}
                  </span>
                  <Link to={`/product/${item.id}`}>
                    <h3 className="font-bold text-gray-900 mt-1 mb-2 text-lg leading-tight hover:text-primary-600 transition-colors line-clamp-2">
                      {item.name}
                    </h3>
                  </Link>

                  {/* Variants */}
                  {(item.selectedColor || item.selectedSize) && (
                    <div className="flex items-center gap-3 mb-3">
                      {item.selectedColor && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-gray-500">Color:</span>
                          <span className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">
                            {item.selectedColor}
                          </span>
                        </div>
                      )}
                      {item.selectedSize && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-gray-500">Size:</span>
                          <span className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">
                            {item.selectedSize}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Desktop Remove Button */}
                <button
                  onClick={() => setShowConfirm(true)}
                  className="hidden sm:flex w-10 h-10 items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* Price (Mobile) */}
              <div className="sm:hidden mt-auto pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Price</span>
                  <span className="text-lg font-bold text-gray-900">${item.price.toFixed(2)}</span>
                </div>
              </div>

              {/* Quantity Controls - Desktop */}
              <div className="hidden sm:flex items-center gap-4 mt-4">
                <span className="text-sm text-gray-600 font-medium">Quantity</span>
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors rounded-l-lg"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-semibold text-gray-900">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(item.quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors rounded-r-lg"
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Price Column - Desktop */}
            <div className="hidden sm:block sm:col-span-2 text-right">
              <div className="flex flex-col items-end justify-center h-full">
                <span className="text-sm text-gray-500 mb-1">Price</span>
                <div className="text-2xl font-bold text-gray-900">${lineTotal}</div>
                {item.quantity > 1 && (
                  <span className="text-xs text-gray-500 mt-1">
                    ${item.price.toFixed(2)} each
                  </span>
                )}
              </div>
            </div>

            {/* Mobile Quantity & Price */}
            <div className="sm:hidden grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
              <div>
                <span className="text-sm text-gray-600 block mb-2">Quantity</span>
                <div className="flex items-center border border-gray-200 rounded-lg w-fit">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm text-gray-600 block mb-2">Total</span>
                <div className="text-xl font-bold text-gray-900">${lineTotal}</div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Remove Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl animate-fadeInUp">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Remove Item?</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to remove this item from your cart?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRemove}
                className="flex-1 px-4 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}