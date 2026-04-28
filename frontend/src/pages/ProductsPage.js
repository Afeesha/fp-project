import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const categories = ["All","Fruits & Veggies","Dairy","Snacks","Beverages","Bakery","Household"];

const s = {
  page:   { maxWidth: "1100px", margin: "0 auto", padding: "2rem" },
  header: { display: "flex", gap: "1rem", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap" },
  search: { flex: 1, minWidth: "220px", background: "#161b22", border: "1px solid #30363d", borderRadius: "8px", padding: "0.7rem 1rem", color: "#e6edf3", fontSize: "1rem", outline: "none", fontFamily: "Inter, sans-serif" },
  catBtn: (active) => ({ padding: "0.5rem 1rem", borderRadius: "50px", border: `1px solid ${active ? "#00c896" : "#30363d"}`, background: active ? "#00c89622" : "transparent", color: active ? "#00c896" : "#8b949e", cursor: "pointer", fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: "0.85rem" }),
  grid:   { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "1.25rem" },
  empty:  { textAlign: "center", padding: "4rem", color: "#8b949e" },
};

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [params]   = useSearchParams();
  const [category, setCategory] = useState(params.get("category") || "All");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = "/api/products?";
        if (category !== "All") url += `category=${encodeURIComponent(category)}&`;
        if (search)             url += `search=${encodeURIComponent(search)}`;
        const { data } = await axios.get(url);
        setProducts(data);
      } catch { setProducts([]); }
      setLoading(false);
    };
    const timer = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timer);
  }, [category, search]);

  return (
    <div style={s.page}>
      <div style={s.header}>
        <input style={s.search} placeholder="🔍  Search products..." value={search} onChange={e => setSearch(e.target.value)} />
        {categories.map(c => (
          <button key={c} style={s.catBtn(category === c)} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      {loading ? (
        <div style={s.empty}>Loading products...</div>
      ) : products.length === 0 ? (
        <div style={s.empty}>No products found 😕</div>
      ) : (
        <div style={s.grid}>
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}