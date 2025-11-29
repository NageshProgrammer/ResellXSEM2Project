import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./ProfileDashboard.css";

const FALLBACK_IMAGE = "/images/fallback.jpg"; // Adjust path as needed

const UserDashboard = () => {
  const { user: authUser, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [bankDetails, setBankDetails] = useState({
    accountHolder: "",
    accountNumber: "",
    ifscCode: "",
  });
  const [ticketsSold, setTicketsSold] = useState([]);
  const [ticketsPurchased, setTicketsPurchased] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingBank, setIsEditingBank] = useState(false);

  useEffect(() => {
    if (!authLoading && !authUser) {
      navigate("/login");
    }
  }, [authUser, authLoading, navigate]);

  // Fetch profile data (including ticketsSold and ticketsPurchased)
  useEffect(() => {
    const fetchProfileData = async () => {
      if (!authUser?.email) {
        setError("No authenticated user found. Please log in.");
        setLoading(false);
        return;
      }
  
      try {
        const profileResponse = await fetch(
          `http://localhost:5000/api/auth/profile/${authUser.email}`,
          {
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }
        );
  
        if (!profileResponse.ok) {
          const errorText = await profileResponse.text();
          throw new Error(`Failed to fetch profile: ${errorText}`);
        }
  
        const profileData = await profileResponse.json();
        console.log("Profile data fetched in UserDashboard:", profileData);
        console.log("Tickets Sold:", profileData.ticketsSold);
  
        setProfile(profileData);
        setBankDetails(
          profileData.bankDetails || {
            accountHolder: "",
            accountNumber: "",
            ifscCode: "",
          }
        );
        setTicketsSold(profileData.ticketsSold || []);
        setTicketsPurchased(profileData.ticketsPurchased || []);
      } catch (err) {
        console.error("Fetch error in UserDashboard:", err);
        setError("Failed to fetch data: " + err.message);
        setProfile({
          email: authUser.email,
          name: "New User",
          username: `user_${Date.now()}`,
          profilePhoto: FALLBACK_IMAGE,
          age: "",
          mobile: "",
          address: "",
          dateofbirth: "",
        });
        setTicketsSold([]);
        setTicketsPurchased([]);
      } finally {
        setLoading(false);
      }
    };
  
    if (authUser && !authLoading) {
      fetchProfileData();
    }
  }, [authUser, authLoading]);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    setProfile({ ...profile, profilePhoto: e.target.value });
  };

  const handleBankChange = (e) => {
    setBankDetails({ ...bankDetails, [e.target.name]: e.target.value });
  };

  const saveProfileDetails = async () => {
    setLoading(true);
    try {
      const updatedProfile = {
        ...profile,
        bankDetails,
        ticketsSold,
        ticketsPurchased,
      };

      const response = await fetch(
        `http://localhost:5000/api/auth/profile/${authUser.email}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(updatedProfile),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to save profile: ${errorText}`);
      }

      const data = await response.json();
      console.log("Updated profile data:", data);
      setProfile(data);
      setBankDetails(
        data.bankDetails || {
          accountHolder: "",
          accountNumber: "",
          ifscCode: "",
        }
      );
      setTicketsSold(data.ticketsSold || []);
      setTicketsPurchased(data.ticketsPurchased || []);
      setIsEditingProfile(false);
      setIsEditingBank(false);
      setError("");
    } catch (err) {
      console.error("Save error in UserDashboard:", err);
      setError("Failed to save data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading)
    return <div className="loading-message">Loading...</div>;
  if (error) return <div className="error-message">Error: {error}</div>;
  if (!profile)
    return <div className="error-message">No profile data available.</div>;

  return (
    <div className="dashboard-container">
      <h1>Welcome to Your ReSellX Dashboard</h1>

      {/* Profile Section */}
      <section className="dashboard-section">
        <h2>Your Profile</h2>
        <div className="profile-card">
          <img
            src={profile.profilePhoto || FALLBACK_IMAGE}
            alt="Profile"
            className="profile-photo"
            onError={(e) => {
              if (e.target.src !== FALLBACK_IMAGE) {
                e.target.src = FALLBACK_IMAGE;
              }
            }}
          />
          {isEditingProfile ? (
            <>
              <input
                type="text"
                name="profilePhoto"
                value={profile.profilePhoto || ""}
                onChange={handlePhotoChange}
                placeholder="New photo URL"
              />
              <input
                type="text"
                name="name"
                value={profile.name || ""}
                onChange={handleProfileChange}
                placeholder="Name"
              />
              <input
                type="date"
                name="dateofbirth"
                value={
                  profile.dateofbirth ? profile.dateofbirth.split("T")[0] : ""
                }
                onChange={handleProfileChange}
                placeholder="Date of Birth"
              />
              <input
                type="number"
                name="age"
                value={profile.age || ""}
                onChange={handleProfileChange}
                placeholder="Age"
              />
              <input
                type="text"
                name="mobile"
                value={profile.mobile || ""}
                onChange={handleProfileChange}
                placeholder="Mobile"
              />
              <input
                type="text"
                name="address"
                value={profile.address || ""}
                onChange={handleProfileChange}
                placeholder="Address"
              />
              <input
                type="text"
                name="username"
                value={profile.username || ""}
                onChange={handleProfileChange}
                placeholder="Username"
              />
              <button onClick={saveProfileDetails} disabled={loading}>
                {loading ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => setIsEditingProfile(false)}
                disabled={loading}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <p>
                <strong>Name:</strong> {profile.name || "Not set"}
              </p>
              <p>
                <strong>Date of Birth:</strong>{" "}
                {profile.dateofbirth
                  ? new Date(profile.dateofbirth).toLocaleDateString()
                  : "Not set"}
              </p>
              <p>
                <strong>Age:</strong> {profile.age || "Not set"}
              </p>
              <p>
                <strong>Contact:</strong> {profile.mobile || "Not set"}
              </p>
              <p>
                <strong>Address:</strong> {profile.address || "Not set"}
              </p>
              <p>
                <strong>Username:</strong> {profile.username || "Not set"}
              </p>
              <button onClick={() => setIsEditingProfile(true)}>Edit</button>
            </>
          )}
        </div>
      </section>

      {/* Bank Details Section */}
      <section className="dashboard-section">
        <h2>Bank Details</h2>
        <div className="bank-card">
          {isEditingBank ? (
            <>
              <input
                type="text"
                name="accountHolder"
                value={bankDetails.accountHolder || ""}
                onChange={handleBankChange}
                placeholder="Account Holder Name"
              />
              <input
                type="text"
                name="accountNumber"
                value={bankDetails.accountNumber || ""}
                onChange={handleBankChange}
                placeholder="Account Number"
              />
              <input
                type="text"
                name="ifscCode"
                value={bankDetails.ifscCode || ""}
                onChange={handleBankChange}
                placeholder="IFSC Code"
              />
              <button onClick={saveProfileDetails} disabled={loading}>
                {loading ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => setIsEditingBank(false)}
                disabled={loading}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <p>
                <strong>Account Holder:</strong>{" "}
                {bankDetails.accountHolder || "Not set"}
              </p>
              <p>
                <strong>Account Number:</strong>{" "}
                {bankDetails.accountNumber || "Not set"}
              </p>
              <p>
                <strong>IFSC Code:</strong> {bankDetails.ifscCode || "Not set"}
              </p>
              <button onClick={() => setIsEditingBank(true)}>Edit</button>
            </>
          )}
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Tickets Sold</h2>
        <div className="ticket-list">
          {ticketsSold.length > 0 ? (
            ticketsSold.map((ticket, index) => (
              <div key={index} className="ticket-card">
                <img
                  src={ticket.imageUrl || FALLBACK_IMAGE}
                  alt={ticket.event || "Ticket"}
                  className="ticket-image"
                  style={{
                    maxWidth: "150px",
                    maxHeight: "150px",
                    objectFit: "cover",
                  }}
                />
                <p>
                  <strong>Event:</strong> {ticket.event || "Not specified"}
                </p>
                <p>
                  <strong>Date:</strong>{" "}
                  {ticket.createdAt
                    ? new Date(ticket.createdAt).toLocaleDateString()
                    : "Not specified"}
                </p>
                <p>
                  <strong>Price:</strong> {ticket.price || "Not specified"}
                </p>
                <p>
                  <strong>Category:</strong> {ticket.category || "Not specified"}
                </p>
              </div>
            ))
          ) : (
            <p>No tickets sold yet.</p>
          )}
        </div>
      </section>
      {/* Tickets Purchased Section */}
      <section className="dashboard-section">
        <h2>Tickets Purchased</h2>
        <div className="ticket-list">
          {ticketsPurchased.length > 0 ? (
            ticketsPurchased.map((ticket, index) => (
              <div key={index} className="ticket-card">
                <img
                  src={ticket.imageUrl || FALLBACK_IMAGE}
                  alt={ticket.event || "Ticket"}
                  className="ticket-image"
                  style={{
                    maxWidth: "150px",
                    maxHeight: "150px",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    if (e.target.src !== FALLBACK_IMAGE) {
                      e.target.src = FALLBACK_IMAGE;
                    }
                  }}
                />
                <p>
                  <strong>Event:</strong> {ticket.event || "Not specified"}
                </p>
                <p>
                  <strong>Date:</strong>{" "}
                  {ticket.createdAt
                    ? new Date(ticket.createdAt).toLocaleDateString()
                    : "Not specified"}
                </p>
                <p>
                  <strong>Price:</strong> {ticket.price || "Not specified"}
                </p>
                <p>
                  <strong>Category:</strong>{" "}
                  {ticket.category || "Not specified"}
                </p>
              </div>
            ))
          ) : (
            <p>No tickets purchased yet.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default UserDashboard;
