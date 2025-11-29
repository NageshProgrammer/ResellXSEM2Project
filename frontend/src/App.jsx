// src/App.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Homefront from "./pages/Homefront";
import Sell from "./pages/Sell";
import UserDashboard from "./pages/UserDashboard";
import Success from "./components/Success";
import Failure from "./components/Failure";
import UPIPayment from "./pages/UPI.jsx";
import ManualUPILink from "./pages/ManualUPI.jsx";

function App() {
  return (
    <Router>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </Router>
  );
}

function MainApp() {
  const location = useLocation();
  const hideHeaderRoutes = ["/login"];

  return (
    <>
      {/* Conditionally render Header based on the current route */}
      {!hideHeaderRoutes.includes(location.pathname) && <Header />}

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Homefront />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/userdashboard" element={<UserDashboard />} />
        <Route path="/success" element={<Success />} />
        <Route path="/failure" element={<Failure />} />
        <Route path="/upi" element={<UPIPayment />} />
        {/* <Route path="/manualUpi" element={<ManualUPILink />} /> */}
      </Routes>
    </>
  );
}

// React 18 - Use createRoot instead of ReactDOM.render
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export default App;