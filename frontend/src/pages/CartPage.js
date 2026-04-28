import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext"; // ✅ add back
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const s = {
  page:    { maxWidth: "900px", margin: "0 auto", padding: "2rem" },
  title:   { fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", marginBottom: "2rem" },
  item:    { background: "#161b22", border: "1px solid #30363d", borderRadius: "12px", padding: "1rem", display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" },
  img:     { width: "70px", height: "70px", objectFit: "cover", borderRadius: "8px" },
  name:    { fontFamily: "Syne, sans-serif", fontWeight: 700, flex: 1 },
  qBtn:    { background: "#00c89622", border: "1px solid #00c896", color: "#00c896", width: "30px", height: "30px", borderRadius: "6px", cursor: "pointer", fontWeight: 700 },
  del:     { background: "transparent", border: "1px solid #30363d", color: "#8b949e", padding: "0.4rem 0.8rem", borderRadius: "6px", cursor: "pointer" },
  box:     { background: "#161b22", border: "1px solid #30363d", borderRadius: "12px", padding: "1.5rem", marginTop: "1.5rem" },
  input:   { width: "100%", background: "#0d1117", border: "1px solid #30363d", borderRadius: "8px", padding: "0.7rem 1rem", color: "#e6edf3", marginBottom: "0.75rem", fontFamily: "Inter, sans-serif", fontSize: "0.9rem", outline: "none", boxSizing: "border-box" },
  methods: { display: "flex", gap: "1rem", margin: "1rem 0" },
  method:  (active) => ({ flex: 1, padding: "0.75rem", borderRadius: "10px", border: `2px solid ${active ? "#00c896" : "#30363d"}`, background: active ? "#00c89611" : "transparent", color: active ? "#00c896" : "#8b949e", cursor: "pointer", fontWeight: 600, fontSize: "0.9rem", textAlign: "center" }),
  btn:     { width: "100%", background: "#00c896", color: "#0d1117", border: "none", padding: "0.9rem", borderRadius: "10px", fontWeight: 700, fontSize: "1rem", cursor: "pointer", fontFamily: "Syne, sans-serif", marginTop: "1rem" },
  tag:     { display: "inline-block", background: "#00c89622", color: "#00c896", padding: "3px 10px", borderRadius: 20, margin: 4, cursor: "pointer", fontSize: 13, border: "1px solid #00c896" },
  hint:    { color: "#8b949e", fontSize: "0.8rem", margin: "6px 0" },
  overlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal:   { background: "#161b22", border: "1px solid #30363d", borderRadius: 16, padding: 32, width: 340, textAlign: "center", color: "#e6edf3" },
};

export default function CartPage() {
  const { cart, addToCart, removeFromCart, clearCart, cartTotal } = useCart();
const { user } = useAuth(); // ✅ add back
const navigate = useNavigate();

  const [address, setAddress] = useState({ street: "", city: "", state: "", pincode: "", phone: "" });
  const [method,  setMethod]  = useState("COD");
  const [placing, setPlacing] = useState(false);

  const [upiStep, setUpiStep] = useState("");
  const [upiId,   setUpiId]   = useState("");
  const [txnId,   setTxnId]   = useState("");
  const [orderId, setOrderId] = useState(null);

  const handleQty = async (item, delta) => {
    const newQty = item.quantity + delta;
    if (newQty <= 0) await removeFromCart(item.product._id);
    else             await addToCart(item.product._id, newQty);
  };

  const validateAddress = () => {
    if (!address.street || !address.city || !address.pincode || !address.phone) {
      toast.error("Fill all delivery address fields"); return false;
    }
    if (address.phone.length < 10) {
      toast.error("Enter valid 10 digit phone number"); return false;
    }
    return true;
  };

  const buildItems = () => cart.items.map(i => ({
    product:  i.product._id,
    name:     i.product.name,
    image:    i.product.image,
    price:    i.product.price,
    quantity: i.quantity,
  }));

  // ── COD ──────────────────────────────────────
  const placeCOD = async () => {
    if (!validateAddress()) return;
    setPlacing(true);
    try {
     await axios.post("http://localhost:5000/api/orders", {
  items: buildItems(),
  shippingAddress: address,
  totalAmount: cartTotal,
  paymentMethod: "COD",
}, { headers: { Authorization: `Bearer ${user.token}` } }); // ✅ add token
      await clearCart();
      navigate("/order-success");
    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
      toast.error("Order failed");
    }
    setPlacing(false);
  };

  // ── UPI Step 1: Create order → show modal ────
  const startUpiPayment = async () => {
    if (!validateAddress()) return;
    setPlacing(true);
    try {
      const { data: dbOrder } = await axios.post("http://localhost:5000/api/orders", {
  items: buildItems(),
  shippingAddress: address,
  totalAmount: cartTotal,
  paymentMethod: "UPI",
}, { headers: { Authorization: `Bearer ${user.token}` } }); // ✅ add token
      setOrderId(dbOrder._id);
      setUpiStep("upi");
    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
      toast.error("Order creation failed");
    }
    setPlacing(false);
  };

  // ── UPI Step 2: Verify transaction ───────────
  const verifyUpiPayment = async () => {
    if (txnId.trim().length < 12) {
      toast.error("Enter valid 12-digit Transaction ID"); return;
    }
    setPlacing(true);
    try {
      const { data } = await axios.post("http://localhost:5000/api/payment/upi/verify", {
  transactionId: txnId,
  upiId,
  amount: cartTotal,
  orderId,
}, { headers: { Authorization: `Bearer ${user.token}` } }); // ✅ add token
      if (data.success) {
        await clearCart();
        setUpiStep("");
        navigate("/order-success");
      }
    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
      toast.error("Payment verification failed");
    }
    setPlacing(false);
  };

  if (!cart.items.length)
    return (
      <div style={{ ...s.page, textAlign: "center", paddingTop: "5rem", color: "#8b949e" }}>
        Your cart is empty 🛒
      </div>
    );

  return (
    <div style={s.page}>
      <div style={s.title}>Your Cart</div>

      {cart.items.map(item => (
        <div key={item.product._id} style={s.item}>
          <img src={item.product.image} alt={item.product.name} style={s.img}
            onError={e => e.target.src = "https://placehold.co/70x70/0d1117/00c896?text=🛒"} />
          <div style={s.name}>
            {item.product.name}
            <br />
            <span style={{ color: "#8b949e", fontWeight: 400, fontSize: "0.85rem" }}>
              {item.product.unit}
            </span>
          </div>
          <span style={{ color: "#00c896", fontWeight: 700 }}>
            ₹{item.product.price * item.quantity}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <button style={s.qBtn} onClick={() => handleQty(item, -1)}>−</button>
            <span>{item.quantity}</span>
            <button style={s.qBtn} onClick={() => handleQty(item, +1)}>+</button>
          </div>
          <button style={s.del} onClick={() => removeFromCart(item.product._id)}>✕</button>
        </div>
      ))}

      <div style={s.box}>
        <div style={{ fontWeight: 700, marginBottom: "1rem" }}>Delivery Address</div>
        {["street", "city", "state", "pincode", "phone"].map(f => (
          <input key={f} style={s.input}
            placeholder={f === "phone" ? "Phone Number" : f.charAt(0).toUpperCase() + f.slice(1)}
            value={address[f]}
            onChange={e => setAddress({ ...address, [f]: e.target.value })} />
        ))}

        <div style={{ fontWeight: 700, marginBottom: "0.5rem" }}>Payment Method</div>
        <div style={s.methods}>
          <div style={s.method(method === "COD")} onClick={() => setMethod("COD")}>
            💵 Cash on Delivery
          </div>
          <div style={s.method(method === "UPI")} onClick={() => setMethod("UPI")}>
            📱 Pay via UPI
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1.1rem", marginTop: "0.5rem" }}>
          <span>Total</span>
          <span style={{ color: "#00c896" }}>₹{cartTotal}</span>
        </div>

        <button style={s.btn} disabled={placing}
          onClick={method === "COD" ? placeCOD : startUpiPayment}>
          {placing ? "Processing..." : method === "COD" ? "Place Order (COD)" : `Pay ₹${cartTotal} via UPI`}
        </button>
      </div>

      {/* UPI Modal Step 1 — Enter UPI ID */}
      {upiStep === "upi" && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <h3 style={{ color: "#00c896" }}>💳 Enter UPI ID</h3>
            <p style={s.hint}>Amount: <b style={{ color: "#00c896" }}>₹{cartTotal}</b></p>
            <input style={{ ...s.input, marginTop: 12 }}
              placeholder="yourname@upi"
              value={upiId}
              onChange={e => setUpiId(e.target.value)} />
            <p style={s.hint}>💡 Tap a test UPI ID:</p>
            {["success@upi", "test@paytm", "demo@gpay"].map(id => (
              <span key={id} style={s.tag} onClick={() => setUpiId(id)}>{id}</span>
            ))}
            <button style={{ ...s.btn, marginTop: 16 }} onClick={() => {
              if (!upiId) { toast.error("Enter UPI ID"); return; }
              setUpiStep("qr");
            }}>
              Proceed to QR →
            </button>
            <button onClick={() => setUpiStep("")}
              style={{ marginTop: 8, background: "none", border: "none", color: "#8b949e", cursor: "pointer", width: "100%" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* UPI Modal Step 2 — QR + Txn ID */}
      {upiStep === "qr" && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <h3 style={{ color: "#00c896" }}>📱 Scan & Pay</h3>
            <p style={s.hint}>
              Pay <b style={{ color: "#00c896" }}>₹{cartTotal}</b> to <b>kmart@upi</b>
            </p>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=kmart@upi%26pn=KMart%26am=${cartTotal}%26cu=INR`}
              alt="UPI QR"
              style={{ borderRadius: 12, border: "3px solid #00c896", display: "block", margin: "12px auto" }}
            />
            <input style={{ ...s.input, marginTop: 8 }}
              placeholder="Enter 12-digit Transaction ID"
              value={txnId}
              onChange={e => setTxnId(e.target.value)}
              maxLength={20} />
            <p style={s.hint}>🧪 Testing? Use: <b>123456789012</b></p>
            <button style={s.btn} onClick={verifyUpiPayment} disabled={placing}>
              {placing ? "Verifying..." : "✅ Confirm Payment"}
            </button>
            <button onClick={() => setUpiStep("upi")}
              style={{ marginTop: 8, background: "none", border: "none", color: "#8b949e", cursor: "pointer", width: "100%" }}>
              ← Back
            </button>
          </div>
        </div>
      )}
    </div>
  );
}