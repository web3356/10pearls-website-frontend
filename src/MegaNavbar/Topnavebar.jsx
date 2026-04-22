import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Images/10Pearsl logo.png";
import { FaSearch } from "react-icons/fa";
import "../App.css";

function Topnavebar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark py-2 px-4"
      style={{
        height: "13vh",
        backgroundColor: "black",
        position: "fixed",   // 👈 Fix navbar
        top: 0,              // top pe chipkao
        left: 0,
        width: "100%",       // pura width le
        zIndex: 1000,        // content ke upar rahe
      }}
    >
      {/* Logo */}
      <Link className="navbar-brand fw-bold" to="/">
        <img
          src={logo}
          alt="Logo"
          style={{
            height: "115px",
            width: "auto",
            maxHeight: "140px",
            filter: "brightness(0) invert(1)",
            marginLeft: "1rem",
          }}
        />
      </Link>

      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul
          className="navbar-nav ms-auto mb-2 mb-lg-0"
          style={{
            marginRight: "5rem",
            display: "flex",
            gap: "30px",
            fontSize: "17px",
          }}
        >
          <li className="nav-item">
            <Link className="nav-link nav-link-hover" to="/company">
              Company
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link nav-link-hover" to="/services">
              Services
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link nav-link-hover" to="/platforms">
              Platforms
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link nav-link-hover" to="/industries">
              Industries
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link nav-link-hover" to="/insights">
              Insights
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link nav-link-hover" to="/careers">
              Careers
            </Link>
          </li>
          <li className="nav-item">
            <button
              style={{
                backgroundColor: "white",
                color: "black",
                border: "none",
              }}
            >
              <Link className="btn btn-outline-white me-2" to="/contact">
                Contact
              </Link>
            </button>
          </li>
          <li className="nav-item mt-2">
            <FaSearch
              style={{
                height: "20px",
                width: "auto",
                maxHeight: "80px",
                filter: "brightness(0) invert(1)",
                marginLeft: "40px",
              }}
            />
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Topnavebar;
