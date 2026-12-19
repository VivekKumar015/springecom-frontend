import { createContext, useContext, useEffect, useState } from "react";
import API from "../axios";
import { clearAuth, getStoredToken, getStoredUser, saveAuth } from "../utils/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // getStoredToken() returns null when the saved token has expired
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => (getStoredToken() ? getStoredUser() : null));

  // Keep the screen in step with what is really stored. This fixes:
  // - Back button after logout showing a page that was kept in the browser's memory
  // - logging out (or in) in another tab
  // - a token that expired while the tab was open
  useEffect(() => {
    const syncWithStorage = () => {
      const storedToken = getStoredToken(); // null when missing or expired
      const storedUser = storedToken ? getStoredUser() : null;

      setToken(storedToken);
      setUser((previous) =>
        JSON.stringify(previous) === JSON.stringify(storedUser) ? previous : storedUser
      );
    };

    const handlePageShow = (event) => {
      if (event.persisted) syncWithStorage(); // page restored by Back/Forward
    };

    window.addEventListener("storage", syncWithStorage);
    window.addEventListener("focus", syncWithStorage);
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("storage", syncWithStorage);
      window.removeEventListener("focus", syncWithStorage);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);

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