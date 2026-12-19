import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import API from "../axios";
import AppContext from "../Context/Context";
import { useAuth } from "../Context/AuthContext";

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cart } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [input, setInput] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const navbarRef = useRef(null);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // the search box is not shown on the login and register pages
  const hideSearch = location.pathname === "/login" || location.pathname === "/register";

  // close the mobile menu when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsNavCollapsed(true);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // hide the "no products / search failed" message after a few seconds
  useEffect(() => {
    if (!searchMessage) return;
    const timer = setTimeout(() => setSearchMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [searchMessage]);

  const closeMenu = () => setIsNavCollapsed(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const keyword = input.trim();
    if (keyword === "") return;

    setSearchMessage("");
    setIsLoading(true);
    closeMenu();

    try {
      const response = await API.get("/api/products/search", {
        params: { keyword },
      });

      if (response.data.length === 0) {
        setSearchMessage("No products found matching your search.");
      } else {
        navigate("/search-results", { state: { searchData: response.data } });
      }
    } catch (error) {
      // a failed request is not the same as "no products found", so show which one it is
      console.error("Search failed:", error.response?.status, error.response?.data || error.message);
      setSearchMessage(`Search failed (${error.response?.status || "network error"}). Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    // full reload so the in-memory cart and all state start clean
    window.location.assign("/login");
  };

  return (
    // <nav className="navbar navbar-expand-lg fixed-top bg-white shadow-sm" ref={navbarRef}>
    //   <div className="container-fluid">
    //     <Link className="navbar-brand" to="/" onClick={closeMenu}>
    //       Telusko
    //     </Link>

    //     <button
    //       className="navbar-toggler"
    //       type="button"
    //       onClick={() => setIsNavCollapsed(!isNavCollapsed)}
    //       aria-controls="navbarSupportedContent"
    //       aria-expanded={!isNavCollapsed}
    //       aria-label="Toggle navigation"
    //     >
    //       <span className="navbar-toggler-icon"></span>
    //     </button>

    //     <div
    //       className={`${isNavCollapsed ? "collapse" : ""} navbar-collapse`}
    //       id="navbarSupportedContent"
    //     >
    //       <ul className="navbar-nav me-auto mb-2 mb-lg-0">
    //         <li className="nav-item">
    //           <NavLink end className="nav-link" to="/" onClick={closeMenu}>
    //             Home
    //           </NavLink>
    //         </li>

    //         {/* admin only */}
    //         {isAdmin && (
    //           <li className="nav-item">
    //             <NavLink className="nav-link" to="/add_product" onClick={closeMenu}>
    //               Add Product
    //             </NavLink>
    //           </li>
    //         )}

    //         <li className="nav-item">
    //           <NavLink className="nav-link" to="/askai" onClick={closeMenu}>
    //             Ask AI
    //           </NavLink>
    //         </li>

    //         {isAuthenticated && (
    //           <li className="nav-item">
    //             <NavLink className="nav-link" to="/orders" onClick={closeMenu}>
    //               {isAdmin ? "All Orders" : "My Orders"}
    //             </NavLink>
    //           </li>
    //         )}
    //       </ul>

    //       <div className="d-flex align-items-center flex-wrap">
    //         {/* only logged-in users have a cart */}
    //         {isAuthenticated && (
    //           <Link to="/cart" className="nav-link text-dark me-3" onClick={closeMenu}>
    //             <i className="bi bi-cart me-1"></i>
    //             Cart
    //             {cartCount > 0 && (
    //               <span className="badge rounded-pill bg-primary ms-1">{cartCount}</span>
    //             )}
    //           </Link>
    //         )}

    //         {!hideSearch && (
    //           <form className="d-flex" role="search" onSubmit={handleSubmit} id="searchForm">
    //             <input
    //               className="form-control me-2"
    //               type="search"
    //               placeholder="type to search"
    //               aria-label="Search"
    //               value={input}
    //               onChange={(e) => setInput(e.target.value)}
    //             />
    //             {isLoading ? (
    //               <button className="btn btn-outline-success" type="button" disabled>
    //                 <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
    //                 <span className="visually-hidden">Loading...</span>
    //               </button>
    //             ) : (
    //               <button className="btn btn-outline-success" type="submit">
    //                 Search
    //               </button>
    //             )}
    //           </form>
    //         )}

    //         {isAuthenticated ? (
    //           <div className="d-flex align-items-center ms-3">
    //             <span className="me-2 small">
    //               Hi, {user.name}
    //               {isAdmin && <span className="badge bg-danger ms-1">Admin</span>}
    //             </span>
    //             <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>
    //               Logout
    //             </button>
    //           </div>
    //         ) : (
    //           <div className="d-flex gap-2 ms-3">
    //             <Link className="btn btn-outline-primary btn-sm" to="/login" onClick={closeMenu}>
    //               Login
    //             </Link>
    //             <Link className="btn btn-primary btn-sm" to="/register" onClick={closeMenu}>
    //               Register
    //             </Link>
    //           </div>
    //         )}

    //         {searchMessage && (
    //           <div className="alert alert-warning position-absolute mt-2" style={{ top: "100%", zIndex: 1000 }}>
    //             {searchMessage}
    //           </div>
    //         )}
    //       </div>
    //     </div>
    //   </div>
    // </nav>



<nav className="navbar navbar-expand-lg fixed-top telusko-navbar" ref={navbarRef}>
  <div className="container-fluid px-lg-5">

    {/* Brand */}
    <Link className="navbar-brand telusko-brand" to="/" onClick={closeMenu}>
      <span className="telusko-logo">
        <i className="bi bi-bag-heart-fill"></i>
      </span>
      ShopLivo<span className="brand-dot">.</span>
    </Link>

    {/* Mobile Toggle */}
    <button
      className="navbar-toggler border-0 shadow-none"
      type="button"
      onClick={() => setIsNavCollapsed(!isNavCollapsed)}
      aria-controls="navbarSupportedContent"
      aria-expanded={!isNavCollapsed}
      aria-label="Toggle navigation"
    >
      <i className="bi bi-list fs-2"></i>
    </button>

    <div
      className={`${isNavCollapsed ? "collapse" : ""} navbar-collapse`}
      id="navbarSupportedContent"
    >

      {/* Navigation Links */}
      <ul className="navbar-nav mx-auto gap-lg-2">

        <li className="nav-item">
          <NavLink end className="nav-link telusko-link" to="/" onClick={closeMenu}>
            <i className="bi bi-house-door me-1"></i>
            Home
          </NavLink>
        </li>

        {isAdmin && (
          <li className="nav-item">
            <NavLink className="nav-link telusko-link" to="/add_product" onClick={closeMenu}>
              <i className="bi bi-plus-circle me-1"></i>
              Add Product
            </NavLink>
          </li>
        )}

        <li className="nav-item">
          <NavLink className="nav-link telusko-link" to="/askai" onClick={closeMenu}>
            <i className="bi bi-stars me-1"></i>
            Ask AI
          </NavLink>
        </li>

        {isAuthenticated && (
          <li className="nav-item">
            <NavLink className="nav-link telusko-link" to="/orders" onClick={closeMenu}>
              <i className="bi bi-box-seam me-1"></i>
              {isAdmin ? "All Orders" : "My Orders"}
            </NavLink>
          </li>
        )}

      </ul>

      {/* Right Side Actions */}
      <div className="telusko-actions">

        {/* Search */}
        {!hideSearch && (
          <form className="telusko-search" role="search" onSubmit={handleSubmit} id="searchForm">
            <i className="bi bi-search"></i>

            <input
              type="search"
              placeholder="Search products..."
              aria-label="Search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button type="submit" disabled={isLoading}>
              {isLoading ? (
                <span className="spinner-border spinner-border-sm"></span>
              ) : (
                "Search"
              )}
            </button>
          </form>
        )}

        {/* Cart - Authenticated Users Only */}
        {isAuthenticated && (
          <Link to="/cart" className="telusko-cart" onClick={closeMenu}>
            <i className="bi bi-cart3"></i>
            <span>Cart</span>

            {cartCount > 0 && (
              <span className="telusko-cart-count">{cartCount}</span>
            )}
          </Link>
        )}

        {/* User Authentication */}
        {isAuthenticated ? (
          <div className="telusko-user">

            <span className="telusko-greeting">
              <i className="bi bi-person-circle me-1"></i>
              Hi, {user.name}
            </span>

            {isAdmin && (
              <span className="telusko-admin">Admin</span>
            )}

            <button className="telusko-logout" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-1"></i>
              Logout
            </button>

          </div>
        ) : (
          <div className="telusko-auth">

            <Link to="/login" className="telusko-login" onClick={closeMenu}>
              Login
            </Link>

            <Link to="/register" className="telusko-register" onClick={closeMenu}>
              Get Started
              <i className="bi bi-arrow-right ms-1"></i>
            </Link>

          </div>
        )}

      </div>

      {/* Search Message */}
      {searchMessage && (
        <div
          className="alert alert-warning position-absolute mt-2"
          style={{ top: "100%", right: "20px", zIndex: 1000 }}
        >
          {searchMessage}
        </div>
      )}

    </div>
  </div>
</nav>

  );
};

export default Navbar;