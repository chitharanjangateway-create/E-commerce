import React from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/common/Footer";
import Navbar from "./components/common/Navbar";
import Account from "./pages/Account";
import AddressBook from "./pages/AddressBook";
import Cart from "./pages/Cart";
import BestSellers from "./pages/BestSellers";
import Checkout from "./pages/Checkout";
import CustomerReviews from "./pages/CustomerReviews";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NewArrivals from "./pages/NewArrivals";
import Orders from "./pages/Orders";
import ProductDetail from "./pages/ProductDetail";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import Shop from "./pages/Shop";
import TrackOrder from "./pages/TrackOrder";
import Wishlist from "./pages/Wishlist";

const AUTH_PATHS = ["/login", "/register"];

export default function App() {
  const location = useLocation();
  const showHeaderFooter = !AUTH_PATHS.includes(location.pathname);

  return (
    <div className="app-shell">
      {showHeaderFooter && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
           <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/account" element={<Account />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/address-book" element={<AddressBook />} />
          <Route path="/new-arrivals" element={<NewArrivals />} />
          <Route path="/best-sellers" element={<BestSellers />} />
          <Route path="/customer-reviews" element={<CustomerReviews />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {showHeaderFooter && <Footer />}
    </div>
  );
}
