import React, { useEffect, useState } from "react";

const UPIPayment = () => {
  const [isMobile, setIsMobile] = useState(false);
  const upiLink = "upi://pay?pa=nageshyalparatte@okaxis&pn=Nagesh+Yalparatte&am=1&cu=INR";

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const mobile = /android|iphone|ipad|mobile/i.test(userAgent.toLowerCase());
    setIsMobile(mobile);

    if (mobile) {
      window.location.href = upiLink;
    }
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      {isMobile ? (
        <p>Redirecting to your UPI app...</p>
      ) : (
        <>
          <h2>Scan to Pay ₹1</h2>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
              upiLink
            )}&size=200x200`}
            alt="Scan QR to Pay"
            style={{ margin: "10rem 0", width: "200px"}}
          />
          <p>Use any UPI app (Google Pay, PhonePe, Paytm) to scan and pay.</p>
        </>
      )}
    </div>
  );
};

export default UPIPayment;
