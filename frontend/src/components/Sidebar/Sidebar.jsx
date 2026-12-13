import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import {
  MdDashboard, MdVideocam, MdPsychology, MdWarning,
  MdAssessment, MdPeople, MdDirectionsCar, MdSettings,
  MdShield, MdChevronLeft, MdChevronRight, MdLogout
} from 'react-icons/md';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', icon: MdDashboard, label: 'Dashboard' },
  { path: '/live-monitoring', icon: MdVideocam, label: 'Live Monitoring' },
  { path: '/ai-analysis', icon: MdPsychology, label: 'AI Analysis' },
  { path: '/alerts', icon: MdWarning, label: 'Alerts' },
  { path: '/reports', icon: MdAssessment, label: 'Reports' },
  { path: '/drivers', icon: MdPeople, label: 'Drivers' },
  { path: '/vehicles', icon: MdDirectionsCar, label: 'Vehicles' },
  { path: '/settings', icon: MdSettings, label: 'Settings' },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <MdShield className="logo-icon" />
          {sidebarOpen && <span className="logo-text">SafeDrive <span>AI</span></span>}
        </div>
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          {sidebarOpen ? <MdChevronLeft /> : <MdChevronRight />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink key={path} to={path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Icon className="nav-icon" />
            {sidebarOpen && <span className="nav-label">{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        {sidebarOpen && (
          <div className="user-info">
            <div className="user-avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
            <div className="user-details">
              <p className="user-name">{user?.name || 'Admin'}</p>
              <p className="user-role">{user?.role || 'Administrator'}</p>
            </div>
          </div>
        )}
        <button className="logout-btn" onClick={handleLogout} title="Logout">
          <MdLogout />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
