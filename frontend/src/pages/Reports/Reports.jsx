import React, { useState, useEffect } from 'react';
import {
  MdAssessment, MdDownload, MdAdd, MdCalendarToday,
  MdRefresh, MdDelete, MdVisibility, MdClose,
  MdWarning, MdPeople, MdShield, MdBarChart
} from 'react-icons/md';
import { reportService } from '../../services/reportService';
import { toast } from 'react-toastify';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './Reports.css';

const DEMO_REPORTS = [
  {
    _id: '1', title: 'Weekly Safety Report', type: 'weekly', createdAt: '2026-07-01', status: 'ready',
    totalAlerts: 42, safetyScore: 84, totalDrivers: 5,
    alertBreakdown: { drowsiness: 15, phone: 12, seatbelt: 10, accident: 5 },
    severityBreakdown: { critical: 8, high: 14, medium: 15, low: 5 },
    driverStats: [
      { _id: '1', name: 'Ravi Kumar', license: 'TN1234567890', safetyScore: 72, totalAlerts: 8, criticalAlerts: 2, status: 'active' },
      { _id: '2', name: 'Priya Singh', license: 'TN2345678901', safetyScore: 88, totalAlerts: 3, criticalAlerts: 0, status: 'active' },
      { _id: '3', name: 'Arjun Mehta', license: 'TN3456789012', safetyScore: 65, totalAlerts: 12, criticalAlerts: 4, status: 'inactive' },
      { _id: '4', name: 'Sunita Rao', license: 'TN4567890123', safetyScore: 91, totalAlerts: 1, criticalAlerts: 0, status: 'active' },
      { _id: '5', name: 'Kiran Patel', license: 'TN5678901234', safetyScore: 78, totalAlerts: 5, criticalAlerts: 1, status: 'active' },
    ],
  },
  {
    _id: '2', title: 'Monthly Driver Analysis', type: 'monthly', createdAt: '2026-06-30', status: 'ready',
    totalAlerts: 187, safetyScore: 79, totalDrivers: 5,
    alertBreakdown: { drowsiness: 60, phone: 45, seatbelt: 55, accident: 12, helmet: 15 },
    severityBreakdown: { critical: 30, high: 60, medium: 70, low: 27 },
    driverStats: [
      { _id: '3', name: 'Arjun Mehta', license: 'TN3456789012', safetyScore: 65, totalAlerts: 55, criticalAlerts: 12, status: 'inactive' },
      { _id: '1', name: 'Ravi Kumar', license: 'TN1234567890', safetyScore: 72, totalAlerts: 42, criticalAlerts: 8, status: 'active' },
      { _id: '5', name: 'Kiran Patel', license: 'TN5678901234', safetyScore: 78, totalAlerts: 38, criticalAlerts: 6, status: 'active' },
      { _id: '2', name: 'Priya Singh', license: 'TN2345678901', safetyScore: 88, totalAlerts: 30, criticalAlerts: 3, status: 'active' },
      { _id: '4', name: 'Sunita Rao', license: 'TN4567890123', safetyScore: 91, totalAlerts: 22, criticalAlerts: 1, status: 'active' },
    ],
  },
];

const PIE_COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'];
const tooltipStyle = { backgroundColor: '#1a2235', border: '1px solid #1e3a5f', borderRadius: '8px', color: '#f1f5f9' };

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [viewReport, setViewReport] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [downloading, setDownloading] = useState(null);
  const [form, setForm] = useState({
    type: 'weekly',
    startDate: new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });

  const fetchReports = async () => {
    setLoading(true);
    try {
      const data = await reportService.getAll();
      setReports(data.reports || data);
    } catch {
      setReports(DEMO_REPORTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReports(); }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setGenerating(true);
    try {
      const data = await reportService.generate(form);
      toast.success('Report generated successfully!');
      setShowModal(false);
      fetchReports();
    } catch {
      const newReport = {
        _id: Date.now().toString(),
        title: `${form.type.charAt(0).toUpperCase() + form.type.slice(1)} Safety Report`,
        type: form.type,
        createdAt: new Date().toISOString(),
        status: 'ready',
        totalAlerts: Math.floor(Math.random() * 50) + 5,
        safetyScore: Math.floor(Math.random() * 25) + 70,
        totalDrivers: 5,
        alertBreakdown: { drowsiness: 8, phone: 6, seatbelt: 9, accident: 3 },
        severityBreakdown: { critical: 4, high: 8, medium: 10, low: 4 },
        driverStats: DEMO_REPORTS[0].driverStats,
      };
      setReports(prev => [newReport, ...prev]);
      toast.success('Report generated!');
      setShowModal(false);
    } finally {
      setGenerating(false);
    }
  };

  const handleDownload = async (report) => {
    setDownloading(report._id);
    try {
      await reportService.download(report._id, report.title);
      toast.success('Report downloaded!');
    } catch {
      // Demo fallback - generate HTML client side
      const driverRows = (report.driverStats || []).map(d =>
        `<tr><td>${d.name}</td><td>${d.license || '-'}</td><td>${d.safetyScore}%</td><td>${d.totalAlerts}</td><td>${d.criticalAlerts}</td><td style="color:${d.status === 'active' ? '#10b981' : '#f59e0b'}">${d.status}</td></tr>`
      ).join('');
      const breakdownRows = Object.entries(report.alertBreakdown || {}).map(([type, count]) =>
        `<tr><td style="text-transform:capitalize">${type}</td><td>${count}</td></tr>`
      ).join('');
      const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${report.title}</title>
<style>body{font-family:Arial,sans-serif;margin:40px;color:#1a1a2e}
.header{background:linear-gradient(135deg,#0a0e1a,#1a2235);color:white;padding:30px;border-radius:12px;margin-bottom:30px}
.header h1{margin:0;font-size:24px;color:#00d4ff}.header p{margin:6px 0 0;color:#94a3b8;font-size:14px}
.stats{display:flex;gap:20px;margin-bottom:30px;flex-wrap:wrap}
.stat-box{flex:1;min-width:140px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:20px;text-align:center}
.stat-box h2{margin:0;font-size:32px;color:#0099cc}.stat-box p{margin:6px 0 0;font-size:13px;color:#64748b}
h3{color:#1a1a2e;border-bottom:2px solid #00d4ff;padding-bottom:8px;margin-top:30px}
table{width:100%;border-collapse:collapse;margin-top:12px;font-size:13px}
th{background:#0a0e1a;color:#00d4ff;padding:10px 12px;text-align:left}
td{padding:9px 12px;border-bottom:1px solid #e2e8f0}
.footer{margin-top:40px;text-align:center;color:#94a3b8;font-size:12px;border-top:1px solid #e2e8f0;padding-top:20px}
</style></head><body>
<div class="header"><h1>🛡️ SafeDrive AI — ${report.title}</h1>
<p>Generated: ${new Date(report.createdAt).toLocaleString()} | Type: ${report.type.toUpperCase()}</p></div>
<div class="stats">
<div class="stat-box"><h2>${report.totalDrivers}</h2><p>Total Drivers</p></div>
<div class="stat-box"><h2>${report.totalAlerts}</h2><p>Total Alerts</p></div>
<div class="stat-box"><h2>${report.safetyScore}%</h2><p>Safety Score</p></div>
<div class="stat-box"><h2>${report.severityBreakdown?.critical || 0}</h2><p>Critical Alerts</p></div>
</div>
<h3>Alert Type Breakdown</h3>
<table><thead><tr><th>Alert Type</th><th>Count</th></tr></thead><tbody>${breakdownRows || '<tr><td colspan="2">No alerts</td></tr>'}</tbody></table>
<h3>Driver Performance</h3>
<table><thead><tr><th>Driver</th><th>License</th><th>Safety Score</th><th>Total Alerts</th><th>Critical</th><th>Status</th></tr></thead>
<tbody>${driverRows || '<tr><td colspan="6">No data</td></tr>'}</tbody></table>
<div class="footer">SafeDrive AI — Intelligent Driver Safety Monitoring | Report ID: ${report._id}</div>
</body></html>`;
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `SafeDrive_${report.type}_report.html`; a.click();
      URL.revokeObjectURL(url);
      toast.success('Report downloaded!');
    } finally {
      setDownloading(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this report?')) return;
    try {
      await reportService.delete(id);
      toast.success('Report deleted');
      fetchReports();
    } catch {
      setReports(prev => prev.filter(r => r._id !== id));
      toast.success('Report deleted');
    }
  };

  const getScoreColor = (score) => score >= 85 ? 'var(--success)' : score >= 70 ? 'var(--warning)' : 'var(--danger)';

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-subtitle">Generate, view and download safety reports</p>
        </div>
        <div className="flex-gap">
          <button className="btn btn-secondary" onClick={fetchReports}><MdRefresh /></button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><MdAdd /> Generate Report</button>
        </div>
      </div>

      <div className="grid-4 mb-24">
        <div className="card report-stat"><MdAssessment className="rs-icon primary" /><div><h3>{reports.length}</h3><p>Total Reports</p></div></div>
        <div className="card report-stat"><MdCalendarToday className="rs-icon success" /><div><h3>{reports.filter(r => new Date(r.createdAt).getMonth() === new Date().getMonth()).length}</h3><p>This Month</p></div></div>
        <div className="card report-stat"><MdDownload className="rs-icon warning" /><div><h3>{reports.filter(r => r.status === 'ready').length}</h3><p>Ready to Download</p></div></div>
        <div className="card report-stat"><MdWarning className="rs-icon danger" /><div><h3>{reports.reduce((s, r) => s + (r.totalAlerts || 0), 0)}</h3><p>Total Alerts Logged</p></div></div>
      </div>

      <div className="card">
        <h3 className="section-title">All Reports</h3>
        {loading ? (
          <div className="loading-row">Loading...</div>
        ) : reports.length === 0 ? (
          <div className="empty-state" style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>
            <MdAssessment style={{ fontSize: '3rem', marginBottom: 8 }} />
            <p>No reports yet. Click "Generate Report" to create one.</p>
          </div>
        ) : (
          <div className="reports-table">
            <div className="table-header">
              <span>Report Name</span><span>Type</span><span>Date</span>
              <span>Alerts</span><span>Safety Score</span><span>Status</span><span>Actions</span>
            </div>
            {reports.map(report => (
              <div key={report._id} className="table-row">
                <span className="report-name">{report.title}</span>
                <span><span className={`type-badge ${report.type}`}>{report.type}</span></span>
                <span className="text-muted">{new Date(report.createdAt).toLocaleDateString()}</span>
                <span style={{ color: report.totalAlerts > 50 ? 'var(--danger)' : 'var(--text-primary)', fontWeight: 600 }}>{report.totalAlerts ?? '-'}</span>
                <span style={{ color: getScoreColor(report.safetyScore), fontWeight: 700 }}>{report.safetyScore ? `${report.safetyScore}%` : '-'}</span>
                <span><span className={`status-pill ${report.status}`}>{report.status}</span></span>
                <div className="flex-gap">
                  <button className="btn btn-secondary btn-sm" onClick={() => setViewReport(report)} title="View Details">
                    <MdVisibility /> View
                  </button>
                  {report.status === 'ready' && (
                    <button className="btn btn-primary btn-sm" onClick={() => handleDownload(report)} disabled={downloading === report._id}>
                      <MdDownload /> {downloading === report._id ? '...' : 'Download'}
                    </button>
                  )}
                  <button className="icon-action danger" onClick={() => handleDelete(report._id)} title="Delete"><MdDelete /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Generate Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3>Generate New Report</h3>
            <form onSubmit={handleGenerate} className="modal-form">
              <div>
                <label className="modal-label">Report Type</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  <option value="weekly">Weekly Report</option>
                  <option value="monthly">Monthly Report</option>
                  <option value="quarterly">Quarterly Report</option>
                  <option value="incident">Incident Report</option>
                </select>
              </div>
              <div>
                <label className="modal-label">Start Date</label>
                <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} required />
              </div>
              <div>
                <label className="modal-label">End Date</label>
                <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} required />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={generating}>
                  {generating ? 'Generating...' : 'Generate Report'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Report Detail Modal */}
      {viewReport && (
        <div className="modal-overlay" onClick={() => setViewReport(null)}>
          <div className="report-detail-modal" onClick={e => e.stopPropagation()}>
            <div className="rdm-header">
              <div>
                <h2>{viewReport.title}</h2>
                <p>{new Date(viewReport.createdAt).toLocaleString()} &nbsp;·&nbsp; <span className={`type-badge ${viewReport.type}`}>{viewReport.type}</span></p>
              </div>
              <div className="flex-gap">
                <button className="btn btn-primary btn-sm" onClick={() => handleDownload(viewReport)}>
                  <MdDownload /> Download
                </button>
                <button className="icon-action" onClick={() => setViewReport(null)}><MdClose /></button>
              </div>
            </div>

            {/* Summary Stats */}
            <div className="grid-4 mb-24">
              <div className="card rdm-stat"><MdPeople className="rdm-icon primary" /><div><h3>{viewReport.totalDrivers}</h3><p>Drivers</p></div></div>
              <div className="card rdm-stat"><MdWarning className="rdm-icon danger" /><div><h3>{viewReport.totalAlerts}</h3><p>Total Alerts</p></div></div>
              <div className="card rdm-stat"><MdShield className="rdm-icon success" /><div><h3>{viewReport.safetyScore}%</h3><p>Safety Score</p></div></div>
              <div className="card rdm-stat"><MdBarChart className="rdm-icon warning" /><div><h3>{viewReport.severityBreakdown?.critical || 0}</h3><p>Critical</p></div></div>
            </div>

            <div className="grid-2 mb-24">
              {/* Alert Type Breakdown Chart */}
              <div className="card">
                <h4 className="chart-title">Alert Type Breakdown</h4>
                {viewReport.alertBreakdown && Object.keys(viewReport.alertBreakdown).length > 0 ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={Object.entries(viewReport.alertBreakdown).map(([type, count]) => ({ type, count }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                      <XAxis dataKey="type" stroke="#64748b" tick={{ fontSize: 11 }} />
                      <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Bar dataKey="count" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No alert data</p>}
              </div>

              {/* Severity Pie Chart */}
              <div className="card">
                <h4 className="chart-title">Severity Distribution</h4>
                {viewReport.severityBreakdown && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <ResponsiveContainer width="60%" height={200}>
                      <PieChart>
                        <Pie data={Object.entries(viewReport.severityBreakdown).map(([name, value]) => ({ name, value }))}
                          cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                          {Object.keys(viewReport.severityBreakdown).map((_, i) => (
                            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={tooltipStyle} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {Object.entries(viewReport.severityBreakdown).map(([name, val], i) => (
                        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem' }}>
                          <span style={{ width: 10, height: 10, borderRadius: '50%', background: PIE_COLORS[i], flexShrink: 0 }} />
                          <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{name}: <strong style={{ color: 'var(--text-primary)' }}>{val}</strong></span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Driver Performance Table */}
            <div className="card">
              <h4 className="chart-title">Driver Performance</h4>
              <div className="drivers-table">
                <div className="dt-header" style={{ gridTemplateColumns: '2fr 1.5fr 1.5fr 1fr 1fr 1fr' }}>
                  <span>Driver</span><span>License</span><span>Safety Score</span>
                  <span>Alerts</span><span>Critical</span><span>Status</span>
                </div>
                {(viewReport.driverStats || []).map(d => (
                  <div key={d._id} className="dt-row" style={{ gridTemplateColumns: '2fr 1.5fr 1.5fr 1fr 1fr 1fr' }}>
                    <div className="driver-info">
                      <div className="driver-avatar">{d.name[0]}</div>
                      <span className="driver-name">{d.name}</span>
                    </div>
                    <span className="text-muted">{d.license}</span>
                    <div className="score-cell">
                      <span className={`score-badge ${d.safetyScore >= 85 ? 'success' : d.safetyScore >= 70 ? 'warning' : 'danger'}`}>{d.safetyScore}%</span>
                    </div>
                    <span style={{ color: d.totalAlerts > 5 ? 'var(--danger)' : 'var(--text-primary)', fontWeight: 600 }}>{d.totalAlerts}</span>
                    <span style={{ color: d.criticalAlerts > 0 ? 'var(--danger)' : 'var(--success)', fontWeight: 600 }}>{d.criticalAlerts}</span>
                    <span><span className={`status-pill ${d.status}`}>{d.status}</span></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
