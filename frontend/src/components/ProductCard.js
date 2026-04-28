import React from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const s = {
  card: { background: "#161b22", border: "1px solid #30363d", borderRadius: "12px", overflow: "hidden", transition: "transform 0.2s, border-color 0.2s", cursor: "pointer" },
  img: { width: "100%", height: "180px", objectFit: "cover", background: "#0d1117" },
  body: { padding: "1rem" },
  name: { fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#e6edf3", marginBottom: "0.25rem" },
  unit: { fontSize: "0.8rem", color: "#8b949e", marginBottom: "0.5rem" },
  priceRow: { display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" },
  price: { fontWeight: 700, fontSize: "1.1rem", color: "#00c896" },
  mrp:   { fontSize: "0.85rem", color: "#8b949e", textDecoration: "line-through" },
  discount: { fontSize: "0.75rem", background: "#00c89622", color: "#00c896", padding: "2px 6px", borderRadius: "4px" },
  btn: { width: "100%", background: "#00c896", color: "#0d1117", border: "none", padding: "0.6rem", borderRadius: "8px", fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: "0.9rem" },
};

export default function ProductCard({ product }) {
  const { addToCart }  = useCart();
  const { user }       = useAuth();
  const navigate       = useNavigate();
  const discount       = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAdd = async () => {
    if (!user) { navigate("/login"); return; }
    await addToCart(product._id, 1);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div style={s.card} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = "#00c896"; }}
         onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "#30363d"; }}>
      <img src={product.image} alt={product.name} style={s.img}
           onError={e => { e.target.src = "https://placehold.co/300x180/161b22/00c896?text=🛒"; }} />
      <div style={s.body}>
        <div style={s.name}>{product.name}</div>
        <div style={s.unit}>{product.unit} · {product.brand}</div>
        <div style={s.priceRow}>
          <span style={s.price}>₹{product.price}</span>
          <span style={s.mrp}>₹{product.mrp}</span>
          {discount > 0 && <span style={s.discount}>{discount}% OFF</span>}
        </div>
        <button style={s.btn} onClick={handleAdd}>Add to Cart</button>
      </div>
    </div>
  );
}