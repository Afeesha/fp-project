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

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  // ✅ Strict email validation (fixed)
  const isValidEmail = (email) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  const handleSubmit = async () => {
    if (!form.email || !form.password) {
      toast.error("Fill all fields");
      return;
    }

    // ✅ Now correctly rejects invalid emails like hari@.com
    if (!isValidEmail(form.email)) {
      toast.error("Enter a valid email address");
      return;
    }

    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back!");
      navigate("/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.wrap}>
      <div style={s.box}>
        <div style={s.title}>⚡ QuickMart</div>
        <div style={s.sub}>Sign in to your account</div>

        <label style={s.label}>Email</label>
        <input
          style={s.input}
          type="email"
          placeholder="you@email.com"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <label style={s.label}>Password</label>
        <input
          style={s.input}
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          onKeyDown={e => e.key === "Enter" && handleSubmit()}
        />

        <button style={s.btn} onClick={handleSubmit} disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <div style={s.link}>
          New here? <Link to="/register" style={s.a}>Create account</Link>
        </div>
      </div>
    </div>
  );
}