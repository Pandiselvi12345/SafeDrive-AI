import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardCard from '../../components/DashboardCard/DashboardCard';
import { AlertTrendChart, SafetyScoreChart, DetectionBarChart } from '../../components/Charts/Charts';
import { MdPeople, MdDirectionsCar, MdWarning, MdShield, MdRemoveRedEye, MdPhone, MdAirlineSeatReclineNormal, MdCarCrash } from 'react-icons/md';
import './Dashboard.css';

const trendData = [
  { date: 'Mon', alerts: 4, score: 82 },
  { date: 'Tue', alerts: 7, score: 75 },
  { date: 'Wed', alerts: 3, score: 88 },
  { date: 'Thu', alerts: 9, score: 70 },
  { date: 'Fri', alerts: 5, score: 84 },
  { date: 'Sat', alerts: 2, score: 91 },
  { date: 'Sun', alerts: 6, score: 78 },
];

const detectionData = [
  { type: 'Drowsiness', count: 23 },
  { type: 'Phone Use', count: 18 },
  { type: 'No Seatbelt', count: 31 },
  { type: 'No Helmet', count: 12 },
  { type: 'Accidents', count: 4 },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [stats, setStats] = useState({ drivers: 0, vehicles: 0, alerts: 0, safetyScore: 0 });
  const [recentAlerts, setRecentAlerts] = useState([]);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { driverService, vehicleService } = await import('../../services/driverService');
        const { alertService } = await import('../../services/alertService');
        const [driverRes, vehicleRes, alertRes, alertsData] = await Promise.all([
          driverService.getStats(),
          vehicleService.getAll(),
          alertService.getStats(),
          alertService.getAll({ status: 'active' }),
        ]);
        setStats({
          drivers: driverRes.total || 0,
          vehicles: vehicleRes.total || 0,
          alerts: alertRes.today || alertRes.active || 0,
          safetyScore: Math.round(driverRes.avgScore) || 84,
        });
        setRecentAlerts((alertsData.alerts || alertsData).slice(0, 4));
      } catch {
        setStats({ drivers: 48, vehicles: 32, alerts: 24, safetyScore: 84 });
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Real-time driver safety overview</p>
        </div>
        <div className="live-time">
          <span className="live-dot-sm" />
          <span>{time.toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="grid-4 mb-24">
        <DashboardCard title="Total Drivers" value={stats.drivers || 48} subtitle="Registered drivers" icon={MdPeople} color="primary" trend={12} />
        <DashboardCard title="Active Vehicles" value={stats.vehicles || 32} subtitle="In fleet" icon={MdDirectionsCar} color="success" trend={8} />
        <DashboardCard title="Alerts Today" value={stats.alerts || 24} subtitle="3 critical" icon={MdWarning} color="danger" trend={-5} />
        <DashboardCard title="Safety Score" value={`${stats.safetyScore || 84}%`} subtitle="Above average" icon={MdShield} color="secondary" trend={3} />
      </div>

      <div className="grid-2 mb-24">
        <div className="card">
          <h3 className="chart-title">Alert Trend (This Week)</h3>
          <AlertTrendChart data={trendData} />
        </div>
        <div className="card">
          <h3 className="chart-title">Safety Score Trend</h3>
          <SafetyScoreChart data={trendData} />
        </div>
      </div>

      <div className="grid-2 mb-24">
        <div className="card">
          <h3 className="chart-title">Detection Breakdown</h3>
          <DetectionBarChart data={detectionData} />
        </div>
        <div className="card">
          <div className="flex-between mb-16">
            <h3 className="chart-title">Recent Alerts</h3>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/alerts')}>View All</button>
          </div>
          <div className="recent-alerts-list">
            {recentAlerts.length > 0 ? recentAlerts.map(alert => (
              <div key={alert._id} className={`recent-alert-item ${alert.severity}`}>
                <div className="ra-dot" />
                <div className="ra-info">
                  <p className="ra-type">{alert.title}</p>
                  <p className="ra-meta">{alert.driver?.name || 'Unknown'} · {alert.vehicle?.regNo || 'N/A'}</p>
                </div>
                <span className="ra-time">{new Date(alert.createdAt).toLocaleTimeString()}</span>
              </div>
            )) : (
              [
                { id: 1, type: 'Drowsiness Detected', driver: 'Ravi Kumar', vehicle: 'TN01AB1234', time: '2 min ago', severity: 'critical' },
                { id: 2, type: 'Phone Usage', driver: 'Priya Singh', vehicle: 'TN02CD5678', time: '15 min ago', severity: 'high' },
                { id: 3, type: 'No Seatbelt', driver: 'Arjun Mehta', vehicle: 'TN03EF9012', time: '32 min ago', severity: 'medium' },
                { id: 4, type: 'Lane Departure', driver: 'Sunita Rao', vehicle: 'TN04GH3456', time: '1 hr ago', severity: 'medium' },
              ].map(alert => (
                <div key={alert.id} className={`recent-alert-item ${alert.severity}`}>
                  <div className="ra-dot" />
                  <div className="ra-info">
                    <p className="ra-type">{alert.type}</p>
                    <p className="ra-meta">{alert.driver} · {alert.vehicle}</p>
                  </div>
                  <span className="ra-time">{alert.time}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="grid-4">
        <div className="stat-mini card"><MdRemoveRedEye className="stat-icon drowsy" /><div><p className="stat-val">23</p><p className="stat-lbl">Drowsiness</p></div></div>
        <div className="stat-mini card"><MdPhone className="stat-icon phone" /><div><p className="stat-val">18</p><p className="stat-lbl">Phone Use</p></div></div>
        <div className="stat-mini card"><MdAirlineSeatReclineNormal className="stat-icon seatbelt" /><div><p className="stat-val">31</p><p className="stat-lbl">No Seatbelt</p></div></div>
        <div className="stat-mini card"><MdCarCrash className="stat-icon accident" /><div><p className="stat-val">4</p><p className="stat-lbl">Accidents</p></div></div>
      </div>
    </div>
  );
}
