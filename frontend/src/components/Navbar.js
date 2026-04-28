import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const s = {
  nav:     { background: "#161b22", borderBottom: "1px solid #30363d", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px", position: "sticky", top: 0, zIndex: 100 },
  logo:    { fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#00c896", textDecoration: "none" },
  links:   { display: "flex", alignItems: "center", gap: "1.5rem" },
  link:    { color: "#8b949e", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 },
  btn:     { background: "#00c896", color: "#0d1117", border: "none", padding: "0.5rem 1.2rem", borderRadius: "8px", fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif" },
  badge:   { background: "#00c896", color: "#0d1117", borderRadius: "50%", padding: "0 6px", fontSize: "0.75rem", fontWeight: 700, marginLeft: "4px" },
  adminBtn:{ background: "#a78bfa22", color: "#a78bfa", border: "1px solid #a78bfa", padding: "0.4rem 1rem", borderRadius: "8px", fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: "0.85rem", textDecoration: "none" },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount }    = useCart();
  const navigate         = useNavigate();

  return (
    <nav style={s.nav}>
      <Link to="/" style={s.logo}>⚡ QuickMart</Link>
      <div style={s.links}>
        <Link to="/products" style={s.link}>Shop</Link>
        {user && (
          <>
            <Link to="/cart" style={s.link}>
              🛒 Cart {cartCount > 0 && <span style={s.badge}>{cartCount}</span>}
            </Link>
            <Link to="/orders" style={s.link}>My Orders</Link>
            {user.role === "admin" && <Link to="/admin" style={s.adminBtn}>⚙ Admin</Link>}
          </>
        )}
        {user
          ? <button style={s.btn} onClick={() => { logout(); navigate("/"); }}>Logout</button>
          : <Link to="/login"><button style={s.btn}>Login</button></Link>
        }
      </div>
    </nav>
  );
}