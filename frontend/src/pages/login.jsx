import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Login.css";

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    dateOfBirth: "",
    age: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Real-time email validation for signup
    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value) && value.length > 0) {
        setError("Please enter a valid email address (e.g., user@example.com)");
      } else {
        setError("");
      }
    }

    // Real-time mobile validation for signup
    if (name === "mobile" && isSignup) {
      const mobileRegex = /^\d{10}$/;
      if (!mobileRegex.test(value) && value.length > 0) {
        setError("Please enter a valid 10-digit mobile number");
      } else if (error.includes("mobile")) {
        setError("");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Client-side validation before submission
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Invalid email format");
      setLoading(false);
      return;
    }

    if (isSignup) {
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords don't match");
        setLoading(false);
        return;
      }
      const mobileRegex = /^\d{10}$/;
      if (!mobileRegex.test(formData.mobile)) {
        setError("Mobile number must be 10 digits");
        setLoading(false);
        return;
      }
      if (!formData.name || !formData.dateOfBirth || !formData.age) {
        setError("All fields are required for signup");
        setLoading(false);
        return;
      }
    }

    try {
      const url = isSignup
        ? "http://localhost:5000/api/auth/signup"
        : "http://localhost:5000/api/auth/login";

      const payload = isSignup
        ? {
            name: formData.name,
            dateOfBirth: formData.dateOfBirth,
            age: parseInt(formData.age),
            mobile: formData.mobile,
            email: formData.email,
            password: formData.password,
          }
        : {
            email: formData.email,
            password: formData.password,
          };

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        if (isSignup) {
          setIsSignup(false);
          setFormData({
            name: "",
            dateOfBirth: "",
            age: "",
            mobile: "",
            email: "",
            password: "",
            confirmPassword: "",
          });
          setError("Signup successful! Please log in.");
        } else {
          login(data.user); // Update auth context with user data
          navigate("/"); // Redirect to Home page
        }
      } else {
        setError(data.message || "Authentication failed");
      }
    } catch (err) {
      setError("Network error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Link to="/" className="home-button1">
        Home
      </Link>

      <div className="login-container">
        <div className="login-card">
          <h2 className="login-title">{isSignup ? "Sign Up" : "Login"}</h2>

          {error && (
            <p className="error-message" style={{ color: "red" }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="login-input"
                  required
                  disabled={loading}
                />
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="login-input"
                  required
                  disabled={loading}
                />
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleChange}
                  className="login-input"
                  required
                  min="1"
                  disabled={loading}
                />
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number (10 digits)"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="login-input"
                  required
                  disabled={loading}
                />
              </>
            )}

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              className="login-input"
              required
              disabled={loading}
            />
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              className="login-input"
              required
              disabled={loading}
            />
            {isSignup && (
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="login-input"
                required
                disabled={loading}
              />
            )}

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? "Loading..." : isSignup ? "Sign Up" : "Login"}
            </button>
          </form>

          <p className="signup-text">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <span
              className="signup-link"
              onClick={() => {
                setIsSignup(!isSignup);
                setError("");
                setFormData({
                  name: "",
                  dateOfBirth: "",
                  age: "",
                  mobile: "",
                  email: "",
                  password: "",
                  confirmPassword: "",
                });
              }}
              style={{ cursor: "pointer" }}
            >
              {isSignup ? "Login" : "Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;