import { useState, useEffect, Fragment } from "react";
import { Link, useLocation } from "react-router-dom";
import { Package, Truck, MapPin, CheckCircle, Clock } from "lucide-react";
import { useOrders } from "../context/OrdersContext";

const statusIcons = {
  processing: Clock,
  shipped: Truck,
  out_for_delivery: MapPin,
  delivered: CheckCircle
};

const statusLabels = {
  processing: "Processing",
  shipped: "Shipped",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered"
};

export default function TrackOrder() {
  const { orders } = useOrders();
  const location = useLocation();
  const [trackingNumber, setTrackingNumber] = useState(location.state?.trackingNumber || "");
  const [foundOrder, setFoundOrder] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setError("");
    setFoundOrder(null);
    
    if (!trackingNumber.trim()) {
      setError("Please enter a tracking number");
      return;
    }

    const order = orders.find(o => o.trackingNumber === trackingNumber.toUpperCase());
    
    if (order) {
      setFoundOrder(order);
    } else {
      setError("Tracking number not found. Please check and try again.");
    }
  };

  useEffect(() => {
    if (location.state?.trackingNumber) {
      handleTrack();
    }
  }, []);

  const getCurrentStatusIndex = (status) => {
    const statuses = ["processing", "shipped", "out_for_delivery", "delivered"];
    return statuses.indexOf(status);
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-6 sm:py-8 lg:py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">Track Order</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-2">Track Your Package</h1>
          <p className="text-gray-600">Enter your tracking number to see the latest status</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-8">
          <form onSubmit={handleTrack} className="max-w-lg">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label htmlFor="tracking" className="label">Tracking Number</label>
                <div className="relative">
                  <input
                    id="tracking"
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="e.g., TRK12345678"
                    className="input pl-12"
                  />
                  <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                </div>
                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 shadow-lg hover:shadow-xl h-[42px] sm:h-auto"
              >
                Track
              </button>
            </div>
          </form>
        </div>

        {foundOrder && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
            <div className="border-b border-gray-200 pb-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Order #{foundOrder.id}</h2>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="text-gray-600">Tracking: <strong className="text-gray-900">{foundOrder.trackingNumber}</strong></span>
                <span className="text-gray-600">Estimated Delivery: <strong className="text-primary-600">{foundOrder.estimatedDelivery}</strong></span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between mb-8">
                {["processing", "shipped", "out_for_delivery", "delivered"].map((status, idx) => {
                  const currentIdx = getCurrentStatusIndex(foundOrder.status);
                  const isComplete = idx <= currentIdx;
                  const isActive = idx === currentIdx;
                  const Icon = statusIcons[status];

                  return (
                    <Fragment key={status}>
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                          isComplete ? "bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg" : "bg-gray-100 text-gray-400"
                        }`}>
                          <Icon size={20} />
                        </div>
                        <span className={`mt-2 text-xs font-medium text-center ${isComplete ? "text-gray-900" : "text-gray-500"}`}>
                          {statusLabels[status]}
                        </span>
                      </div>
                      {idx < 3 && (
                        <div className={`flex-1 h-1 mx-2 rounded ${
                          idx < currentIdx ? "bg-primary-500" : "bg-gray-200"
                        }`} />
                      )}
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}