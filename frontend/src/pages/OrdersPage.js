import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const statusColor = {
  Pending: "#f59e0b", Confirmed: "#60a5fa",
  "Out for Delivery": "#a78bfa", Delivered: "#00c896", Cancelled: "#ef4444",
};

const s = {
  page:   { maxWidth: "800px", margin: "0 auto", padding: "2rem" },
  title:  { fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", marginBottom: "2rem" },
  card:   { background: "#161b22", border: "1px solid #30363d", borderRadius: "12px", padding: "1.5rem", marginBottom: "1.25rem" },
  row:    { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" },
  badge:  (s) => ({ background: statusColor[s] + "22", color: statusColor[s], padding: "0.3rem 0.8rem", borderRadius: "50px", fontWeight: 600, fontSize: "0.85rem" }),
  paid:   { background: "#00c89622", color: "#00c896", padding: "0.2rem 0.6rem", borderRadius: "4px", fontSize: "0.8rem", fontWeight: 600 },
  unpaid: { background: "#f59e0b22", color: "#f59e0b", padding: "0.2rem 0.6rem", borderRadius: "4px", fontSize: "0.8rem", fontWeight: 600 },
  cancelBtn: { background: "transparent", border: "1px solid #ef4444", color: "#ef4444", padding: "0.4rem 0.9rem", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem", fontWeight: 600 },
  empty:  { textAlign: "center", padding: "4rem", color: "#8b949e" },
};

export default function OrdersPage() {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Add this import at top of file if not already there
// import { useAuth } from "../context/AuthContext";

const { user } = useAuth(); // add this inside the component

useEffect(() => {
  if (!user?.token) return;
  axios.get("http://localhost:5000/api/orders/my", {
    headers: { Authorization: `Bearer ${user.token}` }
  })
    .then(r => setOrders(r.data))
    .catch((err) => console.log("Orders fetch error:", err.response?.data))
    .finally(() => setLoading(false));
}, [user]);

  const cancelOrder = async (id) => {
    try {
      const { data } = await axios.put(`/api/orders/${id}/cancel`);
      setOrders(orders.map(o => o._id === id ? data : o));
      toast.success("Order cancelled");
    } catch (err) {
      toast.error(err.response?.data?.message || "Cannot cancel");
    }
  };

  if (loading) return <div style={s.empty}>Loading orders...</div>;
  if (!orders.length) return <div style={{ ...s.page, ...s.empty }}>No orders yet 📦</div>;

  return (
    <div style={s.page}>
      <div style={s.title}>My Orders</div>
      {orders.map(order => (
        <div key={order._id} style={s.card}>
          <div style={s.row}>
            <span style={{ fontFamily: "Syne,sans-serif", fontWeight: 700 }}>
              Order #{order._id.slice(-6).toUpperCase()}
            </span>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <span style={order.isPaid ? s.paid : s.unpaid}>
                {order.isPaid ? "✅ Paid" : order.paymentMethod === "COD" ? "💵 COD" : "⏳ Unpaid"}
              </span>
              <span style={s.badge(order.status)}>{order.status}</span>
            </div>
          </div>

          {order.items.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: "0.5rem", fontSize: "0.9rem", color: "#8b949e", marginBottom: "0.25rem" }}>
              <span>{item.name}</span>
              <span>×{item.quantity}</span>
              <span style={{ color: "#00c896" }}>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div style={{ ...s.row, marginTop: "0.75rem", marginBottom: 0 }}>
            <span style={{ color: "#8b949e", fontSize: "0.85rem" }}>
              {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </span>
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
              {order.status === "Pending" && (
                <button style={s.cancelBtn} onClick={() => cancelOrder(order._id)}>Cancel</button>
              )}
              <span style={{ fontWeight: 700, color: "#00c896" }}>₹{order.totalAmount}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}