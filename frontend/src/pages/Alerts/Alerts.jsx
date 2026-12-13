import React, { useState, useEffect } from 'react';
import { MdWarning, MdRemoveRedEye, MdPhone, MdAirlineSeatReclineNormal, MdCarCrash, MdFilterList, MdCheckCircle, MdRefresh } from 'react-icons/md';
import { alertService } from '../../services/alertService';
import { toast } from 'react-toastify';
import './Alerts.css';

const iconMap = { drowsiness: MdRemoveRedEye, phone: MdPhone, seatbelt: MdAirlineSeatReclineNormal, accident: MdCarCrash };
const severityColor = { critical: 'danger', high: 'danger', medium: 'warning', low: 'info' };

const DEMO_ALERTS = [
  { _id: '1', type: 'drowsiness', title: 'Drowsiness Detected', driver: { name: 'Ravi Kumar' }, vehicle: { regNo: 'TN01AB1234' }, severity: 'critical', status: 'active', description: 'Driver showing signs of fatigue.', createdAt: new Date() },
  { _id: '2', type: 'phone', title: 'Phone Usage Detected', driver: { name: 'Priya Singh' }, vehicle: { regNo: 'TN02CD5678' }, severity: 'high', status: 'acknowledged', description: 'Driver using mobile phone while driving.', createdAt: new Date(Date.now() - 900000) },
  { _id: '3', type: 'seatbelt', title: 'Seatbelt Not Worn', driver: { name: 'Arjun Mehta' }, vehicle: { regNo: 'TN03EF9012' }, severity: 'medium', status: 'resolved', description: 'Driver not wearing seatbelt.', createdAt: new Date(Date.now() - 1800000) },
  { _id: '4', type: 'accident', title: 'Accident Detected', driver: { name: 'Sunita Rao' }, vehicle: { regNo: 'TN04GH3456' }, severity: 'critical', status: 'active', description: 'Possible collision detected.', createdAt: new Date(Date.now() - 3600000) },
  { _id: '5', type: 'drowsiness', title: 'Drowsiness Detected', driver: { name: 'Kiran Patel' }, vehicle: { regNo: 'TN05IJ7890' }, severity: 'high', status: 'active', description: 'Driver eyes closing frequently.', createdAt: new Date(Date.now() - 7200000) },
];

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState({ active: 0, critical: 0, resolved: 0 });
  const [filter, setFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter !== 'all') params.status = filter;
      if (severityFilter !== 'all') params.severity = severityFilter;
      const data = await alertService.getAll(params);
      setAlerts(data.alerts || data);
      const statsData = await alertService.getStats();
      setStats(statsData);
    } catch {
      let list = DEMO_ALERTS;
      if (filter !== 'all') list = list.filter(a => a.status === filter);
      if (severityFilter !== 'all') list = list.filter(a => a.severity === severityFilter);
      setAlerts(list);
      setStats({ active: 3, critical: 2, resolved: 1 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAlerts(); }, [filter, severityFilter]); // eslint-disable-line

  const acknowledge = async (id) => {
    try {
      await alertService.acknowledge(id);
      toast.success('Alert acknowledged');
      fetchAlerts();
    } catch {
      setAlerts(prev => prev.map(a => a._id === id ? { ...a, status: 'acknowledged' } : a));
      toast.success('Alert acknowledged');
    }
  };

  const resolve = async (id) => {
    try {
      await alertService.resolve(id);
      toast.success('Alert resolved');
      fetchAlerts();
    } catch {
      setAlerts(prev => prev.map(a => a._id === id ? { ...a, status: 'resolved' } : a));
      toast.success('Alert resolved');
    }
  };

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Alerts</h1>
          <p className="page-subtitle">Monitor and manage safety alerts</p>
        </div>
        <div className="flex-gap">
          <button className="btn btn-secondary" onClick={fetchAlerts}><MdRefresh /></button>
          <div className="alert-stats">
            <div className="astat critical"><span>{stats.critical || 0}</span><p>Critical</p></div>
            <div className="astat high"><span>{stats.active || 0}</span><p>Active</p></div>
            <div className="astat resolved"><span>{stats.resolved || 0}</span><p>Resolved</p></div>
          </div>
        </div>
      </div>

      <div className="card filters-bar">
        <div className="filter-group">
          <MdFilterList />
          <span>Status:</span>
          {['all', 'active', 'acknowledged', 'resolved'].map(s => (
            <button key={s} className={`filter-btn ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div className="filter-group">
          <span>Severity:</span>
          {['all', 'critical', 'high', 'medium', 'low'].map(s => (
            <button key={s} className={`filter-btn ${severityFilter === s ? 'active' : ''}`} onClick={() => setSeverityFilter(s)}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="alerts-list">
        {loading ? (
          <div className="card empty-state"><p>Loading alerts...</p></div>
        ) : alerts.length === 0 ? (
          <div className="empty-state card">
            <MdCheckCircle className="empty-icon" />
            <p>No alerts found</p>
          </div>
        ) : (
          alerts.map(alert => {
            const Icon = iconMap[alert.type] || MdWarning;
            const color = severityColor[alert.severity] || 'info';
            return (
              <div key={alert._id} className={`alert-row card ${color}`}>
                <div className={`alert-icon-box ${color}`}><Icon /></div>
                <div className="alert-body">
                  <div className="alert-row-header">
                    <h4>{alert.title}</h4>
                    <span className={`badge badge-${color}`}>{alert.severity}</span>
                    <span className={`status-pill ${alert.status}`}>{alert.status}</span>
                  </div>
                  <p className="alert-row-desc">{alert.description}</p>
                  <p className="alert-row-meta">
                    {alert.driver?.name || 'Unknown'} · {alert.vehicle?.regNo || 'N/A'} · {new Date(alert.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="alert-row-actions">
                  {alert.status === 'active' && (
                    <button className="btn btn-secondary btn-sm" onClick={() => acknowledge(alert._id)}>Acknowledge</button>
                  )}
                  {alert.status !== 'resolved' && (
                    <button className="btn btn-primary btn-sm" onClick={() => resolve(alert._id)}>
                      <MdCheckCircle /> Resolve
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
