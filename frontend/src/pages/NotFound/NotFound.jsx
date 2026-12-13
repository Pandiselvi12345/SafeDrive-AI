import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MdShield, MdHome } from 'react-icons/md';
import './NotFound.css';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="notfound">
      <div className="nf-content">
        <MdShield className="nf-icon" />
        <h1 className="nf-code">404</h1>
        <h2 className="nf-title">Page Not Found</h2>
        <p className="nf-desc">The page you're looking for doesn't exist or has been moved.</p>
        <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
          <MdHome /> Back to Dashboard
        </button>
      </div>
    </div>
  );
}
