import React from 'react';
import { MdWarning, MdInfo, MdClose } from 'react-icons/md';
import './Notification.css';

const notifications = [
  { id: 1, type: 'danger', icon: MdWarning, title: 'Drowsiness Detected', msg: 'Driver Ravi Kumar - Vehicle TN01AB1234', time: '2 min ago' },
  { id: 2, type: 'warning', icon: MdWarning, title: 'Phone Usage Alert', msg: 'Driver Priya Singh - Vehicle TN02CD5678', time: '8 min ago' },
  { id: 3, type: 'info', icon: MdInfo, title: 'New Report Ready', msg: 'Weekly safety report generated', time: '1 hr ago' },
];

export default function Notification({ onClose }) {
  return (
    <div className="notif-panel">
      <div className="notif-header">
        <h4>Notifications</h4>
        <button onClick={onClose}><MdClose /></button>
      </div>
      <div className="notif-list">
        {notifications.map(({ id, type, icon: Icon, title, msg, time }) => (
          <div key={id} className={`notif-item ${type}`}>
            <Icon className="notif-icon" />
            <div className="notif-content">
              <p className="notif-title">{title}</p>
              <p className="notif-msg">{msg}</p>
              <p className="notif-time">{time}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="notif-footer">
        <button>View All Alerts</button>
      </div>
    </div>
  );
}
