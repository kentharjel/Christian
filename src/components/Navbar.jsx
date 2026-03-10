import React from 'react';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-warning fixed-top py-3 shadow-lg">
      <div className="container">
        {/* Logo */}
        <a className="navbar-brand fw-black italic tracking-tighter fs-3" href="/">
          GARAGE<span className="text-warning">.</span>
        </a>

        {/* Hamburger Menu */}
        <button 
          className="navbar-toggler border-0 shadow-none" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#garageNavbar" 
          aria-controls="garageNavbar" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="garageNavbar">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-semibold text-uppercase small">
            <li className="nav-item">
              <a className="nav-link px-3" href="/engines">Engines</a>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3" href="/exhaust">Exhaust</a>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3" href="/tires">Tires & Wheels</a>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3" href="/lighting">Lighting</a>
            </li>
          </ul>

          {/* Authentication Section */}
          <div className="d-flex align-items-center gap-2">
            <a href="/login" className="btn btn-link text-light text-decoration-none fw-bold small uppercase">
              Login
            </a>
            <a href="/register" className="btn btn-warning btn-sm px-4 fw-bold text-uppercase">
              Register
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;