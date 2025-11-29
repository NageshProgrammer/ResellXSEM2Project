// admin/frontend/Queries.jsx
import React, { useState, useEffect } from "react";
import { ClipLoader } from "react-spinners";
import { FaEye, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./AdminQueries.css";

const Queries = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [queriesPerPage] = useState(5);
  const [selectedQuery, setSelectedQuery] = useState(null);

  useEffect(() => {
    const fetchQueries = async () => {
      try {
        console.log("Fetching queries from http://localhost:5001/api/admin/contact");
        const response = await fetch("http://localhost:5001/api/admin/contact", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        console.log("Received queries:", data);
        setQueries(data);
        setError("");
      } catch (err) {
        console.error("Fetch error:", err);
        setError(`Failed to load queries: ${err.message}. Ensure backend is running on port 5001.`);
      } finally {
        setLoading(false);
      }
    };

    fetchQueries();
  }, []);

  // Pagination logic
  const indexOfLastQuery = currentPage * queriesPerPage;
  const indexOfFirstQuery = indexOfLastQuery - queriesPerPage;
  const currentQueries = queries.slice(indexOfFirstQuery, indexOfLastQuery);
  const totalPages = Math.ceil(queries.length / queriesPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleViewQuery = (query) => {
    setSelectedQuery(query);
  };

  const handleCloseModal = () => {
    setSelectedQuery(null);
  };

  return (
    <div className="queries-container">
      <header className="queries-header">
        <h1 className="animate-pulse">Contact Queries</h1>
        <p>View all contact form submissions</p>
      </header>
      <div className="queries-content">
        {loading ? (
          <div className="loading-spinner">
            <ClipLoader size={50} color="#123abc" />
            <p>Loading queries...</p>
          </div>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : queries.length === 0 ? (
          <p className="no-queries">No queries found.</p>
        ) : (
          <>
            <div className="table-container">
              <table className="queries-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Message</th>
                    <th>Submitted</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentQueries.map((query) => (
                    <tr key={query._id} className="query-row">
                      <td>{query.name || "N/A"}</td>
                      <td>{query.email || "N/A"}</td>
                      <td className="message-cell">
                        {query.message ? query.message.substring(0, 50) + (query.message.length > 50 ? "..." : "") : "N/A"}
                      </td>
                      <td>{query.createdAt ? new Date(query.createdAt).toLocaleString() : "N/A"}</td>
                      <td>
                        <button
                          className="action-button"
                          onClick={() => handleViewQuery(query)}
                          title="View Query"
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
                Showing {indexOfFirstQuery + 1}-
                {Math.min(indexOfLastQuery, queries.length)} of {queries.length} queries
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

      {selectedQuery && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Query Details</h2>
            <div className="modal-body">
              <p>
                <strong>Name:</strong> {selectedQuery.name || "N/A"}
              </p>
              <p>
                <strong>Email:</strong> {selectedQuery.email || "N/A"}
              </p>
              <p>
                <strong>Message:</strong> {selectedQuery.message || "N/A"}
              </p>
              <p>
                <strong>Submitted:</strong>{" "}
                {selectedQuery.createdAt ? new Date(selectedQuery.createdAt).toLocaleString() : "N/A"}
              </p>
            </div>
            <div className="modal-actions">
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

export default Queries;