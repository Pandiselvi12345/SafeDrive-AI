import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdShield } from 'react-icons/md';
import './Splash.css';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const token = localStorage.getItem('safedrive_token');
      navigate(token ? '/dashboard' : '/login');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash">
      <div className="splash-bg">
        <div className="splash-circle c1" />
        <div className="splash-circle c2" />
        <div className="splash-circle c3" />
      </div>
      <div className="splash-content">
        <div className="splash-logo">
          <MdShield className="splash-icon" />
        </div>
        <h1 className="splash-title">SafeDrive <span>AI</span></h1>
        <p className="splash-tagline">Intelligent Driver Safety Monitoring</p>
        <div className="splash-loader">
          <div className="loader-bar" />
        </div>
        <p className="splash-version">v1.0.0 · Powered by AI</p>
      </div>
    </div>
  );
}
