import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar          from "./components/Navbar";
import ProtectedRoute, { AdminRoute } from "./components/ProtectedRoute";
import HomePage        from "./pages/HomePage";
import ProductsPage    from "./pages/ProductsPage";
import CartPage        from "./pages/CartPage";
import OrdersPage        from "./pages/OrdersPage";
import OrderSuccessPage  from "./pages/OrderSuccessPage";
import LoginPage       from "./pages/LoginPage";
import RegisterPage    from "./pages/RegisterPage";
import AdminPage       from "./pages/AdminPage";
import { Toaster }     from "react-hot-toast";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ style: { background: "#161b22", color: "#e6edf3", border: "1px solid #30363d" } }} />
      <Navbar />
      <Routes>
        <Route path="/"         element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/cart"     element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
        <Route path="/orders"         element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
        <Route path="/order-success"  element={<ProtectedRoute><OrderSuccessPage /></ProtectedRoute>} />
        <Route path="/admin"    element={<AdminRoute><AdminPage /></AdminRoute>} />
      </Routes>
    </BrowserRouter>
  );
}