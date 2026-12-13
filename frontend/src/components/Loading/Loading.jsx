import React from 'react';
import { MdShield } from 'react-icons/md';
import './Loading.css';

export default function Loading({ fullScreen = true, message = 'Loading...' }) {
  return (
    <div className={`loading-container ${fullScreen ? 'full-screen' : ''}`}>
      <div className="loading-content">
        <div className="loading-logo">
          <MdShield className="loading-icon" />
          <div className="loading-ring" />
        </div>
        <p className="loading-text">{message}</p>
      </div>
    </div>
  );
}
