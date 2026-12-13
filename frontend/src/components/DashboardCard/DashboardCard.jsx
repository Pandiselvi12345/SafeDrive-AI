import React from 'react';
import './DashboardCard.css';

export default function DashboardCard({ title, value, subtitle, icon: Icon, color = 'primary', trend }) {
  return (
    <div className={`dashboard-card color-${color}`}>
      <div className="dc-header">
        <div className="dc-info">
          <p className="dc-title">{title}</p>
          <h2 className="dc-value">{value}</h2>
          {subtitle && <p className="dc-subtitle">{subtitle}</p>}
        </div>
        <div className={`dc-icon-wrap color-${color}`}>
          <Icon className="dc-icon" />
        </div>
      </div>
      {trend !== undefined && (
        <div className={`dc-trend ${trend >= 0 ? 'up' : 'down'}`}>
          <span>{trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%</span>
          <span className="trend-label">vs last week</span>
        </div>
      )}
    </div>
  );
}
