import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register, error, user, loading } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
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

    if (formData.password !== formData.confirmPassword) {
      return;
    }

    await register(formData.name, formData.email, formData.password);
    // Redirect handled by useEffect when user state updates
  };

  const isPasswordValid = formData.password.length >= 6;
  const passwordsMatch = formData.confirmPassword && formData.password === formData.confirmPassword;
  const isFormValid = formData.name && formData.email && isPasswordValid && passwordsMatch;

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
      fontWeight: "600",
      marginBottom: "5px"
    },
    imagePrice: {
      color: "#ffd700",
      fontSize: "1.1rem",
      fontWeight: "600",
      marginBottom: "8px"
    },
    imageDetails: {
      display: "flex",
      justifyContent: "center",
      gap: "15px",
      fontSize: "0.75rem",
      color: "rgba(255,255,255,0.8)"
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
    registerButton: {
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
    registerButtonDisabled: {
      opacity: 0.6,
      cursor: "not-allowed"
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
    formHint: {
      display: "block",
      fontSize: "0.75rem",
      marginTop: "5px",
      color: "#c33"
    },
    formHintSuccess: {
      color: "#4caf50"
    },
    registerFooter: {
      textAlign: "center",
      marginTop: "30px",
      paddingTop: "20px",
      borderTop: "1px solid #f0f0f0"
    },
    registerFooterP: {
      color: "#666",
      fontSize: "0.9rem"
    },
    registerFooterLink: {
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
    } else if (style === 'registerButton') {
      if (!isFormValid) return;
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
    } else if (style === 'registerButton') {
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
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop" 
              alt="Premium sneakers"
              style={styles.image}
            />
            <div style={styles.imageOverlay}>
              <div style={styles.imageLabel}>NEW ARRIVAL</div>
              <div style={styles.imageBrand}>Nike Air Max</div>
              <div style={styles.imagePrice}>$129.00</div>
              <div style={styles.imageDetails}>
                <span>SIZE: 8-12</span>
                <span>COLOR: WHITE/BLACK</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div style={styles.formSection}>
          <div style={styles.formWrapper}>
            <div style={styles.formHeader}>
              <h2 style={styles.formHeaderH2}>SIGN UP</h2>
              <p style={styles.formSubtitle}>Create your account today</p>
            </div>

            <div style={styles.socialButtons}>
              <button 
                type="button" 
                style={{...styles.socialBtn, color: "#1877F2", borderColor: "#1877F2"}}
                onMouseEnter={(e) => handleMouseEnter(e, 'socialBtn')}
                onMouseLeave={(e) => handleMouseLeave(e, 'socialBtn')}
                disabled
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook coming soon
              </button>
              <button 
                type="button" 
                style={{...styles.socialBtn, color: "#333", borderColor: "#333"}}
                onMouseEnter={(e) => handleMouseEnter(e, 'socialBtn')}
                onMouseLeave={(e) => handleMouseLeave(e, 'socialBtn')}
                disabled
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub coming soon
              </button>
            </div>

            <div style={styles.divider}>
              <hr style={{position: "absolute", top: "50%", left: 0, right: 0, border: "none", borderTop: "1px solid #e0e0e0", margin: 0}} />
              <span style={styles.dividerSpan}>or</span>
            </div>

            <form onSubmit={handleSubmit}>
              {error && (
                <div style={styles.errorMessage}>
                  {error}
                </div>
              )}

              {formData.password && formData.confirmPassword && !passwordsMatch && (
                <div style={styles.errorMessage}>
                  Passwords do not match
                </div>
              )}

              <div style={styles.formGroup}>
                <label htmlFor="register-name" style={styles.label}>Full Name</label>
                <input
                  id="register-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  style={styles.input}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                />
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="register-email" style={styles.label}>Email</label>
                <input
                  id="register-email"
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
                <label htmlFor="register-password" style={styles.label}>Password</label>
                <div style={styles.passwordWrapper}>
                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="At least 6 characters"
                    required
                    minLength={6}
                    autoComplete="new-password"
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
                {formData.password && !isPasswordValid && (
                  <span style={{...styles.formHint}}>
                    Password must be at least 6 characters
                  </span>
                )}
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="register-confirm" style={styles.label}>Confirm Password</label>
                <div style={styles.passwordWrapper}>
                  <input
                    id="register-confirm"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    required
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    style={styles.input}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                  <button
                    type="button"
                    style={styles.passwordToggle}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {formData.confirmPassword && passwordsMatch && (
                  <span style={{...styles.formHint, ...styles.formHintSuccess}}>
                    <Check size={14} style={{ display: "inline", marginRight: "4px" }} />
                    Passwords match
                  </span>
                )}
              </div>

               <button 
                 type="submit" 
                 style={{
                   ...styles.registerButton,
                   ...(!isFormValid && styles.registerButtonDisabled)
                 }}
                 disabled={!isFormValid || loading}
                 onMouseEnter={(e) => handleMouseEnter(e, 'registerButton')}
                 onMouseLeave={(e) => handleMouseLeave(e, 'registerButton')}
               >
                 {loading ? "Creating account..." : "CREATE ACCOUNT"}
               </button>
            </form>

            <div style={styles.registerFooter}>
              <p style={styles.registerFooterP}>
                Already have an account? <Link to="/login" style={styles.registerFooterLink}>Sign in</Link>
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
