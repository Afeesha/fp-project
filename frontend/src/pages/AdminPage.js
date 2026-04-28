import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const statusOptions = ["Pending","Confirmed","Out for Delivery","Delivered","Cancelled"];
const statusColor   = { Pending:"#f59e0b", Confirmed:"#60a5fa", "Out for Delivery":"#a78bfa", Delivered:"#00c896", Cancelled:"#ef4444" };

const s = {
  page:   { maxWidth: "1100px", margin: "0 auto", padding: "2rem" },
  title:  { fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", marginBottom: "0.5rem" },
  tabs:   { display: "flex", gap: "1rem", marginBottom: "2rem", borderBottom: "1px solid #30363d", paddingBottom: "1rem" },
  tab:    (a) => ({ padding: "0.5rem 1.5rem", borderRadius: "8px", border: "none", background: a ? "#00c896" : "#161b22", color: a ? "#0d1117" : "#8b949e", cursor: "pointer", fontWeight: 600, fontFamily: "Syne, sans-serif" }),
  card:   { background: "#161b22", border: "1px solid #30363d", borderRadius: "12px", padding: "1.25rem", marginBottom: "1rem" },
  row:    { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" },
  select: { background: "#0d1117", border: "1px solid #30363d", color: "#e6edf3", padding: "0.4rem 0.8rem", borderRadius: "6px", cursor: "pointer" },
  input:  { width: "100%", background: "#0d1117", border: "1px solid #30363d", borderRadius: "8px", padding: "0.65rem 1rem", color: "#e6edf3", marginBottom: "0.75rem", fontFamily: "Inter, sans-serif", fontSize: "0.9rem", outline: "none" },
  grid:   { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" },
  btn:    { background: "#00c896", color: "#0d1117", border: "none", padding: "0.75rem 1.5rem", borderRadius: "8px", fontWeight: 700, cursor: "pointer", fontFamily: "Syne, sans-serif", marginTop: "0.5rem" },
  delBtn: { background: "transparent", border: "1px solid #ef4444", color: "#ef4444", padding: "0.4rem 0.8rem", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem" },
  prodCard: { background: "#161b22", border: "1px solid #30363d", borderRadius: "10px", padding: "1rem", display: "flex", gap: "1rem", alignItems: "center", marginBottom: "0.75rem" },
  prodImg:  { width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" },
  badge:  (s) => ({ background: statusColor[s]+"22", color: statusColor[s], padding:"0.2rem 0.7rem", borderRadius:"50px", fontSize:"0.8rem", fontWeight:600 }),
};

const emptyForm = { name:"", description:"", price:"", mrp:"", category:"Fruits & Veggies", unit:"1 pc", brand:"", image:"", stock:"100", isFeatured: false };

export default function AdminPage() {
  const [tab,      setTab]      = useState("orders");
  const [orders,   setOrders]   = useState([]);
  const [products, setProducts] = useState([]);
  const [form,     setForm]     = useState(emptyForm);
  const [imgFile,  setImgFile]  = useState(null);
  const [uploading,setUploading]= useState(false);
  const [saving,   setSaving]   = useState(false);

  useEffect(() => {
    if (tab === "orders")   fetchOrders();
    if (tab === "products" || tab === "add") fetchProducts();
  }, [tab]);

  const fetchOrders   = () => axios.get("/api/orders/all").then(r => setOrders(r.data)).catch(() => {});
  const fetchProducts = () => axios.get("/api/products").then(r => setProducts(r.data)).catch(() => {});

  const updateStatus = async (id, status) => {
    try {
      const { data } = await axios.put(`/api/orders/${id}/status`, { status });
      setOrders(orders.map(o => o._id === id ? data : o));
      toast.success("Status updated");
    } catch { toast.error("Failed"); }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await axios.delete(`/api/products/${id}`);
      setProducts(products.filter(p => p._id !== id));
      toast.success("Product deleted");
    } catch { toast.error("Failed"); }
  };

  const uploadImage = async () => {
    if (!imgFile) return null;
    setUploading(true);
    const fd = new FormData();
    fd.append("image", imgFile);
    try {
      const { data } = await axios.post("/api/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setUploading(false);
      return data.url;
    } catch { setUploading(false); toast.error("Image upload failed"); return null; }
  };

  const addProduct = async () => {
    setSaving(true);
    let imageUrl = form.image;
    if (imgFile) {
      imageUrl = await uploadImage();
      if (!imageUrl) { setSaving(false); return; }
    }
    try {
      await axios.post("/api/products", { ...form, image: imageUrl, price: +form.price, mrp: +form.mrp, stock: +form.stock });
      toast.success("Product added!");
      setForm(emptyForm); setImgFile(null);
      fetchProducts();
    } catch (err) { toast.error(err.response?.data?.message || "Failed"); }
    setSaving(false);
  };

  return (
    <div style={s.page}>
      <div style={s.title}>⚙ Admin Dashboard</div>
      <div style={s.tabs}>
        {[["orders","📦 Orders"],["products","🛍 Products"],["add","➕ Add Product"]].map(([k,l]) => (
          <button key={k} style={s.tab(tab===k)} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {/* ── Orders Tab ── */}
      {tab === "orders" && (
        <div>
          <div style={{ color: "#8b949e", marginBottom: "1rem" }}>{orders.length} total orders</div>
          {orders.map(order => (
            <div key={order._id} style={s.card}>
              <div style={s.row}>
                <div>
                  <span style={{ fontFamily:"Syne,sans-serif", fontWeight:700 }}>#{order._id.slice(-6).toUpperCase()}</span>
                  <span style={{ color:"#8b949e", fontSize:"0.85rem", marginLeft:"1rem" }}>{order.user?.name} · {order.user?.email}</span>
                </div>
                <span style={{ color:"#00c896", fontWeight:700 }}>₹{order.totalAmount}</span>
              </div>
              <div style={{ color:"#8b949e", fontSize:"0.85rem", marginBottom:"0.5rem" }}>
                {order.items.map(i => `${i.name} ×${i.quantity}`).join(", ")}
              </div>
              <div style={s.row}>
                <span style={{ fontSize:"0.8rem", color:"#8b949e" }}>{new Date(order.createdAt).toLocaleString("en-IN")}</span>
                <div style={{ display:"flex", gap:"0.75rem", alignItems:"center" }}>
                  <span style={s.badge(order.status)}>{order.status}</span>
                  <select style={s.select} value={order.status} onChange={e => updateStatus(order._id, e.target.value)}>
                    {statusOptions.map(st => <option key={st} value={st}>{st}</option>)}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Products Tab ── */}
      {tab === "products" && (
        <div>
          <div style={{ color:"#8b949e", marginBottom:"1rem" }}>{products.length} products</div>
          {products.map(p => (
            <div key={p._id} style={s.prodCard}>
              <img src={p.image} alt={p.name} style={s.prodImg} onError={e => e.target.src="https://placehold.co/60x60/0d1117/00c896?text=🛒"} />
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700 }}>{p.name}</div>
                <div style={{ fontSize:"0.85rem", color:"#8b949e" }}>{p.category} · {p.unit} · Stock: {p.stock}</div>
              </div>
              <div style={{ fontWeight:700, color:"#00c896" }}>₹{p.price}</div>
              <button style={s.delBtn} onClick={() => deleteProduct(p._id)}>Delete</button>
            </div>
          ))}
        </div>
      )}

      {/* ── Add Product Tab ── */}
      {tab === "add" && (
        <div style={{ maxWidth:"600px" }}>
          <div style={s.grid}>
            {["name","brand","unit","stock"].map(f => (
              <input key={f} style={s.input} placeholder={f.charAt(0).toUpperCase()+f.slice(1)}
                value={form[f]} onChange={e => setForm({...form,[f]:e.target.value})} />
            ))}
          </div>
          <div style={s.grid}>
            <input style={s.input} placeholder="Price (₹)" type="number" value={form.price} onChange={e => setForm({...form,price:e.target.value})} />
            <input style={s.input} placeholder="MRP (₹)"   type="number" value={form.mrp}   onChange={e => setForm({...form,mrp:e.target.value})} />
          </div>
          <select style={{...s.input, cursor:"pointer"}} value={form.category} onChange={e => setForm({...form,category:e.target.value})}>
            {["Fruits & Veggies","Dairy","Snacks","Beverages","Bakery","Household"].map(c => <option key={c}>{c}</option>)}
          </select>
          <textarea style={{...s.input, height:"80px", resize:"vertical"}} placeholder="Description"
            value={form.description} onChange={e => setForm({...form,description:e.target.value})} />
          <div style={{ color:"#8b949e", fontSize:"0.85rem", marginBottom:"0.5rem" }}>Product Image</div>
          <input style={s.input} placeholder="Image URL (optional if uploading file)"
            value={form.image} onChange={e => setForm({...form,image:e.target.value})} />
          <input type="file" accept="image/*" style={{ color:"#8b949e", marginBottom:"1rem" }}
            onChange={e => setImgFile(e.target.files[0])} />
          <div>
            <label style={{ color:"#8b949e", fontSize:"0.9rem" }}>
              <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({...form,isFeatured:e.target.checked})} style={{ marginRight:"0.5rem" }} />
              Featured Product
            </label>
          </div>
          <button style={s.btn} onClick={addProduct} disabled={saving||uploading}>
            {uploading ? "Uploading Image..." : saving ? "Saving..." : "Add Product"}
          </button>
        </div>
      )}
    </div>
  );
}