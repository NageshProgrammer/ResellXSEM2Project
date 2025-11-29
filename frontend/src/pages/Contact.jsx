import React, { useState } from "react";
import { ClipLoader } from "react-spinners";
import "./ContactUs.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setStatus("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    // Client-side validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus("All fields are required.");
      setLoading(false);
      return;
    }

    if (formData.name.length < 2 || formData.name.length > 50) {
      setStatus("Name must be between 2 and 50 characters.");
      setLoading(false);
      return;
    }

    const emailRegex = /.+\@.+\..+/;
    if (!emailRegex.test(formData.email)) {
      setStatus("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    if (formData.subject.length < 5 || formData.subject.length > 100) {
      setStatus("Subject must be between 5 and 100 characters.");
      setLoading(false);
      return;
    }

    if (formData.message.length < 10 || formData.message.length > 1000) {
      setStatus("Message must be between 10 and 1000 characters.");
      setLoading(false);
      return;
    }

    const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";
    try {
      console.log(`Submitting to: ${backendUrl}/api/contact`);
      console.log("Form data:", formData);

      const response = await fetch(`${backendUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        console.error("Non-JSON response received:", text);
        throw new Error("Unexpected server response.");
      }

      const data = await response.json();

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus(""), 5000);
      } else {
        setStatus(data.message || "Failed to send message. Please try again.");
      }
    } catch (error) {
      setStatus(`Error: ${error.message}. Please ensure the server is running at ${backendUrl}.`);
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-us-container">
      <header className="contact-us-header">
        <h1>Contact Us</h1>
        <p>We're here to assist you with all your ticket reselling needs!</p>
      </header>

      <div className="contact-us-content">
        <section className="contact-us-form-section">
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="contact-us-form">
            <div className="contact-us-form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                disabled={loading}
              />
            </div>
            <div className="contact-us-form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                disabled={loading}
              />
            </div>
            <div className="contact-us-form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                disabled={loading}
              />
            </div>
            <div className="contact-us-form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="5"
                required
                disabled={loading}
              />
            </div>
            <div className="contact-us-form-group contact-us-submit-group">
              <button
                type="submit"
                className="contact-us-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <span>
                    <ClipLoader size={20} color="#fff" /> Sending...
                  </span>
                ) : (
                  "Send Message"
                )}
              </button>
            </div>
            {status && (
              <p
                className={`contact-us-status-message ${
                  status.includes("successfully")
                    ? "contact-us-status-success"
                    : "contact-us-status-error"
                }`}
              >
                {status}
              </p>
            )}
          </form>
        </section>

        <section className="contact-us-info-section">
          <h2>Get in Touch</h2>
          <div className="contact-us-details">
            <p><strong>Email:</strong> support@ticketresell.com</p>
            <p><strong>Phone:</strong> +91 87676 23639   &   +91 70583 23193</p>
            <p><strong>Address:</strong> Indira College of Engineering and Management Pune</p>
            <p><strong>Hours:</strong> Mon-Fri, 9 AM - 6 PM</p>
          </div>
          <div className="contact-us-social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactUs;