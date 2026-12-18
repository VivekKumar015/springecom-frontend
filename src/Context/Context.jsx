import axios from "../axios";
import { useState, useEffect, createContext } from "react";
import { useAuth } from "./AuthContext";

const AppContext = createContext({
  data: [],
  isError: "",
  cart: [],
  addToCart: (product) => {},
  removeFromCart: (productId) => {},
  refreshData: () => {},
  clearCart: () => {},
});

export const AppProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();

  const [data, setData] = useState([]);
  const [isError, setIsError] = useState("");
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);
  const baseUrl = import.meta.env.VITE_BASE_URL;

  // Only logged-in users have a cart. This also empties it when the login expires.
  useEffect(() => {
    if (!isAuthenticated) {
      setCart([]);
    }
  }, [isAuthenticated]);

  // Returns "added", "login" (not logged in) or "stock" (no more units available)
  const addToCart = (product) => {
    if (!isAuthenticated) return "login";

    const available = product.stockQuantity ?? 0;
    const existing = cart.find((item) => item.id === product.id);
    const currentQuantity = existing ? existing.quantity : 0;

    if (currentQuantity >= available) return "stock";

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    return "added";
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const refreshData = async () => {
    try {
      const response = await axios.get(`${baseUrl}/api/products`);
      setData(response.data);
    } catch (error) {
      setIsError(error.message);
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  useEffect(() => {
    refreshData();
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <AppContext.Provider
      value={{ data, isError, cart, addToCart, removeFromCart, refreshData, clearCart }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;