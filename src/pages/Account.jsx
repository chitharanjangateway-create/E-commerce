import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Package, User as UserIcon, ShoppingBag, LogOut, Settings, Heart, MapPin, Edit } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrdersContext";

export default function Account() {
  const { user, isAuthenticated, logout } = useAuth();
  const { orders } = useOrders();
  const [activeTab, setActiveTab] = useState("details");

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="account-section">
      <div className="account-container">
        <div className="account-header">
          <h1>My account</h1>
          <p>Manage your profile, orders, and preferences.</p>
        </div>

        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="account-profile">
              <div className="account-avatar">
                <UserIcon size={28} />
              </div>
              <div className="account-info">
                <h3>{user?.name}</h3>
                <p>{user?.email}</p>
                <span className="account-joined">Joined {user?.createdAt}</span>
              </div>
            </div>

            <nav className="account-nav">
              <button
                className={`account-nav-item ${activeTab === "details" ? "active" : ""}`}
                onClick={() => setActiveTab("details")}
              >
                <UserIcon size={18} />
                <span>My details</span>
              </button>
              <Link to="/orders" className="account-nav-item">
                <Package size={18} />
                <span>My orders</span>
                {orders.length > 0 && <strong>{orders.length}</strong>}
              </Link>
              <Link to="/wishlist" className="account-nav-item">
                <Heart size={18} />
                <span>Saved</span>
              </Link>
              <Link to="/address-book" className="account-nav-item">
                <MapPin size={18} />
                <span>Address book</span>
              </Link>
              <button
                className="account-nav-item logout-button"
                onClick={logout}
              >
                <LogOut size={18} />
                <span>Sign out</span>
              </button>
            </nav>
          </aside>

          <div className="account-content">
            {activeTab === "details" && (
              <div className="account-details">
                <h2>My details</h2>
                <div className="detail-section">
                  <div className="detail-row">
                    <label>Full name</label>
                    <p>{user?.name}</p>
                  </div>
                  <div className="detail-row">
                    <label>Email</label>
                    <p>{user?.email}</p>
                  </div>
                  <div className="detail-row">
                    <label>Member since</label>
                    <p>{user?.createdAt}</p>
                  </div>
                </div>
                <button className="button primary">
                  <Edit size={18} />
                  Edit profile
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
