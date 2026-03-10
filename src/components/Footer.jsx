import React from 'react';

function Footer() {
  return (
    <footer className="footer mt-auto py-3 bg-dark border-top border-warning fixed-bottom shadow-lg">
      <div className="container">
        <div className="row align-items-center">
          
          {/* Copyright Section */}
          <div className="col-md-4 text-center text-md-start">
            <span className="text-light small fw-bold uppercase tracking-wider">
              © 2026 GARAGE<span className="text-warning">.</span> MOTO PARTS
            </span>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 text-center py-2 py-md-0">
            <ul className="list-inline mb-0">
              <li className="list-inline-item mx-2">
                <a href="#privacy" className="text-secondary text-decoration-none small hover-warning">Privacy</a>
              </li>
              <li className="list-inline-item mx-2">
                <a href="#terms" className="text-secondary text-decoration-none small hover-warning">Terms</a>
              </li>
              <li className="list-inline-item mx-2">
                <a href="#support" className="text-secondary text-decoration-none small hover-warning">Support</a>
              </li>
            </ul>
          </div>

          {/* Social Icons / Status */}
          <div className="col-md-4 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end align-items-center gap-3">
              <span className="badge border border-warning text-warning small px-3 py-2">
                <i className="bi bi-shield-check me-1"></i> SECURE CHECKOUT
              </span>
              <div className="text-light">
                <i className="bi bi-facebook mx-2 cursor-pointer"></i>
                <i className="bi bi-instagram mx-2 cursor-pointer"></i>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;