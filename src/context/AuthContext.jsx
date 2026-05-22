import { useState, useEffect, createContext, useContext } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem("auth_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user", e);
        localStorage.removeItem("auth_user");
      }
    }
    setLoading(false);
  }, []);

  const register = async (name, email, password) => {
    setError("");
    try {
      // Get existing users from localStorage
      const users = JSON.parse(localStorage.getItem("auth_users") || "[]");

      // Check if email already exists
      if (users.some((u) => u.email === email)) {
        setError("This email is already registered. Please sign in instead.");
        return false;
      }

      // Create new user object
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password,
        address: {
          fullName: "",
          phone: "",
          address: "",
          city: "",
          state: "",
          zip: "",
          country: "United States"
        },
        createdAt: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric"
        }),
        createdAtTimestamp: Date.now()
      };

      // Save to localStorage
      users.push(newUser);
      localStorage.setItem("auth_users", JSON.stringify(users));

      // Set current user
      const userData = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        address: newUser.address,
        createdAt: newUser.createdAt
      };
      localStorage.setItem("auth_user", JSON.stringify(userData));
      setUser(userData);

      return true;
    } catch (error) {
      setError("Failed to create account. Please try again.");
      console.error(error);
      return false;
    }
  };

  const login = async (email, password) => {
    setError("");
    try {
      const users = JSON.parse(localStorage.getItem("auth_users") || "[]");
      const foundUser = users.find((u) => u.email === email && u.password === password);

      if (foundUser) {
        const userData = {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
          address: foundUser.address || {},
          createdAt: foundUser.createdAt
        };
        localStorage.setItem("auth_user", JSON.stringify(userData));
        setUser(userData);
        return true;
      } else if (users.some((u) => u.email === email)) {
        setError("Incorrect password. Please try again.");
        return false;
      } else {
        setError("No account found with this email.");
        return false;
      }
    } catch (error) {
      setError("Login failed. Please try again.");
      console.error(error);
      return false;
    }
  };

  const logout = async () => {
    localStorage.removeItem("auth_user");
    setUser(null);
  };

  const getProfile = async () => {
    if (!user) return null;
    return {
      username: user.name,
      email: user.email,
      address: user.address,
      created_at: user.createdAt
    };
  };

  const updateAddress = async (addressData) => {
    if (!user) return false;
    const users = JSON.parse(localStorage.getItem("auth_users") || "[]");
    const userIndex = users.findIndex((u) => u.id === user.id);
    if (userIndex === -1) return false;

    users[userIndex].address = addressData;
    localStorage.setItem("auth_users", JSON.stringify(users));

    const updatedUser = { ...user, address: addressData };
    localStorage.setItem("auth_user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    return true;
  };

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    error,
    register,
    login,
    logout,
    getProfile,
    updateAddress,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
