import React from "react";
import { Link, useNavigate } from "react-router-dom";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import { useAuth } from "../context/AuthContext";
import { ShoppingBag, ArrowRight, Truck, Shield, RotateCcw, Trash2 } from "lucide-react";

export default function Cart() {
  const { items, clearCart, total, subtotal, shipping, tax } = useCart();
  const { addOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    
    const result = addOrder(items, total, shipping, tax, {
      email: user?.email || "",
      fullName: user?.name || "",
      address: user?.address?.address || "",
      city: user?.address?.city || "",
      state: user?.address?.state || "",
      zip: user?.address?.zip || "",
      country: user?.address?.country || "United States",
      phone: user?.address?.phone || ""
    });
    
    clearCart();
    navigate("/track-order", { state: { trackingNumber: result.trackingNumber } });
  };

  if (items.length === 0) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center px-4">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Your cart is empty</h1>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Looks like you haven't added anything to your cart yet.
            Start shopping to fill it up!
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50 min-h-screen py-6 sm:py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">Shopping Cart</span>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-2">
              Your Shopping Bag
            </h1>
            <p className="text-gray-600">
              {items.length} {items.length === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          <button
            onClick={clearCart}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
            Clear Cart
          </button>
        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Cart Items - 2/3 width on desktop */}
          <div className="lg:col-span-2 space-y-4">
            {/* Mobile Clear Cart */}
            <div className="sm:hidden mb-4">
              <button
                onClick={clearCart}
                className="w-full flex items-center justify-center gap-2 py-3 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors font-medium"
              >
                <Trash2 size={16} />
                Clear Cart
              </button>
            </div>

            {/* Cart Items List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-lg font-bold text-gray-900">Cart Items</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {items.map((item, index) => (
                  <CartItem key={item.cartKey} item={item} index={index} />
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary - 1/3 width on desktop (sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Promo Code Box */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-3">Promo Code</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all text-sm"
                  />
                  <button className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors text-sm">
                    Apply
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <CartSummary />

              {/* Trust Badges */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center text-center">
                    <Truck className="w-6 h-6 text-primary-600 mb-2" />
                    <span className="text-xs text-gray-600">Free shipping over $75</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Shield className="w-6 h-6 text-primary-600 mb-2" />
                    <span className="text-xs text-gray-600">Secure checkout</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <RotateCcw className="w-6 h-6 text-primary-600 mb-2" />
                    <span className="text-xs text-gray-600">30-day returns</span>
                  </div>
                </div>
              </div>

              {/* Continue Shopping */}
              <Link
                to="/shop"
                className="flex items-center justify-center gap-2 w-full py-3 text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
