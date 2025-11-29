import React from "react";
import { FaTimesCircle } from "react-icons/fa";
import "./Failure.css";

const Failure = () => (
  <div className="failure-container">
    <header className="failure-header">
      <h1 className="animate-pulse">Payment Failed</h1>
    </header>
    <div className="failure-content animate-slideIn">
      <FaTimesCircle size={50} color="#e53e3e" />
      <h2>Payment Failed</h2>
      <p>Please try again or contact support.</p>
    </div>
  </div>
);

export default Failure;