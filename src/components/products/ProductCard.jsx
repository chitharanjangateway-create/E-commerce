import { Heart, ShoppingCart, Star, Sparkles, GitCompare } from "lucide-react";
import React, { useCallback, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

export default function ProductCard({ product, index = 0 }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const saved = isInWishlist(product.id);
  const cardRef = useRef(null);

  const defaultColor = product.colors?.[0];
  const defaultSize = product.sizes?.[0];

  const basePrice = product.price +
    (product.colorPriceAdjustments?.[defaultColor] || 0) +
    (product.sizePriceAdjustments?.[defaultSize] || 0);

  const finalOriginalPrice = product.originalPrice
    ? product.originalPrice +
      (product.colorPriceAdjustments?.[defaultColor] || 0) +
      (product.sizePriceAdjustments?.[defaultSize] || 0)
    : null;

  const discount = finalOriginalPrice
    ? Math.round(((finalOriginalPrice - basePrice) / finalOriginalPrice) * 100)
    : 0;

  const isNew = product.rating >= 4.7;
  const isSale = discount > 0;

  const defaultProduct = {
    ...product,
    image: product.colorImages?.[defaultColor] || product.image,
    price: basePrice,
    originalPrice: finalOriginalPrice,
    selectedColor: defaultColor,
    selectedSize: defaultSize
  };

  // Flipkart smooth tilt effect on mousemove
  const handleTilt = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -3;
    const rotateY = ((x - centerX) / centerX) * 3;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  }, []);

  const handleTiltReset = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "";
  }, []);

  return (
    <article
      ref={cardRef}
      className="group relative bg-white rounded-2xl overflow-hidden product-card-shadow transition-all duration-500 flex flex-col animate-fadeInUp cursor-pointer"
      style={{
        animationDelay: `${index * 80}ms`,
        animationFillMode: "backwards"
      }}
      onMouseMove={handleTilt}
      onMouseLeave={handleTiltReset}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Image Container */}
      <div
        className="relative overflow-hidden aspect-[4/5] bg-gray-100"
        onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`); }}
      >
        <img
          src={defaultProduct.image}
          alt={product.name}
          className="w-full h-full object-cover product-img-zoom"
          loading="lazy"
        />

        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 ease-out" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/0 via-primary-600/0 to-primary-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isSale && (
            <span className="px-3 py-1 bg-gradient-to-r from-red-500 to-rose-500 text-white text-xs font-bold rounded-md shadow-lg animate-spring-scale" style={{ animationDelay: `${index * 80}ms` }}>
              -{discount}% OFF
            </span>
          )}
          {isNew && !isSale && (
            <span className="px-3 py-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs font-bold rounded-md shadow-lg flex items-center gap-1 animate-spring-in">
              <Sparkles size={12} />
              NEW
            </span>
          )}
          {product.badge && !isSale && !isNew && (
            <span className="px-3 py-1 bg-gray-900 text-white text-xs font-bold rounded-md shadow-lg">
              {product.badge}
            </span>
          )}
        </div>

        {/* Quick Actions — Flipkart style: smooth slide from top-right */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 translate-x-6 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400 ease-out">
          {/* Compare button — NEW */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); }}
            className="w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-primary-500 hover:text-white text-gray-700 transition-all duration-300"
            aria-label="Compare"
          >
            <GitCompare size={15} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 ${
              saved
                ? "bg-red-500 text-white"
                : "bg-white/95 backdrop-blur-sm text-gray-700 hover:bg-red-500 hover:text-white"
            }`}
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={16} fill={saved ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(defaultProduct);
            }}
            disabled={product.stock === 0}
            className="w-9 h-9 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-lg hover:bg-primary-600 hover:scale-110 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Add to cart"
          >
            <ShoppingCart size={16} />
          </button>
        </div>

        {/* Quick View Button */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`); }}
            className="w-full py-2.5 bg-white/95 backdrop-blur-sm text-center text-sm font-bold text-gray-900 rounded-xl hover:bg-white border border-gray-200 hover:border-primary-300 transition-all duration-300 shadow-sm animate-slide-up-bounce"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 lg:p-5 flex flex-col flex-1">
        {/* Category */}
        <span className="text-[10px] font-bold text-primary-600 uppercase tracking-widest mb-1.5">
          {product.category}
        </span>

        {/* Title */}
        <Link
          to={`/product/${product.id}`}
          onClick={(e) => e.stopPropagation()}
          className="block"
        >
          <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors duration-300 leading-tight text-[15px]">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={13}
                className={i < Math.floor(product.rating) ? "text-amber-400 fill-amber-400" : "text-gray-200"}
              />
            ))}
          </div>
          <span className="text-xs font-bold text-gray-900">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviewCount})</span>
        </div>

        {/* Color Options — Mini */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mb-3">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color}
                className="w-4 h-4 rounded-full border border-gray-200 cursor-pointer hover:scale-125 transition-transform duration-200 hover:border-primary-400"
                style={{ backgroundColor: product.colorSwatches?.[color] || '#ccc' }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-gray-400 font-semibold">+{product.colors.length - 4}</span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="text-lg font-bold text-gray-900">${basePrice.toFixed(0)}</span>
            {finalOriginalPrice && (
              <span className="text-xs text-gray-400 line-through">${finalOriginalPrice.toFixed(0)}</span>
            )}
            {isSale && (
              <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[10px] font-bold rounded-full border border-red-100">
                {Math.round(((finalOriginalPrice - basePrice) / finalOriginalPrice) * 100)}% off
              </span>
            )}
          </div>

          {/* Add to Cart Button — Flipkart yellow button style */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); addToCart(defaultProduct); }}
            disabled={product.stock === 0}
            className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 hover-lift-smooth btn-press ${
              product.stock === 0
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 shadow-md hover:shadow-lg"
            }`}
          >
            {product.stock === 0 ? (
              "Out of Stock"
            ) : (
              <>
                <ShoppingCart size={16} />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
