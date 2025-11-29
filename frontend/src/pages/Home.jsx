import "./Home.css";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { user: authUser } = useAuth();
  const navigate = useNavigate();
  const [ticketsData, setTicketsData] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    address: "",
    email: authUser?.email || "",
    paymentMode: "UPI",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  // Fetch user details to auto-fill form
  const fetchUserDetails = async () => {
    if (!authUser?.email) return;
    try {
      const response = await fetch(`/api/auth/profile/${authUser.email}`, {
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Failed to fetch user details");
      const user = await response.json();
      setFormData({
        name: user.name || "",
        contact: user.mobile || "",
        address: user.address || "",
        email: authUser.email,
        paymentMode: "UPI",
      });
    } catch (err) {
      console.error("Error fetching user details:", err);
      setFormError("Failed to load user details. Please fill manually.");
    }
  };

  useEffect(() => {
    if (selectedTicket && authUser?.email) {
      fetchUserDetails();
    }
  }, [selectedTicket, authUser]);

  const fetchTickets = async () => {
    try {
      console.log("Fetching verified tickets from /api/tickets/verified-tickets");
      const response = await fetch("/api/tickets/verified-tickets", {
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch tickets: ${response.statusText}`);
      }
      const data = await response.json();
      setTicketsData(
        data.map((ticket) => ({
          ...ticket,
          ticketImageUrl: ticket.ticketImage.replace(/^uploads[\\/]/, "/uploads/"),
          qrCodeUrl: ticket.qrCode.replace(/^uploads[\\/]/, "/uploads/"),
        }))
      );
      setError("");
    } catch (err) {
      console.error("Fetch error:", err);
      setError(`Error fetching verified tickets: ${err.message}. Ensure backend is running on port 5000.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleBuyNow = (ticket) => {
    setSelectedTicket(ticket);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "contact") {
      const contactRegex = /^\+?[1-9]\d{1,14}$/;
      setFormError(
        contactRegex.test(value)
          ? ""
          : "Please enter a valid contact number (e.g., +1234567890)"
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!authUser?.email) {
      alert("Please log in to purchase a ticket.");
      return;
    }

    const contactRegex = /^\+?[1-9]\d{1,14}$/;
    if (!contactRegex.test(formData.contact) || !formData.name || !formData.address) {
      setFormError("Please fill out all required fields correctly.");
      return;
    }

    setIsSubmitted(true);
    setFormError("");
    try {
      const purchaseData = {
        ...formData,
        email: authUser.email,
        ticketDesc: selectedTicket.event,
        ticketPrice: selectedTicket.price,
        category: selectedTicket.category,
        img: selectedTicket.ticketImageUrl,
      };

      // Save PurchasedTicket
      const purchaseResponse = await fetch("/api/purchasedticket/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(purchaseData),
      });
      if (!purchaseResponse.ok) {
        throw new Error(`Failed to save purchased ticket: ${await purchaseResponse.text()}`);
      }
      const { ticket: savedTicket } = await purchaseResponse.json();

      // Save Payment
      const paymentData = {
        userEmail: authUser.email,
        ticketId: selectedTicket._id,
        purchasedTicketId: savedTicket._id,
        amount: selectedTicket.price,
        paymentMode: formData.paymentMode,
        status: "Pending",
      };
      const paymentResponse = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentData),
      });
      if (!paymentResponse.ok) {
        throw new Error(`Failed to save payment: ${await paymentResponse.text()}`);
      }

      // Update User.ticketsPurchased
      const userUpdateResponse = await fetch(`/api/auth/profile/${authUser.email}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketsPurchased: [
            ...(authUser.ticketsPurchased || []),
            {
              event: selectedTicket.event,
              price: selectedTicket.price,
              category: selectedTicket.category,
              imageUrl: selectedTicket.ticketImageUrl,
              createdAt: new Date(),
            },
          ],
        }),
      });
      if (!userUpdateResponse.ok) {
        throw new Error(`Failed to update user: ${await userUpdateResponse.text()}`);
      }

      // Update ticket status
      await fetch(`/api/tickets/${selectedTicket._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "sold" }),
      });

      await fetchTickets();
      navigate("/success");
    } catch (err) {
      console.error("Purchase error:", err);
      setError(`Error purchasing ticket: ${err.message}`);
      setIsSubmitted(false);
      setSelectedTicket(null);
    }
  };

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const mobile = /android|iphone|ipad|mobile/i.test(userAgent.toLowerCase());
    setIsMobile(mobile);

    if (mobile && selectedTicket) {
      const upiLink = `upi://pay?pa=nageshyalparatte@okaxis&pn=Nagesh+Yalparatte&am=${selectedTicket.price.toFixed(2)}&cu=INR`;
      window.location.href = upiLink;
    }
  }, [selectedTicket]);

  const renderPaymentContent = () => {
    switch (formData.paymentMode) {
      case "UPI":
        return (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            {isMobile ? (
              <p>Redirecting to your UPI app...</p>
            ) : (
              <p className="qr-code upi-link">
                <h2>
                  Scan to Pay ₹{selectedTicket?.price ? selectedTicket.price.toFixed(2) : "0.00"}
                </h2>
                <br />
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
                    `upi://pay?pa=nageshyalparatte@okaxis&pn=Nagesh+Yalparatte&am=${selectedTicket?.price ? selectedTicket.price.toFixed(2) : "0.00"}&cu=INR`
                  )}&size=200x200`}
                  alt="Scan QR to Pay"
                  style={{ margin: "1rem 0", width: "200px" }}
                />
              </p>
            )}
          </div>
        );
      case "Card":
        return <p className="qr-code card-progress">Currently Under Progress</p>;
      default:
        return null;
    }
  };

  if (loading) return <div>Loading tickets...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!ticketsData.length) return <div>No verified tickets available.</div>;

  return (
    <div>
      <div className={`container ${selectedTicket ? "blur" : ""}`}>
        <br />
        <br />
        <br />
        <div id="alltickets">
          {Object.entries(
            ticketsData.reduce((acc, ticket) => {
              const category = ticket.category || "Uncategorized";
              if (!acc[category]) acc[category] = [];
              acc[category].push(ticket);
              return acc;
            }, {})
          ).map(([category, items], index) => (
            <div key={index} className="ticket-category">
              <h2>{category}</h2>
              <div className="ticket-list">
                {items.map((item, i) => (
                  <div key={i} className="ticket-card">
                    <img
                      src={`http://localhost:5000${item.ticketImageUrl}`}
                      alt={item.event || "Ticket"}
                    />
                    <p>{item.event || "No description"}</p>
                    <p className="details">{item.description || "No details"}</p>
                    <p className="price">
                      {item.price ? `₹${item.price.toFixed(2)}` : "Price not available"}
                    </p>
                    <button className="buy-now" onClick={() => handleBuyNow(item)}>
                      Buy Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedTicket && (
        <div className="modal-overlay1">
          <div className="modal-content1">
            <form onSubmit={handleSubmit}>
              <h3>Purchase: {selectedTicket.event || "Ticket"} Ticket</h3>
              {formError && <p style={{ color: "red" }}>{formError}</p>}
              <div className="form-group1">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Full Name"
                  required
                />
              </div>
              <div className="form-group1">
                <input
                  type="tel"
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  placeholder="Contact Number (e.g., +1234567890)"
                  required
                />
              </div>
              <div className="form-group1">
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Address"
                  required
                  className="small-textarea"
                />
              </div>
              <div className="form-group1">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  required
                  disabled
                />
              </div>
              <div className="form-group1">
                <select
                  name="paymentMode"
                  value={formData.paymentMode}
                  onChange={handleInputChange}
                >
                  <option value="UPI">UPI</option>
                  <option value="Card">Credit/Debit Card</option>
                </select>
              </div>
              {renderPaymentContent()}
              <div className="form-actions">
                <button type="submit" className="submit-btn" disabled={isSubmitted}>
                  Pay & Submit
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setSelectedTicket(null)}
                  disabled={isSubmitted}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;