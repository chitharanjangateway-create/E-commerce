import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { OrdersProvider } from "./context/OrdersContext";
import { WishlistProvider } from "./context/WishlistContext";
import "./styles/globals.css";

createRoot(document.getElementById("root")).render(
  React.createElement(
    React.StrictMode,
    null,
    React.createElement(
      BrowserRouter,
      {
        future: {
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }
      },
      React.createElement(
        CartProvider,
        null,
        React.createElement(
          AuthProvider,
          null,
          React.createElement(
            OrdersProvider,
            null,
            React.createElement(WishlistProvider, null, React.createElement(App))
          )
        )
      )
    )
  )
);
