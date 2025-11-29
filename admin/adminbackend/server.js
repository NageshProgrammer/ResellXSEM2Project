// admin/server.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const connectDB = require("./config/db");
const adminRoutes = require("./routes/adminRoutes");
const underVerificationRoutes = require("./routes/underVerificationRoutes");
const verifiedTicketsRoutes = require("./routes/verifiedTickets");
const userRoutes = require("./routes/users");
const purchasedTickets = require("./routes/getPurchasedTickets");
const paymentRoutes = require("./routes/payment");


require("dotenv").config();

const app = express();

// Connect to MongoDB
const connectWithRetry = async () => {
  try {
    await connectDB();
    console.log("MongoDB connected");
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err.message);
    setTimeout(connectWithRetry, 5000);
  }
};
connectWithRetry();

// CORS Middleware
app.use(
  cors({
    origin: "http://localhost:5174",
    methods: ["GET", "POST", "PATCH", "PUT", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    exposedHeaders: [],
    credentials: false,
    maxAge: 86400,
  })
);

// Log request and response headers
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} from ${req.headers.origin}`);
  const originalSend = res.send;
  res.send = function (body) {
    console.log(`[${new Date().toISOString()}] Response headers for ${req.method} ${req.url}:`, {
      "Access-Control-Allow-Origin": res.get("Access-Control-Allow-Origin"),
      "Access-Control-Allow-Methods": res.get("Access-Control-Allow-Methods"),
      "Access-Control-Allow-Headers": res.get("Access-Control-Allow-Headers"),
    });
    return originalSend.call(this, body);
  };
  next();
});

// Other Middleware
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "Uploads")));



// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/under-verification", underVerificationRoutes);
app.use("/api/verified-tickets", verifiedTicketsRoutes);
app.use("/api/users", userRoutes);
app.use("/api/purchasedticket", purchasedTickets );
app.use("/api/payments", paymentRoutes);


// 404 Handler
app.use((req, res) => {
  console.log(`[${new Date().toISOString()}] 404 - Route not found: ${req.method} ${req.url}`);
  res.status(404).json({ message: "Route not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Server error:", err.stack || err.message);
  res.status(500).json({ message: "Something went wrong", error: err.message || "Internal server error" });
});

// Start Server
const PORT = process.env.ADMIN_PORT || 5001;
app.listen(PORT, () => {
  console.log(`Admin server running on port ${PORT}`);
  console.log(`Try GET http://localhost:${PORT}/api/verified-tickets`);
}).on("error", (err) => {
  console.error(`Failed to start server on port ${PORT}:`, err.message);
});