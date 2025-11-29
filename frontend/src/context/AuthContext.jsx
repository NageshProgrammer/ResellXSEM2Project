// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Add loading state for initial check

  // Load user from localStorage on initial render
  useEffect(() => {
    const loadUser = async () => {
      const storedUser = localStorage.getItem("user");
      try {
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error("Error parsing stored user data:", error);
        localStorage.removeItem("user"); // Clear corrupted data
        setUser(null);
      } finally {
        setLoading(false); // Done loading, whether successful or not
      }
    };

    loadUser();
  }, []);

  // Login function: Set user and save to localStorage
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    setLoading(false); // Ensure loading is false after login
  };

  // Logout function: Clear user and remove from localStorage
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setLoading(false); // Ensure loading is false after logout
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};