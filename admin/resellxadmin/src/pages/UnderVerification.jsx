import React, { useState, useEffect } from "react";
import { ClipLoader } from "react-spinners";
import { FaCheck, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./UnderVerification.css";

const UnderVerification = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [ticketsPerPage] = useState(5);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        console.log("Fetching under-verification tickets");
        const response = await fetch("http://localhost:5001/api/under-verification", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        console.log("Received tickets:", data);
        setTickets(data.map(ticket => ({
          ...ticket,
          ticketImageUrl: ticket.ticketImage ? `http://localhost:5000/uploads/${ticket.ticketImage.split(/[\\/]/).pop()}` : null,
          qrCodeUrl: ticket.qrCode ? `http://localhost:5000/uploads/${ticket.qrCode.split(/[\\/]/).pop()}` : null,
        })));
        setError("");
      } catch (err) {
        console.error("Fetch error:", err);
        setError(`Failed to load tickets: ${err.message}. Ensure backend is running on port 5001.`);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  const indexOfLastTicket = currentPage * ticketsPerPage;
  const indexOfFirstTicket = indexOfLastTicket - ticketsPerPage;
  const currentTickets = tickets.slice(indexOfFirstTicket, indexOfLastTicket);
  const totalPages = Math.ceil(tickets.length / ticketsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const updateTicketStatus = async (id, status) => {
    try {
      console.log(`Updating ticket ${id} to status ${status}`);
      const response = await fetch(`http://localhost:5001/api/under-verification/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
      }
      if (["verified", "not_verified"].includes(status)) {
        setTickets(tickets.filter((ticket) => ticket._id !== id));
      }
      setError("");
    } catch (err) {
      console.error("Update status error:", err);
      setError(`Failed to update ticket: ${err.message}`);
    }
  };

  const closeModal = () => setSelectedImage(null);

  return (
    <div className="under-verification-container">
      <header className="under-verification-header">
        <h1 className="animate-pulse">Under Verification</h1>
      </header>
      <div className="under-verification-content">
        {loading ? (
          <div className="loading-spinner">
            <ClipLoader size={50} color="#123abc" />
            <p>Loading tickets...</p>
          </div>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : tickets.length === 0 ? (
          <p className="no-tickets">No tickets under verification.</p>
        ) : (
          <>
            <div className="table-container">
              <table className="under-verification-table">
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Seller</th>
                    <th>Email</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Ticket Image</th>
                    <th>QR Code</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentTickets.map((ticket) => (
                    <tr key={ticket._id} className="ticket-row">
                      <td>{ticket.event || "N/A"}</td>
                      <td>{ticket.name || "N/A"}</td>
                      <td>{ticket.email || "N/A"}</td>
                      <td>{ticket.category || "N/A"}</td>
                      <td>{ticket.price ? `₹${ticket.price.toFixed(2)}` : "N/A"}</td>
                      <td>
                        {ticket.ticketImageUrl ? (
                          <img
                            src={ticket.ticketImageUrl}
                            alt="Ticket"
                            style={{ maxWidth: "50px", maxHeight: "50px", cursor: "pointer" }}
                            onClick={() => setSelectedImage(ticket.ticketImageUrl)}
                            onError={(e) => {
                              console.error("Ticket image load failed:", ticket.ticketImageUrl);
                              e.target.src = "https://via.placeholder.com/50?text=Image+Not+Found";
                            }}
                          />
                        ) : (
                          <span>N/A</span>
                        )}
                      </td>
                      <td>
                        {ticket.qrCodeUrl ? (
                          <img
                            src={ticket.qrCodeUrl}
                            alt="QR Code"
                            style={{ maxWidth: "50px", maxHeight: "50px", cursor: "pointer" }}
                            onClick={() => setSelectedImage(ticket.qrCodeUrl)}
                            onError={(e) => {
                              console.error("QR code image load failed:", ticket.qrCodeUrl);
                              e.target.src = "https://via.placeholder.com/50?text=Image+Not+Found";
                            }}
                          />
                        ) : (
                          <span>N/A</span>
                        )}
                      </td>
                      <td>
                        <button
                          className="action-button success"
                          onClick={() => updateTicketStatus(ticket._id, "verified")}
                          title="Verify Ticket"
                          disabled={ticket.status === "verified" || ticket.status === "not_verified"}
                        >
                          <FaCheck />
                        </button>
                        <button
                          className="action-button danger"
                          onClick={() => updateTicketStatus(ticket._id, "not_verified")}
                          title="Reject Ticket"
                          disabled={ticket.status === "verified" || ticket.status === "not_verified"}
                        >
                          <FaTimes />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <button
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className="pagination-button"
              >
                <FaChevronLeft />
              </button>
              <span className="pagination-info">
                Showing {indexOfLastTicket - 4}-{Math.min(indexOfLastTicket, tickets.length)} of{" "}
                {tickets.length} tickets
              </span>
              <button
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="pagination-button"
              >
                <FaChevronRight />
              </button>
            </div>
          </>
        )}
      </div>

      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">Image Preview</h2>
            <img src={selectedImage} alt="Full Size" style={{ maxWidth: "90%", maxHeight: "70vh" }} />
            <div className="modal-actions">
              <button className="close-button" onClick={closeModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UnderVerification;