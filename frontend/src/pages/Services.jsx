import { Link } from "react-router-dom";
import "./Services.css";

const Services = () => {
  // Debug: Log when the component renders
  console.log("Services component rendered");

  return (
    <div className="services-container">
      <section className="hero">
        <h1>Sell Your Tickets Hassle-Free!</h1>
        <p>Easily resell your unused tickets for movies, matches, concerts, flights, and trains in just a few clicks.</p>
        <button className="cta-button">
          <Link to="/sell" onClick={() => console.log("Navigating to /sell")}>
            Start Selling Now
          </Link>
        </button>
      </section>

      <section className="services-list">
        <h2 className="header1">Our Services</h2>
        <div className="service-items">
          <Link
            to="/home#alltickets"
            className="service-item"
            onClick={() => console.log("Navigating to /home#alltickets for Movie Tickets")}
          >
            🎬 Movie Tickets
          </Link>
          <Link
            to="/home#alltickets"
            className="service-item"
            onClick={() => console.log("Navigating to /home#alltickets for Match Tickets")}
          >
            🏏 Match Tickets
          </Link>
          <Link
            to="/home#alltickets"
            className="service-item"
            onClick={() => console.log("Navigating to /home#alltickets for Flight Tickets")}
          >
            ✈️ Flight Tickets
          </Link>
          <Link
            to="/home#alltickets"
            className="service-item"
            onClick={() => console.log("Navigating to /home#alltickets for Concert Tickets")}
          >
            🎤 Concert Tickets
          </Link>
          <Link
            to="/home#alltickets"
            className="service-item"
            onClick={() => console.log("Navigating to /home#alltickets for Train Tickets")}
          >
            🚆 Train Tickets
          </Link>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <ol>
          <li>List your ticket details.</li>
          <li>Set your price and upload it.</li>
          <li>Get a buyer and confirm the transaction.</li>
          <li>Receive payment securely.</li>
        </ol>
      </section>

      <section className="why-choose">
        <h2>Why Choose ReSellX?</h2>
        <ul>
          <li>🚀 Instant Ticket Selling</li>
          <li>💳 Secure Payments</li>
          <li>🛡️ Buyer & Seller Protection</li>
          <li>📢 Wide Audience Reach</li>
        </ul>
      </section>
    </div>
  );
};

export default Services;