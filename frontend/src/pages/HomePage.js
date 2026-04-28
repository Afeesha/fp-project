import React from "react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Fruits & Veggies", emoji: "🥦", color: "#22c55e" },
  { name: "Dairy",            emoji: "🥛", color: "#60a5fa" },
  { name: "Snacks",           emoji: "🍿", color: "#f59e0b" },
  { name: "Beverages",        emoji: "🧃", color: "#a78bfa" },
  { name: "Bakery",           emoji: "🍞", color: "#f97316" },
  { name: "Household",        emoji: "🧹", color: "#06b6d4" },
];

const s = {
  hero: { textAlign: "center", padding: "5rem 2rem 3rem", background: "radial-gradient(ellipse at center, #00c89615 0%, transparent 70%)" },
  h1:   { fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.1, marginBottom: "1rem" },
  span: { color: "#00c896" },
  sub:  { fontSize: "1.1rem", color: "#8b949e", marginBottom: "2.5rem", maxWidth: "500px", margin: "0 auto 2.5rem" },
  btn:  { display: "inline-block", background: "#00c896", color: "#0d1117", padding: "0.9rem 2.5rem", borderRadius: "50px", fontWeight: 700, fontSize: "1rem", textDecoration: "none", fontFamily: "Syne, sans-serif" },
  cats: { padding: "3rem 2rem", maxWidth: "1100px", margin: "0 auto" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "1rem", marginTop: "1.5rem" },
  catCard: { background: "#161b22", border: "1px solid #30363d", borderRadius: "12px", padding: "1.5rem 1rem", textAlign: "center", cursor: "pointer", transition: "transform 0.2s", textDecoration: "none" },
  emoji: { fontSize: "2.5rem", marginBottom: "0.5rem" },
  catName: { fontWeight: 600, fontSize: "0.9rem", color: "#e6edf3" },
  sectionTitle: { fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.5rem", color: "#e6edf3" },
};

export default function HomePage() {
  return (
    <div>
      <div style={s.hero}>
        <h1 style={s.h1}>Groceries <span style={s.span}>delivered</span><br />in minutes</h1>
        <p style={s.sub}>Fresh produce, dairy, snacks and more — at your door before you finish your thought.</p>
        <Link to="/products" style={s.btn}>Shop Now →</Link>
      </div>
      <div style={s.cats}>
        <div style={s.sectionTitle}>Shop by Category</div>
        <div style={s.grid}>
          {categories.map(c => (
            <Link to={`/products?category=${c.name}`} key={c.name} style={s.catCard}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={s.emoji}>{c.emoji}</div>
              <div style={{...s.catName, color: c.color}}>{c.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}