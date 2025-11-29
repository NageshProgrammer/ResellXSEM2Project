import React, { useState, useEffect } from "react";
import { ClipLoader } from "react-spinners";
import { FaEye, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./VerifiedTickets.css";

const VerifiedTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [ticketsPerPage] = useState(5);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        console.log("Fetching verified tickets from /api/verified-tickets");
        const response = await fetch("http://localhost:5001/api/verified-tickets", {
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error(`Failed to fetch tickets: ${response.statusText}`);
        }
        const data = await response.json();
        setTickets(data.map(ticket => ({
          ...ticket,
          ticketImageUrl: ticket.ticketImage ? `http://localhost:5000/uploads/${ticket.ticketImage.split(/[\\/]/).pop()}` : null,
          qrCodeUrl: ticket.qrCode ? `http://localhost:5000/uploads/${ticket.qrCode.split(/[\\/]/).pop()}` : null,
        })));
        setError("");
      } catch (err) {
        console.error("Fetch error:", err);
        setError(`Failed to load verified tickets: ${err.message}. Ensure backend is running on port 5001.`);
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

  const handleViewTicket = (ticket) => {
    setSelectedTicket(ticket);
  };

  const handleCloseModal = () => {
    setSelectedTicket(null);
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="verified-tickets-container">
      <header className="verified-tickets-header">
        <h1 className="animate-pulse">Verified Tickets</h1>
        <p>View all verified tickets</p>
      </header>
      <div className="verified-tickets-content">
        {loading ? (
          <div className="loading-spinner">
            <ClipLoader size={50} color="#123abc" />
            <p>Loading tickets...</p>
          </div>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : tickets.length === 0 ? (
          <p className="no-tickets">No verified tickets found.</p>
        ) : (
          <>
            <div className="table-container">
              <table className="verified-tickets-table">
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
                            onClick={() => handleImageClick(ticket.ticketImageUrl)}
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
                            onClick={() => handleImageClick(ticket.qrCodeUrl)}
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
                          className="action-button view"
                          onClick={() => handleViewTicket(ticket)}
                          title="View Ticket"
                        >
                          <FaEye />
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
                Showing {indexOfLastTicket - 4}-
                {Math.min(indexOfLastTicket, tickets.length)} of {tickets.length} tickets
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

      {selectedTicket && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Ticket Details</h2>
            <div className="modal-body">
              <p><strong>Event:</strong> {selectedTicket.event || "N/A"}</p>
              <p><strong>Seller:</strong> {selectedTicket.name || "N/A"}</p>
              <p><strong>Email:</strong> {selectedTicket.email || "N/A"}</p>
              <p><strong>Contact:</strong> {selectedTicket.contact || "N/A"}</p>
              <p><strong>Address:</strong> {selectedTicket.address || "N/A"}</p>
              <p><strong>Category:</strong> {selectedTicket.category || "N/A"}</p>
              <p><strong>Price:</strong> {selectedTicket.price ? `₹${selectedTicket.price.toFixed(2)}` : "N/A"}</p>
              <p><strong>Description:</strong> {selectedTicket.description || "N/A"}</p>
              <p><strong>Created:</strong> {selectedTicket.createdAt ? new Date(selectedTicket.createdAt).toLocaleString() : "N/A"}</p>
              {selectedTicket.ticketImageUrl && (
                <p>
                  <strong>Ticket Image:</strong>
                  <img
                    src={selectedTicket.ticketImageUrl}
                    alt="Ticket"
                    style={{ maxWidth: "200px", marginTop: "10px", cursor: "pointer" }}
                    onClick={() => handleImageClick(selectedTicket.ticketImageUrl)}
                  />
                </p>
              )}
              {selectedTicket.qrCodeUrl && (
                <p>
                  <strong>QR Code:</strong>
                  <img
                    src={selectedTicket.qrCodeUrl}
                    alt="QR Code"
                    style={{ maxWidth: "200px", marginTop: "10px", cursor: "pointer" }}
                    onClick={() => handleImageClick(selectedTicket.qrCodeUrl)}
                  />
                </p>
              )}
            </div>
            <div className="modal-actions">
              <button className="close-button" onClick={handleCloseModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedImage && (
        <div className="modal-overlay" onClick={closeImageModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">Image Preview</h2>
            <img src={selectedImage} alt="Full Size" style={{ maxWidth: "90%", maxHeight: "70vh" }} />
            <div className="modal-actions">
              <button className="close-button" onClick={closeImageModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerifiedTickets;