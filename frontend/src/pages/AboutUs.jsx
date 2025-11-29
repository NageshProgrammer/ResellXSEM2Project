import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-us-container">
      <section className="hero-section animate-hero">
        <h1 className="hero-title">About ResellX</h1>
        <p className="hero-subtitle">
          Empowering Wealth Through Smart Reselling
        </p>
      </section>

      <section className="mission-section">
        <div className="mission-content animate-slide-left">
          <h2 className="section-title">Our Mission</h2>
          <p className="section-text">
            At ResellX, we believe everyone deserves the opportunity to turn
            their unused items into value. Our mission is to create a seamless,
            secure, and sustainable platform where you can buy, sell, and trade
            with confidence—connecting people and products globally.
          </p>
        </div>
        <div className="mission-image animate-slide-right">
          <img
            src="/public/assets/mission-image.jpg"
            alt="Our Mission"
          />
        </div>
      </section>

      <section className="values-section">
        <h2 className="section-title animate-fade">Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card animate-card">
            <h3>Trust</h3>
            <p>Building a safe and reliable community for all transactions.</p>
          </div>
          <div className="value-card animate-card">
            <h3>Sustainability</h3>
            <p>Promoting reuse to reduce waste and support the planet.</p>
          </div>
          <div className="value-card animate-card">
            <h3>Innovation</h3>
            <p>Leveraging technology for a better reselling experience.</p>
          </div>
        </div>
      </section>

      <section className="team-section">
        <h2 className="section-title animate-fade">Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-member animate-team">
            <img
              src="/public/assets/team1.jpg"
              alt="Team Member 1"
            />
            <h3>Nagesh Yalparatte</h3>
            <p>Founder & CEO</p>
          </div>
          <div className="team-member animate-team">
            <img
              src="/public/assets/team2.jpg"
              alt="Team Member 2"
            />
            <h3>Pratiksha Kulkarni</h3>
            <p>Chief Technology Officer</p>
          </div>
        </div>
      </section>

      <section className="cta-section animate-cta">
        <h2 className="cta-title">Join the ResellX Revolution</h2>
        <p className="cta-text">
          Ready to start reselling or find amazing deals? Join our community
          today!
        </p>
        <Link to="/sell" className="cta-button">
          Get Started
        </Link>
      </section>
    </div>
  );
};

export default AboutUs;