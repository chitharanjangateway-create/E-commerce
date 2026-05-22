import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, error, user, loading } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  useEffect(() => {
    if (user) {
      navigate("/shop");
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(formData.email, formData.password);
    if (success) {
      navigate("/shop");
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "20px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    },
    wrapper: {
      maxWidth: "1200px",
      width: "100%",
      margin: "0 auto",
      background: "white",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
      display: "flex",
      minHeight: "80vh"
    },
    imageSection: {
      flex: "1",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px",
      position: "relative",
      overflow: "hidden"
    },
    imageWrapper: {
      position: "relative",
      width: "100%",
      maxWidth: "400px",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
      transition: "transform 0.3s ease"
    },
    image: {
      width: "100%",
      height: "auto",
      display: "block"
    },
    imageOverlay: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
      padding: "30px 20px 20px",
      textAlign: "center"
    },
    imageLabel: {
      color: "#ffd700",
      fontSize: "0.9rem",
      letterSpacing: "2px",
      marginBottom: "5px"
    },
    imageBrand: {
      color: "white",
      fontSize: "1.3rem",
      fontWeight: "600"
    },
    formSection: {
      flex: "1",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px",
      background: "white",
      overflowY: "auto"
    },
    formWrapper: {
      width: "100%",
      maxWidth: "450px"
    },
    formHeader: {
      textAlign: "center",
      marginBottom: "40px"
    },
    formHeaderH2: {
      fontSize: "2rem",
      color: "#333",
      marginBottom: "10px",
      fontWeight: "600"
    },
    formSubtitle: {
      color: "#666",
      fontSize: "0.9rem"
    },
    socialButtons: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      marginBottom: "30px"
    },
    socialBtn: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      padding: "12px",
      border: "1px solid #e0e0e0",
      background: "white",
      borderRadius: "8px",
      fontSize: "0.9rem",
      cursor: "pointer",
      transition: "all 0.3s ease",
      fontWeight: "500"
    },
    divider: {
      textAlign: "center",
      position: "relative",
      margin: "30px 0"
    },
    dividerSpan: {
      background: "white",
      padding: "0 15px",
      color: "#999",
      fontSize: "0.85rem",
      position: "relative",
      zIndex: 1
    },
    formGroup: {
      marginBottom: "25px"
    },
    label: {
      display: "block",
      marginBottom: "8px",
      color: "#333",
      fontWeight: "500",
      fontSize: "0.9rem"
    },
    input: {
      width: "100%",
      padding: "12px 15px",
      border: "1px solid #e0e0e0",
      borderRadius: "8px",
      fontSize: "0.95rem",
      transition: "all 0.3s ease",
      fontFamily: "inherit",
      boxSizing: "border-box"
    },
    passwordWrapper: {
      position: "relative"
    },
    passwordToggle: {
      position: "absolute",
      right: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "#999",
      padding: 0,
      display: "flex",
      alignItems: "center"
    },
    loginButton: {
      width: "100%",
      padding: "14px",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontSize: "1rem",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      marginTop: "10px"
    },
    errorMessage: {
      background: "#fee",
      color: "#c33",
      padding: "12px",
      borderRadius: "8px",
      marginBottom: "20px",
      fontSize: "0.85rem",
      textAlign: "center",
      borderLeft: "3px solid #c33"
    },
    successMessage: {
      background: "#ecfdf3",
      color: "#166534",
      padding: "12px",
      borderRadius: "8px",
      marginBottom: "20px",
      fontSize: "0.85rem",
      textAlign: "center",
      borderLeft: "3px solid #22c55e"
    },
    loginFooter: {
      textAlign: "center",
      marginTop: "30px",
      paddingTop: "20px",
      borderTop: "1px solid #f0f0f0"
    },
    loginFooterP: {
      color: "#666",
      fontSize: "0.9rem"
    },
    loginFooterLink: {
      color: "#667eea",
      textDecoration: "none",
      fontWeight: "600"
    }
  };

  const handleMouseEnter = (e, style) => {
    if (style === 'socialBtn') {
      e.currentTarget.style.transform = "translateY(-2px)";
      e.currentTarget.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
    } else if (style === 'imageWrapper') {
      e.currentTarget.style.transform = "scale(1.05)";
    } else if (style === 'loginButton') {
      e.currentTarget.style.transform = "translateY(-2px)";
      e.currentTarget.style.boxShadow = "0 5px 20px rgba(102, 126, 234, 0.4)";
    }
  };

  const handleMouseLeave = (e, style) => {
    if (style === 'socialBtn') {
      e.currentTarget.style.transform = "";
      e.currentTarget.style.boxShadow = "";
    } else if (style === 'imageWrapper') {
      e.currentTarget.style.transform = "";
    } else if (style === 'loginButton') {
      e.currentTarget.style.transform = "";
      e.currentTarget.style.boxShadow = "";
    }
  };

  const handleInputFocus = (e) => {
    e.currentTarget.style.borderColor = "#667eea";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
  };

  const handleInputBlur = (e) => {
    e.currentTarget.style.borderColor = "#e0e0e0";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Image Section */}
        <div style={styles.imageSection}>
          <div 
            style={styles.imageWrapper}
            onMouseEnter={(e) => handleMouseEnter(e, 'imageWrapper')}
            onMouseLeave={(e) => handleMouseLeave(e, 'imageWrapper')}
          >
            <img 
              src="https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=500&h=600&fit=crop" 
              alt="Premium sneakers"
              style={styles.image}
            />
            <div style={styles.imageOverlay}>
              <div style={styles.imageLabel}>SILLYELVA</div>
              <div style={styles.imageBrand}>SelenaPalermo</div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div style={styles.formSection}>
          <div style={styles.formWrapper}>
            <div style={styles.formHeader}>
              <h2 style={styles.formHeaderH2}>LOGIN</h2>
              <p style={styles.formSubtitle}>Welcome back! Please login to your account</p>
            </div>

            <form onSubmit={handleSubmit}>
              {error && (
                <div style={styles.errorMessage}>
                  {error}
                </div>
              )}

              {location.state?.message && (
                <div style={styles.successMessage}>
                  {location.state.message}
                </div>
              )}




              <div style={styles.divider}>
                <hr style={{position: "absolute", top: "50%", left: 0, right: 0, border: "none", borderTop: "1px solid #e0e0e0", margin: 0}} />
                <span style={styles.dividerSpan}>or</span>
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="login-email" style={styles.label}>Email</label>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                />
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="login-password" style={styles.label}>Password</label>
                <div style={styles.passwordWrapper}>
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    value={formData.password}
                    onChange={handleChange}
                    style={styles.input}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                  <button
                    type="button"
                    style={styles.passwordToggle}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

                <button 
                  type="submit" 
                  style={styles.loginButton} 
                  disabled={loading}
                  onMouseEnter={(e) => handleMouseEnter(e, 'loginButton')}
                  onMouseLeave={(e) => handleMouseLeave(e, 'loginButton')}
                >
                  {loading ? "Signing in..." : "SIGN IN"}
                </button>
            </form>

            <div style={styles.loginFooter}>
              <p style={styles.loginFooterP}>
                Don't have an account? <Link to="/register" style={styles.loginFooterLink}>Create account</Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 992px) {
          .wrapper-flex {
            flex-direction: column !important;
          }
        }
        
        @media (max-width: 768px) {
          .wrapper-flex {
            flex-direction: column !important;
          }
          .form-header-h2 {
            font-size: 1.75rem !important;
          }
        }
        
        @media (max-width: 480px) {
          .container-padding {
            padding: 10px !important;
          }
          .form-header-h2 {
            font-size: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
