import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import "./Success.css";

const Success = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="success-container">
      <header className="success-header">
        <h1 className="animate-pulse">Payment Successful</h1>
      </header>
      <div className="success-content animate-slideIn">
        <FaCheckCircle size={50} color="#28a745" />
        <h2>Payment Successful!</h2>
        <p>Your ticket has been purchased successfully!</p>
      </div>
    </div>
  );
};

export default Success;