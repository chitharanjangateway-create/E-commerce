import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrdersContext";
import { useAuth } from "../../context/AuthContext";
import { ShoppingBag, Truck, Shield, ArrowRight, Lock } from "lucide-react";

export default function CartSummary() {
  const { subtotal, itemCount, shipping, tax, total, items, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();

  const freeShippingThreshold = 120;
  const progressToFreeShipping = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const needsFreeShipping = subtotal > 0 && subtotal < freeShippingThreshold;
  const amountToFreeShipping = freeShippingThreshold - subtotal;

  return (
    <aside className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-primary-600" />
          Order Summary
        </h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Free Shipping Progress */}
        {needsFreeShipping && (
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-4 border border-primary-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-700">
                Free shipping progress
              </span>
              <span className="text-sm font-bold text-primary-600">
                ${amountToFreeShipping.toFixed(2)} away
              </span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-500"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Add ${amountToFreeShipping.toFixed(2)} more to qualify for FREE shipping!
            </p>
          </div>
        )}

        {/* Price Breakdown */}
        <dl className="space-y-4">
          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Items ({itemCount})</dt>
            <dd className="font-semibold text-gray-900">${subtotal.toFixed(2)}</dd>
          </div>

          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Shipping</dt>
            <dd className="font-semibold text-gray-900">
              {shipping === 0 ? (
                <span className="text-green-600 flex items-center gap-1">
                  <Truck size={16} />
                  FREE
                </span>
              ) : (
                `$${shipping.toFixed(2)}`
              )}
            </dd>
          </div>

          <div className="flex items-center justify-between">
            <dt className="text-gray-600">Estimated tax</dt>
            <dd className="font-semibold text-gray-900">${tax.toFixed(2)}</dd>
          </div>

          {/* Total */}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <dt className="text-lg font-bold text-gray-900">Total</dt>
              <dd className="text-2xl font-bold text-primary-600">${total.toFixed(2)}</dd>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Including tax and shipping
            </p>
          </div>
        </dl>

        {/* Place Order Button */}
        <button
          onClick={() => {
            if (itemCount === 0) return;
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
          }}
          disabled={itemCount === 0}
          className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-white shadow-lg transition-all duration-300 ${
            itemCount === 0
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 hover:shadow-xl hover:-translate-y-0.5"
          }`}
        >
          <Lock size={20} />
          <span>Place Order</span>
        </button>

        {/* Checkout Button */}
        <Link
          to="/checkout"
          className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-white shadow-lg transition-all duration-300 ${
            itemCount === 0
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 hover:shadow-xl hover:-translate-y-0.5"
          }`}
        >
          <ShoppingBag size={20} />
          <span>Proceed to Checkout</span>
          <ArrowRight size={18} />
        </Link>

        {/* Security Trust Badges */}
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center justify-center gap-4 text-gray-500 text-sm">
            <div className="flex items-center gap-1.5">
              <Shield size={16} className="text-green-600" />
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span>SSL Encrypted</span>
            </div>
          </div>
        </div>

        {/* Continue Shopping Link */}
        <div className="text-center pt-2">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary-600 font-medium transition-colors"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            Continue Shopping
          </Link>
        </div>
      </div>
    </aside>
  );
}
