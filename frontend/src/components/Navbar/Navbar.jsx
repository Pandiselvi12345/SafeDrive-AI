import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { MdMenu, MdNotifications, MdSearch } from 'react-icons/md';
import Notification from '../Notification/Notification';
import './Navbar.css';

export default function Navbar() {
  const { user } = useAuth();
  const { toggleSidebar } = useTheme();
  const [showNotif, setShowNotif] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="menu-btn" onClick={toggleSidebar}><MdMenu /></button>
        <div className="search-box">
          <MdSearch className="search-icon" />
          <input type="text" placeholder="Search drivers, vehicles, alerts..." />
        </div>
      </div>
      <div className="navbar-right">
        <div className="live-indicator">
          <span className="live-dot" />
          <span>LIVE</span>
        </div>
        <button className="icon-btn notif-btn" onClick={() => setShowNotif(!showNotif)}>
          <MdNotifications />
          <span className="notif-badge">3</span>
        </button>
        {showNotif && <Notification onClose={() => setShowNotif(false)} />}
        <button className="user-btn" onClick={() => navigate('/profile')}>
          <div className="nav-avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
          <span className="hide-mobile">{user?.name || 'Admin'}</span>
        </button>
      </div>
    </header>
  );
}
