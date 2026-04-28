import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });

  useEffect(() => {
    if (user) fetchCart();
    else      setCart({ items: [] });
  }, [user]);

  const fetchCart = async () => {
    try {
      const { data } = await axios.get("/api/cart");
      setCart(data);
    } catch {}
  };

  const addToCart = async (productId, quantity = 1) => {
    const { data } = await axios.post("/api/cart", { productId, quantity });
    setCart(data);
  };

  const removeFromCart = async (productId) => {
    const { data } = await axios.delete(`/api/cart/${productId}`);
    setCart(data);
  };

  const clearCart = async () => {
    await axios.delete("/api/cart/clear");
    setCart({ items: [] });
  };

  const cartCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.items.reduce((sum, i) => sum + i.quantity * (i.product?.price || 0), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, cartCount, cartTotal, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}