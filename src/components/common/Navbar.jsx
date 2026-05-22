import { Heart, LogOut, Menu, ShoppingBag, ShoppingCart, User, X, Search, ChevronDown } from "lucide-react";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrdersContext";
import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";

const navigation = [
  { to: "/", label: "Home", end: true },
  { to: "/shop", label: "Shop" },
  { to: "/new-arrivals", label: "New Arrivals" },
  { to: "/best-sellers", label: "Best Sellers" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [accountOpen, setAccountOpen] = useState(false);
  const searchRef = useRef(null);
  const accountMenuRef = useRef(null);
  const location = useLocation();
  const { itemCount } = useCart();
  const { count } = useWishlist();
  const { orders } = useOrders();
  const { user, isAuthenticated, logout } = useAuth();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setAccountOpen(false);
  }, [location.pathname]);

  // Body scroll lock when mobile menu / account dropdown open
  useEffect(() => {
    document.body.classList.toggle("nav-open", mobileMenuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [mobileMenuOpen]);

  // Close account dropdown on outside click
  useEffect(() => {
    if (!accountOpen) return;
    const handleClick = (e) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [accountOpen]);

  // Keyboard escape handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (accountOpen) setAccountOpen(false);
        if (searchOpen) setSearchOpen(false);
        if (mobileMenuOpen) setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [accountOpen, searchOpen, mobileMenuOpen]);

  // Reset transition on searchOpen toggle
  const searchBarAnimation = searchOpen
    ? "opacity-100 scale-x-100 transform translate-y-0 pointer-events-auto"
    : "opacity-0 scale-x-90 transform translate-y-2 pointer-events-none";

  const navLinkClass = ({ isActive }) =>
    `nav-link text-sm font-semibold transition-all duration-200 px-3 py-1.5 rounded-lg ${
      isActive
        ? "text-primary-600 bg-primary-50"
        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-2xl border-b border-gray-200 shadow-sm transition-shadow duration-300">
      {/* ---- Top promotional strip (Flipkart-style) ---- */}
      <div className="relative overflow-hidden h-[26px] text-xs font-medium bg-gradient-to-r from-orange-500 via-rose-500 to-orange-500 text-white flex items-center justify-center gap-2 animate-banner-sweep select-none">
        <span>🎉 Free Shipping on Orders Over $50</span>
        <span className="opacity-50">|</span>
        <span>⚡ Up to 40% Off on New Arrivals</span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 lg:h-16">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group flex-shrink-0 hover:scale-105 transition-transform duration-300"
          >
            <div className="w-9 h-9 lg:w-11 lg:h-11 bg-gradient-to-br from-orange-400 to-rose-500 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow duration-300">
              <ShoppingBag className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <span className="text-xl lg:text-2xl font-extrabold bg-gradient-to-r from-orange-500 via-rose-500 to-orange-400 bg-clip-text text-transparent">
              Marketly
            </span>
          </Link>

          {/* ---- Desktop Search Bar (Flipkart-style) ---- */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-8">
            <div
              ref={searchRef}
              className={`relative w-full transition-all duration-400 ease-out ${searchBarAnimation}`}
            >
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                size={18}
              />
              <input
                type="text"
                placeholder="Search for Products, Brands and More..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-20 py-2.5 text-sm border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition-all duration-300 text-gray-800 placeholder:text-gray-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-14 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
              <button
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-gradient-to-r from-orange-500 to-rose-500 text-white text-sm font-semibold rounded-md hover:from-orange-600 hover:to-rose-600 transition-all duration-300 shadow-sm hover:shadow-md"
                aria-label="Search"
              >
                Search
              </button>
            </div>
          </div>

          {/* ---- Desktop Navigation Links ---- */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative inline-block px-3 py-1.5 text-sm font-semibold transition-all duration-200 rounded-lg border-underline ${
                    isActive ? "text-orange-600 font-bold" : "text-gray-600 hover:text-gray-900"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* ---- Desktop Actions ---- */}
          <div className="hidden lg:flex items-center gap-1.5">
            {/* Wishlist */}
            <NavLink
              to="/wishlist"
              className="relative p-2.5 text-gray-600 hover:text-rose-500 transition-colors hover:bg-rose-50 rounded-full"
              aria-label={`Wishlist, ${count} items`}
            >
              <Heart size={20} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-gradient-to-r from-rose-500 to-orange-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-md animate-spring-in">
                  {count}
                </span>
              )}
            </NavLink>

            {/* Cart */}
            <NavLink
              to="/cart"
              className="relative p-2.5 text-gray-600 hover:text-orange-500 transition-colors hover:bg-orange-50 rounded-full"
              aria-label={`Cart, ${itemCount} items`}
            >
              <div className="relative">
                <ShoppingCart size={20} strokeWidth={1.5} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-gradient-to-r from-orange-500 to-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-md animate-pop-in">
                    {itemCount}
                  </span>
                )}
              </div>
            </NavLink>

            {/* Account Dropdown */}
            <div className="relative" ref={accountMenuRef}>
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center gap-1 p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-full transition-all duration-200"
                aria-label="Account"
              >
                {isAuthenticated ? (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center text-white font-extrabold text-xs">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                ) : (
                  <User size={20} strokeWidth={1.5} />
                )}
                <ChevronDown
                  size={13}
                  className={`text-gray-400 transition-transform duration-200 ${accountOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Account Dropdown Panel */}
              <div
                className={`absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden origin-top transform transition-all duration-300 ease-out ${
                  accountOpen
                    ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="p-3">
                  {isAuthenticated ? (
                    <>
                      <div className="px-3 py-2 mb-1">
                        <p className="text-sm font-bold text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                      <div className="border-t border-gray-100 my-1" />
                      <NavLink
                        to="/account"
                        className="block px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors"
                      >
                        My Account
                      </NavLink>
                      <NavLink
                        to="/orders"
                        className="block px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors"
                      >
                        My Orders
                      </NavLink>
                      <NavLink
                        to="/address-book"
                        className="block px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors"
                      >
                        Address Book
                      </NavLink>
                      <div className="border-t border-gray-100 my-1" />
                      <button
                        onClick={logout}
                        className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2 rounded-lg transition-colors"
                      >
                        <LogOut size={15} />
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <NavLink
                        to="/login"
                        className="block w-full text-center px-4 py-2.5 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold rounded-xl hover:from-orange-600 hover:to-rose-600 transition-all duration-300 shadow-sm"
                      >
                        Sign In
                      </NavLink>
                      <NavLink
                        to="/register"
                        className="block w-full text-center px-4 py-2.5 mt-2 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
                      >
                        Create Account
                      </NavLink>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ---- Mobile Menu Button ---- */}
          <button
            className="lg:hidden p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <div className="relative w-5 h-5 flex flex-col items-center justify-center gap-1">
              <span
                className={`block w-5 h-0.5 bg-current rounded-full origin-center transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${
                  mobileMenuOpen ? "w-0 opacity-0" : "w-5"
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-current rounded-full origin-center transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* ---- Desktop Bottom Separator Bar ---- */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-0.5" />

        {/* ---- Mobile Nav with smooth slide-down ---- */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            mobileMenuOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-3 space-y-1.5 border-t border-gray-100">
            {/* Mobile Search */}
            <div className="px-1 pb-3">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search for Products..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition-all duration-300"
                />
              </div>
            </div>

            {/* Mobile Navigation Links */}
            {navigation.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  location.pathname === link.to
                    ? "text-orange-600 bg-orange-50"
                    : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                } animate-slide-in-left`}
                style={{ animationDelay: `${index * 80}ms`, animationFillMode: "backwards" }}
              >
                {link.label}
              </NavLink>
            ))}

            {/* Mobile Actions */}
            <div className="pt-3 mt-3 border-t border-gray-100 grid grid-cols-2 gap-2 px-1">
              {isAuthenticated ? (
                <>
                  <NavLink
                    to="/account"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-orange-50 text-orange-600 font-semibold hover:bg-orange-100 transition-colors text-sm animate-slide-up-bounce"
                    style={{ animationDelay: "280ms", animationFillMode: "backwards" }}
                  >
                    <User size={16} />
                    Account
                  </NavLink>
                  <button
                    onClick={logout}
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-colors text-sm animate-slide-up-bounce"
                    style={{ animationDelay: "360ms", animationFillMode: "backwards" }}
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold hover:from-orange-600 hover:to-rose-600 transition-all text-sm animate-slide-up-bounce"
                    style={{ animationDelay: "280ms", animationFillMode: "backwards" }}
                  >
                    Sign In
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-colors text-sm animate-slide-up-bounce"
                    style={{ animationDelay: "360ms", animationFillMode: "backwards" }}
                  >
                    Create Account
                  </NavLink>
                </>
              )}
            </div>

            {/* Mobile Quick Action Row */}
            <div className="pt-3 mt-3 border-t border-gray-100 px-2 flex justify-around">
              <NavLink
                to="/wishlist"
                className="flex flex-col items-center gap-1 py-2 px-3 text-gray-600 hover:text-rose-500 rounded-xl hover:bg-rose-50 transition-all animate-scale-in"
                style={{ animationDelay: "440ms", animationFillMode: "backwards" }}
              >
                <Heart size={20} strokeWidth={1.5} />
                <span className="text-[11px] font-semibold">Wishlist</span>
              </NavLink>
              <NavLink
                to="/cart"
                className="flex flex-col items-center gap-1 py-2 px-3 text-gray-600 hover:text-orange-500 rounded-xl hover:bg-orange-50 transition-all animate-scale-in"
                style={{ animationDelay: "520ms", animationFillMode: "backwards" }}
              >
                <ShoppingCart size={20} strokeWidth={1.5} />
                <span className="text-[11px] font-semibold">Cart</span>
              </NavLink>
              <NavLink
                to="/orders"
                className="flex flex-col items-center gap-1 py-2 px-3 text-gray-600 hover:text-orange-500 rounded-xl hover:bg-orange-50 transition-all animate-scale-in"
                style={{ animationDelay: "600ms", animationFillMode: "backwards" }}
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                <span className="text-[11px] font-semibold">Orders</span>
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
