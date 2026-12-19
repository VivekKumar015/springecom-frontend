import axios from "axios";
import { clearAuth, getStoredToken } from "./utils/auth";

const API_BASE = import.meta.env.VITE_BASE_URL || "http://localhost:8080";

// Only talk to our own backend with the token (relative URL or the backend address)
const isBackendRequest = (config) => {
  const url = config.url || "";
  return !/^https?:\/\//i.test(url) || url.startsWith(API_BASE);
};

// Adds "Authorization: Bearer <token>" to every request to the backend
// and sends the user to /login when the server says the token is not valid.
const attachAuth = (instance) => {
  instance.interceptors.request.use((config) => {
    const token = getStoredToken();
    if (token && isBackendRequest(config)) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error.response?.status;
      const url = error.config?.url || "";
      const isAuthCall = url.includes("/api/auth/");

      if (status === 401 && !isAuthCall) {
        clearAuth();
        if (window.location.pathname !== "/login") {
          window.location.replace("/login");
        }
      }
      return Promise.reject(error);
    }
  );
};

// The shared instance (used by `import axios from "../axios"`)
const API = axios.create({ baseURL: API_BASE });
attachAuth(API);

// Also protect components that still use `import axios from "axios"`
// (AddProduct, UpdateProduct, Cart ...), so none of them can forget the token.
attachAuth(axios);

export default API;