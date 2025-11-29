// frontend pages/Users.jsx
import React, { useState, useEffect } from "react";
import { ClipLoader } from "react-spinners";
import { FaEye, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Users.css";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5); // 5 users per page
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("http://localhost:5001/api/users", {
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error(`Failed to fetch users: ${response.statusText}`);
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
    const interval = setInterval(fetchUsers, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleViewUser = (user) => {
    setSelectedUser(user);
  };

  const handleCloseModal = () => {
    setSelectedUser(null);
  };

  return (
    <div className="admin-users-container">
      <header className="admin-users-header">
        <h1 className="animate-pulse">Admin Panel - Users</h1>
        <p>View user details</p>
      </header>
      <div className="admin-users-content">
        {loading ? (
          <div className="loading-spinner">
            <ClipLoader size={50} color="#123abc" />
            <p>Loading users...</p>
          </div>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : users.length === 0 ? (
          <p className="no-users">No users available.</p>
        ) : (
          <>
            <div className="table-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentUsers.map((user) => (
                    <tr key={user._id} className="user-row">
                      <td>{user.name || "N/A"}</td>
                      <td>{user.email || "N/A"}</td>
                      <td>{user.role || "N/A"}</td>
                      <td>{user.createdAt ? new Date(user.createdAt).toLocaleString() : "N/A"}</td>
                      <td>
                        <button
                          className="action-button"
                          onClick={() => handleViewUser(user)}
                          title="View User"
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
                Showing {indexOfFirstUser + 1}-
                {Math.min(indexOfLastUser, users.length)} of {users.length}{" "}
                users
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

      {/* Modal for User Details */}
      {selectedUser && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">User Details</h2>
            <div className="modal-body">
              <p>
                <strong>Name:</strong> {selectedUser.name || "N/A"}
              </p>
              <p>
                <strong>Email:</strong> {selectedUser.email || "N/A"}
              </p>
              <p>
                <strong>Role:</strong> {selectedUser.role || "N/A"}
              </p>
              <p>
                <strong>Contact:</strong> {selectedUser.contact || "N/A"}
              </p>
              <p>
                <strong>Address:</strong> {selectedUser.address || "N/A"}
              </p>
              <p>
                <strong>Joined:</strong>{" "}
                {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleString() : "N/A"}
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

export default Users;