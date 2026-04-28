import React from "react";
import { useNavigate } from "react-router-dom";

const s = {
  page:    { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" },
  box:     { background: "#161b22", border: "1px solid #30363d", borderRadius: "16px", padding: "3rem 2.5rem", textAlign: "center", maxWidth: "500px", width: "100%" },
  icon:    { fontSize: "5rem", marginBottom: "1rem" },
  title:   { fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", color: "#00c896", marginBottom: "0.75rem" },
  sub:     { color: "#8b949e", fontSize: "1rem", marginBottom: "2rem", lineHeight: 1.6 },
  btnRow:  { display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" },
  btn:     { background: "#00c896", color: "#0d1117", border: "none", padding: "0.8rem 2rem", borderRadius: "10px", fontWeight: 700, fontSize: "1rem", cursor: "pointer", fontFamily: "Syne, sans-serif" },
  outBtn:  { background: "transparent", color: "#00c896", border: "2px solid #00c896", padding: "0.8rem 2rem", borderRadius: "10px", fontWeight: 700, fontSize: "1rem", cursor: "pointer", fontFamily: "Syne, sans-serif" },
};

export default function OrderSuccessPage() {
  const navigate = useNavigate();

  return (
    <div style={s.page}>
      <div style={s.box}>
        <div style={s.icon}>🎉</div>
        <div style={s.title}>Order Placed Successfully!</div>
        <div style={s.sub}>
          Thank you for your order! 😊<br />
          Your items will be delivered soon.<br />
          You will receive a confirmation email shortly.
        </div>
        <div style={s.btnRow}>
          <button style={s.btn} onClick={() => navigate("/orders")}>
            View My Orders
          </button>
          <button style={s.outBtn} onClick={() => navigate("/products")}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}