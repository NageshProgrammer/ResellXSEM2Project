import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Header.css";

const Header = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLoginClick = () => {
    navigate("/login");
  };

  const handleSellClick = () => {
    navigate("/sell");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsDropdownOpen(false);
  };

  return (
    <header
      className={`header ${isHovered ? "hovered" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="logo">
        <img src="/assets/edit2.png" alt="Logo" />
      </div>
      <nav>
        <ul>
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/about">ABOUT US</Link></li>
          <li><Link to="/services">SERVICES</Link></li>
          <li><Link to="/contact">CONTACT US</Link></li>
          
          {user && (
            <li>
              <button className="sell-btn" onClick={handleSellClick}>
                SELL
              </button>
            </li>
          )}
          {user ? (
            <li className="user-menu">
              <span
                className="user-icon"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{ cursor: "pointer" }}
              >
                👤
              </span>
              {isDropdownOpen && (
                <div className="dropdown">
                  <Link
                    to="/userdashboard"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button onClick={handleLogout}>Log Out</button>
                </div>
              )}
            </li>
          ) : (
            <li>
              <button className="login-btn" onClick={handleLoginClick}>
                LOGIN
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;