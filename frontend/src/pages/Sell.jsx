import React, { useState } from "react";
import "./Sell.css";

const TicketForm = () => {
  const [formData, setFormData] = useState({
    category: "Select Category",
    event: "",
    description: "",
    price: "",
    ticketImage: null,
    qrCode: null,
    name: "",
    contact: "",
    address: "",
    email: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showCheckboxMessage, setShowCheckboxMessage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle text/select input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  // Handle file input changes
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files[0] }));
    setError("");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!termsAccepted) {
      setError("Please accept the Terms and Conditions before submitting.");
      setLoading(false);
      return;
    }

    if (formData.category === "Select Category") {
      setError("Please select a valid category.");
      setLoading(false);
      return;
    }

    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value);
    });
    formDataToSend.append("termsAccepted", termsAccepted);

    try {
      const response = await fetch("http://localhost:5000/api/tickets/sell", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Ticket submitted successfully!");
        setFormData({
          category: "Select Category",
          event: "",
          description: "",
          price: "",
          ticketImage: null,
          qrCode: null,
          name: "",
          contact: "",
          address: "",
          email: "",
        });
        setTermsAccepted(false);
        document.getElementById("ticket-qrCode").value = "";
        document.getElementById("ticket-ticketImage").value = "";
      } else {
        setError(data.message || "Failed to submit ticket.");
      }
    } catch (err) {
      setError(`Network error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Modal controls
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const acceptTerms = () => {
    setTermsAccepted(true);
    setShowCheckboxMessage(false);
    closeModal();
  };

  // Checkbox click handler
  const handleCheckboxClick = (e) => {
    if (!termsAccepted) {
      e.preventDefault();
      setShowCheckboxMessage(true);
    }
  };

  return (
    <div className="ticket-form-container">
      <div
        className={`ticket-form-wrapper ${
          isModalOpen ? "ticket-form-wrapper-left" : ""
        }`}
      >
        <h2 className="ticket-form-title">Sell Your Ticket</h2>

        {error && <p className="ticket-error-message">{error}</p>}
        {success && <p className="ticket-success-message">{success}</p>}

        <form onSubmit={handleSubmit} className="ticket-form-content">
          <div className="ticket-form-field">
            <label>Ticket Category</label>
            <select
              className="ticket-form-private"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              disabled={loading}
            >
              <option value="Select Category">Select Category</option>
              <option value="concert">Concert</option>
              <option value="sports">Sports</option>
              <option value="theatre">Theatre</option>
              <option value="train">Train</option>
              <option value="movies">Movies</option>
            </select>
          </div>

          <div className="ticket-form-field">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="ticket-form-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="ticket-form-field">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="ticket-form-field">
            <label>Contact</label>
            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="ticket-form-field">
            <label>Event</label>
            <input
              type="text"
              name="event"
              value={formData.event}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="ticket-form-field">
            <label>Price ($)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              disabled={loading}
            />
          </div>

          <div className="ticket-form-field">
            <label>Description</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="ticket-form-field">
            <label>QR Code Upload for Receiving Payment</label>
            <input
              type="file"
              name="qrCode"
              id="ticket-qrCode"
              onChange={handleFileChange}
              accept="image/*"
              required
              disabled={loading}
            />
          </div>

          <div className="ticket-form-field">
            <label>Ticket Image</label>
            <input
              type="file"
              name="ticketImage"
              id="ticket-ticketImage"
              onChange={handleFileChange}
              accept="image/*"
              required
              disabled={loading}
            />
          </div>

          <div className="ticket-terms-field ticket-full-width">
            <label className="ticket-terms-label">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                onClick={handleCheckboxClick}
                disabled={!termsAccepted && !loading}
              />
              <p className="ticket-para1">Please Click on </p>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  openModal();
                }}
                className="ticket-terms-link-text"
              >
                Terms and Conditions
              </a>
              <p className="ticket-para2"> and accept it.</p>
            </label>
            {showCheckboxMessage && !termsAccepted && (
              <p className="ticket-checkbox-message">
                Please accept the Terms and Conditions first.
              </p>
            )}
          </div>

          <div className="ticket-form-field ticket-full-width">
            <button
              type="submit"
              className="ticket-submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>

      {isModalOpen && (
        <div className="ticket-modal-overlay">
          <div className="ticket-modal-box">
            <h3>Terms and Conditions</h3>
            <p>
              1. All ticket sales are final and non-refundable unless specified
              otherwise.
              <br />
              2. Users must provide valid and accurate information for ticket
              verification.
              <br />
              3. Unauthorized resale or distribution of tickets is prohibited.
              <br />
              4. By uploading images (QR code, ticket), you confirm ownership
              and permission to use.
              <br />
              5. We reserve the right to cancel tickets if fraud is detected.
              <br />
              6. Users are responsible for ensuring their payment QR code is
              valid and functional.
            </p>
            <button onClick={acceptTerms} className="ticket-modal-btn">
              Accept and Continue
            </button>
            <button
              onClick={closeModal}
              className="ticket-modal-btn ticket-modal-btn-secondary"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketForm;