import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { AppProvider } from "./Context/Context";
import './App.css';
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Product from "./components/Product";
import SearchResults from "./components/SearchResults";
import Login from "./components/Login";
import Register from "./components/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import AddProduct from "./components/AddProduct";
import UpdateProduct from "./components/UpdateProduct";
import AskAi from "./components/AskAI";
import Order from "./components/Order";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ToastContainer autoClose={2000} hideProgressBar={true} />
        <Navbar />
        <div className="min-vh-100 bg-light">
          <Routes>
            {/* public */}
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/search-results" element={<SearchResults />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* any logged-in user */}
            <Route
              path="/askai"
              element={
                <ProtectedRoute>
                  <AskAi />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Order />
                </ProtectedRoute>
              }
            />

            {/* admin only */}
            <Route
              path="/add_product"
              element={
                <ProtectedRoute adminOnly>
                  <AddProduct />
                </ProtectedRoute>
              }
            />
            <Route
              path="/product/update/:id"
              element={
                <ProtectedRoute adminOnly>
                  <UpdateProduct />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;