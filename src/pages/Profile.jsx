import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Package, LogOut, Edit3 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "40px 20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
  },
  wrapper: {
    maxWidth: "1200px",
    margin: "0 auto"
  },
  header: {
    background: "white",
    borderRadius: "16px",
    padding: "40px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    marginBottom: "30px",
    display: "flex",
    alignItems: "center",
    gap: "30px"
  },
  avatar: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: "2.5rem",
    fontWeight: "600"
  },
  headerInfo: {
    flex: 1
  },
  name: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "8px"
  },
  email: {
    fontSize: "1rem",
    color: "#64748b",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  actions: {
    display: "flex",
    gap: "12px"
  },
  button: {
    padding: "12px 24px",
    borderRadius: "8px",
    border: "none",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  primaryButton: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white"
  },
  secondaryButton: {
    background: "white",
    color: "#64748b",
    border: "1px solid #e2e8f0"
  },
  section: {
    background: "white",
    borderRadius: "16px",
    padding: "30px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    marginBottom: "30px"
  },
  sectionTitle: {
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  ordersList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  orderItem: {
    padding: "16px",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  orderId: {
    fontWeight: "600",
    color: "#1e293b"
  },
  orderDate: {
    color: "#64748b",
    fontSize: "0.9rem"
  },
  orderStatus: {
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "0.85rem",
    fontWeight: "500",
    background: "#ecfdf5",
    color: "#166534"
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#64748b"
  },
  loadingState: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#64748b"
  }
};

export default function Profile() {
  const { user, isAuthenticated, loading: authLoading, logout, getProfile } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfileData(data);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isAuthenticated, navigate, getProfile, authLoading]);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  if (authLoading || loading) {
    return (
      <div style={styles.container}>
        <div style={styles.wrapper}>
          <div style={styles.loadingState}>Loading profile...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <header style={styles.header}>
          <div style={styles.avatar}>
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div style={styles.headerInfo}>
            <h1 style={styles.name}>{user?.name}</h1>
            <p style={styles.email}>
              <Mail size={16} />
              {user?.email}
            </p>
          </div>
          <div style={styles.actions}>
            <button style={{...styles.button, ...styles.primaryButton}}>
              <Edit3 size={16} />
              Edit Profile
            </button>
            <button style={{...styles.button, ...styles.secondaryButton}} onClick={handleLogout}>
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </header>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <Package size={20} />
            Recent Orders
          </h2>
          <div style={styles.ordersList}>
            {profileData && profileData.orders ? (
              <div style={styles.emptyState}>No orders yet</div>
            ) : (
              <div style={styles.emptyState}>
                <p>You haven't placed any orders yet.</p>
                <p>Start shopping to see your orders here!</p>
              </div>
            )}
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <User size={20} />
            Account Settings
          </h2>
          <div style={styles.emptyState}>
            <p>Account management features coming soon.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
