import React, { useState, useEffect } from "react";
import { ClipLoader } from "react-spinners";
import { FaEye, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Purchasedticket.css";

const PurchasedTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [ticketsPerPage] = useState(5);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        console.log("Fetching purchased tickets from http://localhost:5001/api/purchasedticket");
        const response = await fetch("http://localhost:5001/api/purchasedticket", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        console.log("Received purchased tickets:", data);
        setTickets(data);
        setError("");
      } catch (err) {
        console.error("Fetch error:", err);
        setError(`Failed to load purchased tickets: ${err.message}. Ensure admin backend is running on port 5001.`);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  // Pagination logic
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

  const handleImageClick = (img) => {
    setSelectedImage(img.startsWith("http") ? img : `http://localhost:5000${img}`);
    setImageModalOpen(true);
  };

  const handleCloseImageModal = () => {
    setImageModalOpen(false);
    setSelectedImage("");
  };

  return (
    <div className="tickets-container">
      <header className="tickets-header">
        <h1 className="animate-pulse">Purchased Tickets</h1>
        <p>View all purchased ticket records</p>
      </header>
      <div className="tickets-content">
        {loading ? (
          <div className="loading-spinner">
            <ClipLoader size={50} color="#2b6cb0" />
            <p>Loading purchased tickets...</p>
          </div>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : tickets.length === 0 ? (
          <p className="no-tickets">No purchased tickets found.</p>
        ) : (
          <>
            <div className="table-container">
              <table className="tickets-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Event</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Purchase Date</th>
                    <th>Image</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentTickets.map((ticket) => (
                    <tr key={ticket._id} className="ticket-row">
                      <td>{ticket.name || "N/A"}</td>
                      <td>{ticket.email || "N/A"}</td>
                      <td>{ticket.ticketDesc || "N/A"}</td>
                      <td>{ticket.ticketPrice ? `₹${ticket.ticketPrice.toFixed(2)}` : "N/A"}</td>
                      <td>{ticket.category || "N/A"}</td>
                      <td>
                        {ticket.purchaseDate
                          ? new Date(ticket.purchaseDate).toLocaleString()
                          : "N/A"}
                      </td>
                      <td className="image-cell">
                        {ticket.img ? (
                          <img
                            src={
                              ticket.img.startsWith("http")
                                ? ticket.img
                                : `http://localhost:5000${ticket.img}`
                            }
                            alt="Ticket"
                            style={{ maxWidth: "50px", maxHeight: "50px", cursor: "pointer" }}
                            onError={(e) => (e.target.src = "/placeholder-image.jpg")}
                            onClick={() => handleImageClick(ticket.img)}
                          />
                        ) : (
                          "N/A"
                        )}
                      </td>
                      <td>
                        <button
                          className="action-button"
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
                Showing {indexOfFirstTicket + 1}-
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
            <h2 className="modal-title">Purchased Ticket Details</h2>
            <div className="modal-body">
              <p>
                <strong>Name:</strong> {selectedTicket.name || "N/A"}
              </p>
              <p>
                <strong>Email:</strong> {selectedTicket.email || "N/A"}
              </p>
              <p>
                <strong>Event:</strong> {selectedTicket.ticketDesc || "N/A"}
              </p>
              <p>
                <strong>Price:</strong>{" "}
                {selectedTicket.ticketPrice
                  ? `₹${selectedTicket.ticketPrice.toFixed(2)}`
                  : "N/A"}
              </p>
              <p>
                <strong>Category:</strong> {selectedTicket.category || "N/A"}
              </p>
              <p>
                <strong>Contact:</strong> {selectedTicket.contact || "N/A"}
              </p>
              <p>
                <strong>Address:</strong> {selectedTicket.address || "N/A"}
              </p>
              <p>
                <strong>Payment Mode:</strong> {selectedTicket.paymentMode || "N/A"}
              </p>
              <p>
                <strong>Purchase Date:</strong>{" "}
                {selectedTicket.purchaseDate
                  ? new Date(selectedTicket.purchaseDate).toLocaleString()
                  : "N/A"}
              </p>
              {selectedTicket.img && (
                <p>
                  <strong>Image:</strong>{" "}
                  <img
                    src={
                      selectedTicket.img.startsWith("http")
                        ? selectedTicket.img
                        : `http://localhost:5000${selectedTicket.img}`
                    }
                    alt="Ticket"
                    style={{ maxWidth: "50px", maxHeight: "50px", cursor: "pointer" }}
                    onError={(e) => (e.target.src = "/placeholder-image.jpg")}
                    onClick={() => handleImageClick(selectedTicket.img)}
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

      {imageModalOpen && (
        <div className="modal-overlay">
          <div className="image-modal-content">
            <img
              src={selectedImage}
              alt="Enlarged Ticket"
              className="image-modal-img"
              onError={(e) => (e.target.src = "/placeholder-image.jpg")}
            />
            <div className="modal-actions">
              <button className="close-button" onClick={handleCloseImageModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PurchasedTickets;