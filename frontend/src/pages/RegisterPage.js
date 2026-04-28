import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const s = {
  wrap: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" },
  box:  { background: "#161b22", border: "1px solid #30363d", borderRadius: "16px", padding: "2.5rem", width: "100%", maxWidth: "420px" },
  title:{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", color: "#00c896", marginBottom: "0.5rem" },
  sub:  { color: "#8b949e", marginBottom: "2rem", fontSize: "0.9rem" },
  label:{ display: "block", marginBottom: "0.4rem", fontSize: "0.85rem", color: "#8b949e" },
  input:{ width: "100%", background: "#0d1117", border: "1px solid #30363d", borderRadius: "8px", padding: "0.75rem 1rem", color: "#e6edf3", fontSize: "1rem", marginBottom: "1.25rem", outline: "none", fontFamily: "Inter, sans-serif" },
  btn:  { width: "100%", background: "#00c896", color: "#0d1117", border: "none", padding: "0.8rem", borderRadius: "8px", fontWeight: 700, fontSize: "1rem", cursor: "pointer", fontFamily: "Syne, sans-serif" },
  link: { textAlign: "center", marginTop: "1.25rem", fontSize: "0.9rem", color: "#8b949e" },
  a:    { color: "#00c896", textDecoration: "none" },
};

export default function RegisterPage() {
  const [form, setForm]   = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) { toast.error("Fill all fields"); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success("Account created!");
      navigate("/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <div style={s.wrap}>
      <div style={s.box}>
        <div style={s.title}>⚡ QuickMart</div>
        <div style={s.sub}>Create your account</div>
        {["name","email","password"].map(field => (
          <div key={field}>
            <label style={s.label}>{field.charAt(0).toUpperCase()+field.slice(1)}</label>
            <input style={s.input} type={field === "password" ? "password" : field === "email" ? "email" : "text"}
              placeholder={field === "name" ? "John Doe" : field === "email" ? "you@email.com" : "••••••••"}
              value={form[field]} onChange={e => setForm({...form, [field]: e.target.value})} />
          </div>
        ))}
        <button style={s.btn} onClick={handleSubmit} disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>
        <div style={s.link}>
          Already have an account? <Link to="/login" style={s.a}>Sign in</Link>
        </div>
      </div>
    </div>
  );
}