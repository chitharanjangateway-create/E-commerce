import React from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle, ChevronRight, PackageCheck, Package } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";

export default function Orders() {
  const { orders } = useOrders();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message;

  if (orders.length === 0) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center px-4">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
            <PackageCheck className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">No orders yet</h1>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            You haven't placed any orders yet. Start shopping to fill it up!
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start Shopping
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-6 sm:py-8 lg:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {message && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="text-green-800 font-medium">{message}</p>
          </div>
        )}

        <div className="mb-6 sm:mb-8">
          <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">Orders</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-2">Your Orders</h1>
          <p className="text-gray-600">{orders.length} order{orders.length !== 1 ? "s" : ""} placed</p>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <article key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 bg-gray-50/50">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-gray-900">Order #{order.id}</h3>
                        <p className="text-sm text-gray-500">{order.date}</p>
                        {order.trackingNumber && (
                          <p className="text-xs text-primary-600 mt-1">Tracking: {order.trackingNumber}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary-600">${order.total.toFixed(2)}</div>
                        <p className="text-sm text-gray-500">{order.items.length} item{order.items.length !== 1 ? "s" : ""}</p>
                      </div>
                    </div>
              </div>

              <div className="p-6">
                <div className="space-y-4 mb-6">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900">{item.name}</h4>
                        <div className="flex gap-4 text-sm text-gray-500 mt-1">
                          {item.selectedColor && <span>{item.selectedColor}</span>}
                          {item.selectedSize && <span>Size {item.selectedSize}</span>}
                        </div>
                        <p className="text-sm text-gray-500 mt-1">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {order.customerInfo && (
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Shipping Address</h4>
                    <p className="text-sm text-gray-600">
                      {order.customerInfo.fullName}<br />
                      {order.customerInfo.address}<br />
                      {order.customerInfo.city}, {order.customerInfo.zip}
                    </p>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-4">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">${order.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-medium">{order.shipping === 0 ? "Free" : `$${order.shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-medium">${order.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gray-200">
                      <span className="font-bold text-gray-900">Total</span>
                      <span className="font-bold text-primary-600">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {itemCount > 0 && (
          <div className="mt-8 text-center">
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              View cart ({itemCount} items)
            </Link>
          </div>
        )}

        {orders.length > 0 && (
          <div className="mt-4 text-center">
            <Link
              to="/track-order"
              className="inline-flex items-center gap-2 px-6 py-3 text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              <Package className="w-4 h-4" />
              Track an Order
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
