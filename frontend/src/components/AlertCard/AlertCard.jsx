import React from 'react';
import { MdWarning, MdPhone, MdAirlineSeatReclineNormal, MdSportsMotorsports, MdRemoveRedEye, MdCarCrash } from 'react-icons/md';
import { formatDistanceToNow } from 'date-fns';
import './AlertCard.css';

const iconMap = {
  drowsiness: MdRemoveRedEye,
  phone: MdPhone,
  seatbelt: MdAirlineSeatReclineNormal,
  helmet: MdSportsMotorsports,
  accident: MdCarCrash,
  default: MdWarning,
};

const severityMap = {
  critical: 'danger',
  high: 'danger',
  medium: 'warning',
  low: 'info',
};

export default function AlertCard({ alert, onAcknowledge, onResolve }) {
  const Icon = iconMap[alert.type] || iconMap.default;
  const colorClass = severityMap[alert.severity] || 'info';

  return (
    <div className={`alert-card ${colorClass}`}>
      <div className="alert-card-header">
        <div className={`alert-icon-wrap ${colorClass}`}>
          <Icon />
        </div>
        <div className="alert-meta">
          <h4 className="alert-title">{alert.title}</h4>
          <p className="alert-driver">{alert.driverName} · {alert.vehicleId}</p>
        </div>
        <span className={`badge badge-${colorClass}`}>{alert.severity}</span>
      </div>
      <p className="alert-desc">{alert.description}</p>
      <div className="alert-footer">
        <span className="alert-time">{formatDistanceToNow(new Date(alert.createdAt), { addSuffix: true })}</span>
        <div className="alert-actions">
          {alert.status === 'active' && (
            <button className="btn btn-secondary btn-sm" onClick={() => onAcknowledge(alert._id)}>Acknowledge</button>
          )}
          {alert.status !== 'resolved' && (
            <button className="btn btn-primary btn-sm" onClick={() => onResolve(alert._id)}>Resolve</button>
          )}
        </div>
      </div>
    </div>
  );
}
