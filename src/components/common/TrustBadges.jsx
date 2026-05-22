import { Award, Lock, RefreshCw, Truck } from "lucide-react";
import React from "react";

export default function TrustBadges() {
  const badges = [
    {
      id: 1,
      icon: Truck,
      title: "Free Shipping",
      description: "On orders over $120"
    },
    {
      id: 2,
      icon: RefreshCw,
      title: "Easy Returns",
      description: "30-day return guarantee"
    },
    {
      id: 3,
      icon: Lock,
      title: "Secure Checkout",
      description: "100% encrypted transactions"
    },
    {
      id: 4,
      icon: Award,
      title: "Quality Guaranteed",
      description: "Curated premium products"
    }
  ];

  return (
    <section className="trust-badges">
      <div className="container">
        <div className="badges-grid">
          {badges.map(({ id, icon: Icon, title, description }) => (
            <div key={id} className="badge-item">
              <div className="badge-icon">
                <Icon size={28} />
              </div>
              <div className="badge-content">
                <div className="badge-title">{title}</div>
                <div className="badge-description">{description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
