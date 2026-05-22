import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Star,
  Minus,
  Plus,
  Truck,
  Shield,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Check
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) {
    return (
      <section className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/shop" className="btn btn-primary">
            <ArrowLeft size={18} />
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  const saved = isInWishlist(product.id);
  const activeColor = selectedColor || product.colors?.[0] || "";
  const activeSize = selectedSize || product.sizes?.[0] || "";

  const colorPriceAdjustment = product.colorPriceAdjustments?.[activeColor] || 0;
  const sizePriceAdjustment = product.sizePriceAdjustments?.[activeSize] || 0;
  const currentPrice = product.price + colorPriceAdjustment + sizePriceAdjustment;
  const totalPrice = currentPrice * quantity;

  const currentOriginalPrice = product.originalPrice
    ? product.originalPrice + colorPriceAdjustment + sizePriceAdjustment
    : null;

  const discountPercent = currentOriginalPrice
    ? Math.round(((currentOriginalPrice - currentPrice) / currentOriginalPrice) * 100)
    : 0;

  // Build image array with main product image + color variants
  const allImages = [
    product.image,
    ...(product.colorImages ? Object.values(product.colorImages) : []),
  ].filter((img, idx, arr) => arr.indexOf(img) === idx); // dedupe

  const currentImage = allImages[currentImageIndex] || product.colorImages?.[activeColor] || product.image;

  const handleColorSelect = (color) => {
    setSelectedColor(color);

    const colorImage = product.colorImages?.[color];
    const colorImageIndex = colorImage ? allImages.indexOf(colorImage) : -1;

    if (colorImageIndex >= 0) {
      setCurrentImageIndex(colorImageIndex);
    }
  };

  const handleAddToCart = () => {
    const selectedProduct = {
      ...product,
      image: currentImage,
      price: currentPrice,
      originalPrice: currentOriginalPrice,
      selectedColor: activeColor,
      selectedSize: activeSize,
    };
    addToCart(selectedProduct, quantity);
  };

  const discount = currentOriginalPrice ? currentOriginalPrice - currentPrice : 0;

  // Related products (same category, different items)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/shop" className="hover:text-primary-600 transition-colors">Shop</Link>
            <span>/</span>
            <Link to={`/shop?category=${product.category}`} className="hover:text-primary-600 transition-colors">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-lg group">
              <img
                src={currentImage}
                alt={`${product.name} in ${activeColor}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {discountPercent > 0 && (
                  <span className="px-3 py-1.5 bg-red-500 text-white text-sm font-bold rounded-lg shadow-lg">
                    -{discountPercent}% OFF
                  </span>
                )}
                {product.badge && discountPercent === 0 && (
                  <span className="px-3 py-1.5 bg-gray-900 text-white text-sm font-bold rounded-lg shadow-lg">
                    {product.badge}
                  </span>
                )}
                {product.stock <= 5 && product.stock > 0 && (
                  <span className="px-3 py-1.5 bg-amber-500 text-white text-sm font-bold rounded-lg shadow-lg">
                    Only {product.stock} left!
                  </span>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart
                  size={24}
                  className={saved ? "fill-red-500 text-red-500" : "text-gray-600"}
                />
              </button>

              {/* Navigation arrows for image gallery */}
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {allImages.length > 1 && (
              <div className="grid grid-cols-5 gap-3">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      currentImageIndex === idx
                        ? "border-primary-500 ring-2 ring-primary-500/20"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:sticky lg:top-24 lg:self-start space-y-6">
            {/* Category & Title */}
            <div>
              <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">
                {product.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < Math.floor(product.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-200"
                      }
                    />
                  ))}
                </div>
                <span className="font-semibold text-gray-900">{product.rating}</span>
                <span className="text-gray-500">({product.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">${currentPrice}</span>
              {currentOriginalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">
                    ${currentOriginalPrice}
                  </span>
                  <span className="px-2 py-1 bg-red-100 text-red-600 text-sm font-bold rounded">
                    Save ${discount.toFixed(2)}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">{product.description}</p>

            {/* Variant Summary */}
            <div className="flex flex-wrap gap-4 py-4 border-y border-gray-200">
              {activeColor && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Color:</span>
                  <span className="font-semibold text-gray-900">{activeColor}</span>
                </div>
              )}
              {activeSize && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Size:</span>
                  <span className="font-semibold text-gray-900">{activeSize}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Quantity:</span>
                <span className="font-semibold text-gray-900">{quantity}</span>
              </div>
            </div>

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  Color: <span className="font-normal text-gray-600">{activeColor}</span>
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => handleColorSelect(color)}
                      className={`w-12 h-12 rounded-full border-2 transition-all hover:scale-105 ${
                        activeColor === color
                          ? "border-primary-500 ring-2 ring-primary-500/20"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      style={{
                        backgroundColor: product.colorSwatches?.[color] || "#ccc",
                      }}
                      title={color}
                      aria-label={`Select ${color}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Size: <span className="font-normal text-gray-600">{activeSize}</span>
                  </h3>
                  <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] px-4 py-2.5 rounded-xl border-2 font-semibold transition-all ${
                        activeSize === size
                          ? "border-primary-500 bg-primary-50 text-primary-600"
                          : "border-gray-200 text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, Number(e.target.value))))}
                    className="w-16 text-center font-bold text-gray-900 border-0 focus:ring-0"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <span className="text-sm text-gray-500">
                  {product.stock > 10 ? "In stock" : `Only ${product.stock} left`}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-white text-lg shadow-lg transition-all duration-300 ${
                  product.stock === 0
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 hover:shadow-xl hover:-translate-y-1"
                }`}
              >
                <ShoppingCart size={22} />
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`w-16 h-14 rounded-xl border-2 font-semibold transition-all flex items-center justify-center ${
                  saved
                    ? "border-red-500 bg-red-50 text-red-500"
                    : "border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-500"
                }`}
              >
                <Heart size={24} fill={saved ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="flex flex-col items-center text-center p-3 rounded-xl bg-gray-50">
                <Truck className="w-6 h-6 text-primary-600 mb-2" />
                <span className="text-xs font-medium text-gray-700">Free shipping over $75</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-xl bg-gray-50">
                <Shield className="w-6 h-6 text-primary-600 mb-2" />
                <span className="text-xs font-medium text-gray-700">2-year warranty</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded-xl bg-gray-50">
                <RotateCcw className="w-6 h-6 text-primary-600 mb-2" />
                <span className="text-xs font-medium text-gray-700">30-day returns</span>
              </div>
            </div>

            {/* SKU & Category */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">SKU:</span> {product.id.toString().padStart(6, '0')}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                <span className="font-medium text-gray-700">Category:</span>{" "}
                <Link to={`/shop?category=${product.category}`} className="text-primary-600 hover:underline">
                  {product.category}
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Tabs Header */}
          <div className="border-b border-gray-200">
            <nav className="flex gap-8 px-6">
              {["description", "specifications", "reviews"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? "border-primary-500 text-primary-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab}
                  {tab === "reviews" && ` (${product.reviews?.length || 0})`}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-8">
            {activeTab === "description" && (
              <div className="prose max-w-none text-gray-600 leading-relaxed">
                <p>{product.description}</p>
              </div>
            )}

            {activeTab === "specifications" && product.specifications && (
              <div className="grid sm:grid-cols-2 gap-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3 border-b border-gray-100">
                    <span className="font-medium text-gray-900 capitalize">{key}</span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                {/* Rating Overview */}
                <div className="flex items-center gap-8 mb-8 pb-8 border-b border-gray-200">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-gray-900 mb-2">{product.rating}</div>
                    <div className="flex gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200"}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">{product.reviewCount} reviews</p>
                  </div>
                  <div className="flex-1 max-w-md">
                    <p className="text-gray-600 leading-relaxed">
                      {product.reviews?.length > 0
                        ? "Here's what customers are saying about this product."
                        : "No reviews yet. Be the first to review this product!"}
                    </p>
                  </div>
                </div>

                {/* Reviews List */}
                {product.reviews && product.reviews.length > 0 ? (
                  <div className="space-y-6">
                    {product.reviews.map((review, idx) => (
                      <div key={idx} className="pb-6 border-b border-gray-100 last:border-0">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="font-semibold text-gray-900">{review.author}</div>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <span>{review.date}</span>
                            </div>
                          </div>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={14}
                                className={i < review.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-600 leading-relaxed">{review.text}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 mb-4">No reviews yet</p>
                    <button className="px-6 py-3 bg-primary-100 text-primary-600 font-semibold rounded-lg hover:bg-primary-200 transition-colors">
                      Write a Review
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">
                      {relatedProduct.category}
                    </span>
                    <h3 className="font-bold text-gray-900 mt-1 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-gray-900">${relatedProduct.price}</span>
                      {relatedProduct.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${relatedProduct.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
