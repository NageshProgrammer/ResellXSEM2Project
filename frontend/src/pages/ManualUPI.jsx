import React, { useState } from "react";

const ManualUPILink = () => {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [upiLink, setUpiLink] = useState("");

  const upiID = "nageshyalparatte@okaxis"; // your UPI ID

  const generateLink = () => {
    const encodedName = encodeURIComponent(name);
    const link = `upi://pay?pa=${upiID}&pn=${encodedName}&am=${amount}&cu=INR`;
    setUpiLink(link);
  };

  const sendWhatsApp = () => {
    const message = `Hi ${name}, click this UPI payment link to pay ₹${amount}:\n${upiLink}`;
    const waLink = `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
    window.open(waLink, "_blank");
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Send UPI Payment Link</h2>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      />
      <input
        type="tel"
        placeholder="Phone Number"
        onChange={(e) => setPhone(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      />
      <input
        type="number"
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      />
      <br />
      <button onClick={generateLink} style={{ padding: "10px 20px", margin: "10px" }}>
        Generate UPI Link
      </button>

      {upiLink && (
        <>
          <div style={{ marginTop: "20px" }}>
            <p><strong>UPI Link:</strong></p>
            <a href={upiLink} target="_blank" rel="noreferrer">{upiLink}</a>
          </div>
          <button onClick={sendWhatsApp} style={{ marginTop: "15px", padding: "10px 20px", background: "#25D366", color: "white" }}>
            Send via WhatsApp
          </button>
        </>
      )}
    </div>
  );
};

export default ManualUPILink;
