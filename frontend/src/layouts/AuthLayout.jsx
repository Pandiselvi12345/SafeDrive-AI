import React from 'react';
import { Outlet } from 'react-router-dom';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-bg">
        <div className="auth-bg-circle c1" />
        <div className="auth-bg-circle c2" />
        <div className="auth-bg-circle c3" />
      </div>
      <div className="auth-container">
        <Outlet />
      </div>
    </div>
  );
}
