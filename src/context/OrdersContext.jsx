import React, { createContext, useContext, useMemo, useState } from "react";

const OrdersContext = createContext(null);

const ORDER_STATUSES = ["processing", "shipped", "out_for_delivery", "delivered"];

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);

  const addOrder = (items, total, shipping, tax, customerInfo) => {
    const orderId = Date.now();
    const trackingNum = `TRK${Math.floor(10000000 + Math.random() * 90000000)}`;
    const order = {
      id: orderId,
      trackingNumber: trackingNum,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
      }),
      status: "processing",
      statusHistory: [
        { status: "processing", date: new Date().toISOString(), message: "Order confirmed and being processed" }
      ],
      items: items.map((item) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        selectedColor: item.selectedColor,
        selectedSize: item.selectedSize
      })),
      subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      shipping,
      tax,
      total,
      customerInfo
    };

    setOrders((currentOrders) => [order, ...currentOrders]);
    return { orderId, trackingNumber: trackingNum };
  };

  const getOrder = (orderId) => {
    return orders.find(order => order.id === orderId);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: newStatus,
              statusHistory: [
                ...order.statusHistory,
                { status: newStatus, date: new Date().toISOString(), message: getStatusMessage(newStatus) }
              ]
            }
          : order
      )
    );
  };

  const getStatusMessage = (status) => {
    const messages = {
      processing: "Order confirmed and being processed",
      shipped: "Order has been shipped from our warehouse",
      out_for_delivery: "Package is out for delivery",
      delivered: "Order has been delivered successfully"
    };
    return messages[status] || "Status updated";
  };

  const value = useMemo(() => ({
    orders,
    addOrder,
    getOrder,
    updateOrderStatus,
    ORDER_STATUSES
  }), [orders]);

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrdersContext);

  if (!context) {
    throw new Error("useOrders must be used within an OrdersProvider");
  }

  return context;
}
