import React from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <div 
      className="bg-dark border-end border-secondary shadow-lg" 
      style={{ 
        width: '280px', 
        position: 'fixed', 
        /* 72px is roughly the height of your fixed navbar */
        top: '72px', 
        /* 60px is roughly the height of your fixed footer */
        bottom: '60px', 
        zIndex: '1040',
        overflowY: 'auto' 
      }}
    >
      <div className="p-4 d-flex flex-column h-100">
        {/* Navigation Label */}
        <p className="text-secondary small fw-bold text-uppercase tracking-widest mb-4">
          Admin Menu
        </p>
        
        <ul className="nav nav-pills flex-column gap-2 mb-auto">
          <li className="nav-item">
            <NavLink 
              to="/admin/dashboard" 
              className={({ isActive }) => `nav-link rounded-0 fw-bold ${isActive ? 'active bg-warning text-dark' : 'text-light hover-warning'}`}
            >
              <i className="bi bi-speedometer2 me-3"></i> Dashboard
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/admin/users" 
              className={({ isActive }) => `nav-link rounded-0 fw-bold ${isActive ? 'active bg-warning text-dark' : 'text-light hover-warning'}`}
            >
              <i className="bi bi-people me-3"></i> Users
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/admin/reports" 
              className={({ isActive }) => `nav-link rounded-0 fw-bold ${isActive ? 'active bg-warning text-dark' : 'text-light hover-warning'}`}
            >
              <i className="bi bi-graph-up-arrow me-3"></i> Reports
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/admin/settings" 
              className={({ isActive }) => `nav-link rounded-0 fw-bold ${isActive ? 'active bg-warning text-dark' : 'text-light hover-warning'}`}
            >
              <i className="bi bi-gear-fill me-3"></i> Settings
            </NavLink>
          </li>
        </ul>

        {/* Bottom Section of Sidebar */}
        <div className="mt-auto pt-4">
          <hr className="border-secondary mb-4" />
          <button className="btn btn-outline-danger btn-sm w-100 rounded-0 text-uppercase fw-bold">
            <i className="bi bi-box-arrow-left me-2"></i> Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;