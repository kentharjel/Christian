import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './admin/Sidebar';
import DashboardView from './admin/Dashboard';
import UsersView from './admin/Users';
import ReportsView from './admin/Reports';
import SettingsView from './admin/Settings';
/* Import your views here */

function AdminPanel() {
  return (
    <div className="">
      <Sidebar />
      <div 
        className="flex-grow-1" 
        style={{ 
          marginLeft: '280px', 
          paddingTop: '90px', 
          paddingBottom: '80px' 
        }}
      >
        <div>
          <Routes>
            <Route path="/" element={<DashboardView />} />
            <Route path="dashboard" element={<DashboardView />} />
            <Route path="users" element={<UsersView />} />
            <Route path="reports" element={<ReportsView />} />
            <Route path="settings" element={<SettingsView />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;