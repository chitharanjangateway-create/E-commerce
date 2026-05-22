import React from "react";
import { Link, Navigate } from "react-router-dom";
import { MapPin, Plus, Trash2, Edit } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AddressBook() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const addresses = [];

  return (
    <section className="account-section">
      <div className="account-container">
        <div className="account-header">
          <h1>Address book</h1>
          <p>Manage your shipping and billing addresses.</p>
        </div>

        <div className="address-book-layout">
          <aside className="account-sidebar">
            <div className="account-profile">
              <div className="account-avatar">
                <MapPin size={28} />
              </div>
              <div className="account-info">
                <h3>Saved addresses</h3>
                <p>Manage your delivery locations</p>
              </div>
            </div>

            <nav className="account-nav">
              <Link to="/account" className="account-nav-item">
                <span>My details</span>
              </Link>
              <Link to="/orders" className="account-nav-item">
                <span>My orders</span>
              </Link>
              <Link to="/wishlist" className="account-nav-item">
                <span>Saved</span>
              </Link>
              <Link to="/address-book" className="account-nav-item active">
                <span>Address book</span>
              </Link>
              <Link to="/login" className="account-nav-item">
                <span>Login</span>
              </Link>
            </nav>
          </aside>

          <div className="account-content">
            {addresses.length === 0 ? (
              <div className="account-empty">
                <MapPin size={48} strokeWidth={1.5} />
                <h3>No saved addresses</h3>
                <p>Add a shipping address to speed up checkout.</p>
                <button className="button primary">
                  <Plus size={18} />
                  Add address
                </button>
              </div>
            ) : (
              <div className="address-grid">
                {addresses.map((address, idx) => (
                  <div key={idx} className="address-card">
                    <div className="address-card-header">
                      <strong>{address.label}</strong>
                      <div className="address-card-actions">
                        <button className="icon-button" aria-label="Edit address">
                          <Edit size={16} />
                        </button>
                        <button className="icon-button danger" aria-label="Delete address">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <p>{address.street}</p>
                    <p>{address.city}, {address.state} {address.zip}</p>
                    <p>{address.country}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
