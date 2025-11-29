import React, { useState, useEffect } from "react";
import { ClipLoader } from "react-spinners";
import { FaEye, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Payment.css";

const PaymentDetails = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [paymentsPerPage] = useState(5);
  const [selectedPayment, setSelectedPayment] = useState(null);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        console.log("Fetching payments from http://localhost:5001/api/payments");
        const response = await fetch("http://localhost:5001/api/payments", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        console.log("Received payments:", data);
        setPayments(data);
        setError("");
      } catch (err) {
        console.error("Fetch error:", err);
        setError(`Failed to load payments: ${err.message}. Ensure admin backend is running on port 5001.`);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  // Function to handle verifying a payment
  const handleVerifyPayment = async (paymentId) => {
    try {
      console.log(`Verifying payment with ID: ${paymentId}`);
      const response = await fetch(`http://localhost:5001/api/payments/${paymentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Verified" }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
      }
      const updatedPayment = await response.json();
      console.log("Payment verified:", updatedPayment);

      // Update local state
      setPayments((prevPayments) =>
        prevPayments.map((payment) =>
          payment._id === paymentId
            ? { ...payment, status: updatedPayment.payment.status }
            : payment
        )
      );
      setSelectedPayment((prev) =>
        prev && prev._id === paymentId ? { ...prev, status: "Verified" } : prev
      );
    } catch (err) {
      console.error("Error verifying payment:", err);
      setError(`Failed to verify payment: ${err.message}`);
    }
  };

  // Pagination logic
  const indexOfLastPayment = currentPage * paymentsPerPage;
  const indexOfFirstPayment = indexOfLastPayment - paymentsPerPage;
  const currentPayments = payments.slice(indexOfFirstPayment, indexOfLastPayment);
  const totalPages = Math.ceil(payments.length / paymentsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleViewPayment = (payment) => {
    setSelectedPayment(payment);
  };

  const handleCloseModal = () => {
    setSelectedPayment(null);
  };

  return (
    <div className="payments-container">
      <header className="payments-header">
        <h1 className="animate-pulse">Payment Details</h1>
        <p>View all payment records</p>
      </header>
      <div className="payments-content">
        {loading ? (
          <div className="loading-spinner">
            <ClipLoader size={50} color="#2b6cb0" />
            <p>Loading payments...</p>
          </div>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : payments.length === 0 ? (
          <p className="no-payments">No payments found.</p>
        ) : (
          <>
            <div className="table-container">
              <table className="payments-table">
                <thead>
                  <tr>
                    <th>Buyer Email</th>
                    <th>Ticket Event</th>
                    <th>Amount</th>
                    <th>Payment Mode</th>
                    <th>Status</th>
                    <th>Created At</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentPayments.map((payment) => (
                    <tr key={payment._id} className="payment-row">
                      <td>{payment.userEmail || "N/A"}</td>
                      <td>{payment.ticketEvent || "N/A"}</td>
                      <td>{payment.amount ? `₹${payment.amount.toFixed(2)}` : "N/A"}</td>
                      <td>{payment.paymentMode || "N/A"}</td>
                      <td>{payment.status || "N/A"}</td>
                      <td>
                        {payment.createdAt
                          ? new Date(payment.createdAt).toLocaleString()
                          : "N/A"}
                      </td>
                      <td>
                        <button
                          className="action-button"
                          onClick={() => handleViewPayment(payment)}
                          title="View Payment"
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
                Showing {indexOfFirstPayment + 1}-
                {Math.min(indexOfLastPayment, payments.length)} of {payments.length}{" "}
                payments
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

      {selectedPayment && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Payment Details</h2>
            <div className="modal-body">
              <p>
                <strong>Buyer Email:</strong> {selectedPayment.userEmail || "N/A"}
              </p>
              <p>
                <strong>Ticket Event:</strong> {selectedPayment.ticketEvent || "N/A"}
              </p>
              <p>
                <strong>Amount:</strong>{" "}
                {selectedPayment.amount
                  ? `₹${selectedPayment.amount.toFixed(2)}`
                  : "N/A"}
              </p>
              <p>
                <strong>Payment Mode:</strong> {selectedPayment.paymentMode || "N/A"}
              </p>
              <p>
                <strong>Status:</strong> {selectedPayment.status || "N/A"}
              </p>
              <p>
                <strong>Category:</strong> {selectedPayment.category || "N/A"}
              </p>
              <p>
                <strong>Created At:</strong>{" "}
                {selectedPayment.createdAt
                  ? new Date(selectedPayment.createdAt).toLocaleString()
                  : "N/A"}
              </p>
            </div>
            <div className="modal-actions">
              <button
                className="action-button"
                onClick={() => handleVerifyPayment(selectedPayment._id)}
                disabled={selectedPayment.status === "Verified"}
              >
                Verified
              </button>
              <button className="close-button" onClick={handleCloseModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentDetails;