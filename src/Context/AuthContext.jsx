import { createContext, useContext, useState } from "react";
import API from "../axios";
import { clearAuth, getStoredToken, getStoredUser, saveAuth } from "../utils/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // getStoredToken() returns null when the saved token has expired
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => (getStoredToken() ? getStoredUser() : null));

  const applyAuthResponse = (data) => {
    const loggedInUser = { name: data.name, email: data.email, role: data.role };
    saveAuth(data.token, loggedInUser);
    setToken(data.token);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const login = async (email, password) => {
    const { data } = await API.post("/api/auth/login", { email, password });
    return applyAuthResponse(data);
  };

  const register = async (name, email, password) => {
    const { data } = await API.post("/api/auth/register", { name, email, password });
    return applyAuthResponse(data);
  };

  const logout = () => {
    clearAuth();
    localStorage.removeItem("cart"); // do not leave one user's cart for the next user
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    isAdmin: user?.role === "ADMIN",
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;