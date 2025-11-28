import React, { useState } from "react";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menu, setMenu] = useState("shop");

  const activeLine = (item) =>
    menu === item ? (
      <div
        style={{
          width: "80%",
          height: "3px",
          background: "#FF4141",
          borderRadius: "10px",
          margin: "0 auto",
        }}
      ></div>
    ) : null;

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 px-4">
      <div className="container-fluid d-flex align-items-center justify-content-between">

        {/* Logo */}
        <div className="d-flex align-items-center gap-2">
          <img src={logo} alt="logo" height="45" />
          <h2 className="m-0 fw-bold" style={{ color: "#171717" }}>
            SHOPPER
          </h2>
        </div>

        {/* MOBILE TOGGLE BUTTON */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* COLLAPSIBLE MENU */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mt-3 mt-lg-0 d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-3 gap-lg-4 fs-5 fw-medium ms-lg-auto">

            <li className="nav-item text-center" onClick={() => setMenu("shop")}>
              <Link className="nav-link text-dark" to="/">Shop</Link>
              {activeLine("shop")}
            </li>

            <li className="nav-item text-center" onClick={() => setMenu("mens")}>
              <Link className="nav-link text-dark" to="/mens">Men</Link>
              {activeLine("mens")}
            </li>

            <li className="nav-item text-center" onClick={() => setMenu("womens")}>
              <Link className="nav-link text-dark" to="/womens">Women</Link>
              {activeLine("womens")}
            </li>

            <li className="nav-item text-center" onClick={() => setMenu("kids")}>
              <Link className="nav-link text-dark" to="/kids">Kids</Link>
              {activeLine("kids")}
            </li>

            {/* LOGIN + CART */}
            <li className="nav-item d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-3 mt-2 mt-lg-0">
              <Link to="/login" className="w-100 w-lg-auto">
                <button className="btn btn-outline-secondary rounded-pill px-4 py-2 fs-5 w-100 w-lg-auto">
                  Login
                </button>
              </Link>

              <div className="position-relative ms-lg-3">
                <Link to="/cart">
                  <img src={cart_icon} alt="cart" height="30" />
                </Link>
                <span
                  className="badge bg-danger rounded-circle position-absolute"
                  style={{
                    top: "-6px",
                    right: "-10px",
                    fontSize: "12px",
                    width: "22px",
                    height: "22px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  0
                </span>
              </div>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
