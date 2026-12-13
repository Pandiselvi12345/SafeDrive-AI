const { store, newId } = require('../config/memoryStore');

const buildReportData = (type, start, end) => {
  const rangeAlerts = store.alerts.filter(a => new Date(a.createdAt) >= start && new Date(a.createdAt) <= end);
  const totalAlerts = rangeAlerts.length;
  const totalDrivers = store.drivers.length;
  const safetyScore = Math.max(0, Math.round(100 - (totalAlerts * 2)));

  // Alert breakdown by type
  const alertBreakdown = {};
  rangeAlerts.forEach(a => { alertBreakdown[a.type] = (alertBreakdown[a.type] || 0) + 1; });

  // Severity breakdown
  const severityBreakdown = { critical: 0, high: 0, medium: 0, low: 0 };
  rangeAlerts.forEach(a => { if (severityBreakdown[a.severity] !== undefined) severityBreakdown[a.severity]++; });

  // Driver wise stats
  const driverStats = store.drivers.map(d => {
    const dAlerts = rangeAlerts.filter(a => String(a.driver) === String(d._id));
    return {
      _id: d._id,
      name: d.name,
      license: d.license,
      safetyScore: d.safetyScore,
      totalAlerts: dAlerts.length,
      criticalAlerts: dAlerts.filter(a => a.severity === 'critical').length,
      status: d.status,
    };
  }).sort((a, b) => b.totalAlerts - a.totalAlerts);

  return { totalAlerts, totalDrivers, safetyScore, alertBreakdown, severityBreakdown, driverStats };
};

exports.getAll = async (req, res) => {
  try {
    const reports = [...store.reports].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ reports });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.generate = async (req, res) => {
  try {
    const { type, startDate, endDate } = req.body;
    const start = new Date(startDate);
    const end = new Date(endDate); end.setHours(23, 59, 59, 999);
    const data = buildReportData(type, start, end);
    const report = {
      _id: newId('reports'),
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Safety Report`,
      type, startDate: start, endDate: end,
      ...data,
      status: 'ready',
      generatedBy: req.user._id,
      createdAt: new Date(),
    };
    store.reports.unshift(report);
    res.status(201).json({ message: 'Report generated', report });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  const report = store.reports.find(r => r._id === req.params.id);
  if (!report) return res.status(404).json({ message: 'Report not found' });
  res.json(report);
};

exports.download = async (req, res) => {
  try {
    const report = store.reports.find(r => r._id === req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });

    const driverRows = (report.driverStats || []).map(d =>
      `<tr><td>${d.name}</td><td>${d.license || '-'}</td><td>${d.safetyScore}%</td><td>${d.totalAlerts}</td><td>${d.criticalAlerts}</td><td style="color:${d.status === 'active' ? '#10b981' : '#f59e0b'}">${d.status}</td></tr>`
    ).join('');

    const breakdownRows = Object.entries(report.alertBreakdown || {}).map(([type, count]) =>
      `<tr><td style="text-transform:capitalize">${type}</td><td>${count}</td></tr>`
    ).join('');

    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<title>${report.title}</title>
<style>
  body { font-family: Arial, sans-serif; margin: 40px; color: #1a1a2e; background: #fff; }
  .header { background: linear-gradient(135deg, #0a0e1a, #1a2235); color: white; padding: 30px; border-radius: 12px; margin-bottom: 30px; }
  .header h1 { margin: 0; font-size: 24px; color: #00d4ff; }
  .header p { margin: 6px 0 0; color: #94a3b8; font-size: 14px; }
  .stats { display: flex; gap: 20px; margin-bottom: 30px; flex-wrap: wrap; }
  .stat-box { flex: 1; min-width: 140px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; text-align: center; }
  .stat-box h2 { margin: 0; font-size: 32px; color: #0099cc; }
  .stat-box p { margin: 6px 0 0; font-size: 13px; color: #64748b; }
  h3 { color: #1a1a2e; border-bottom: 2px solid #00d4ff; padding-bottom: 8px; margin-top: 30px; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
  th { background: #0a0e1a; color: #00d4ff; padding: 10px 12px; text-align: left; }
  td { padding: 9px 12px; border-bottom: 1px solid #e2e8f0; }
  tr:hover td { background: #f8fafc; }
  .footer { margin-top: 40px; text-align: center; color: #94a3b8; font-size: 12px; border-top: 1px solid #e2e8f0; padding-top: 20px; }
  .badge { display:inline-block; padding:3px 10px; border-radius:20px; font-size:12px; font-weight:600; background:#e0f2fe; color:#0099cc; }
</style></head><body>
<div class="header">
  <h1>🛡️ SafeDrive AI — ${report.title}</h1>
  <p>Period: ${new Date(report.startDate).toLocaleDateString()} – ${new Date(report.endDate).toLocaleDateString()} &nbsp;|&nbsp; Generated: ${new Date(report.createdAt).toLocaleString()} &nbsp;|&nbsp; <span class="badge">${report.type.toUpperCase()}</span></p>
</div>
<div class="stats">
  <div class="stat-box"><h2>${report.totalDrivers}</h2><p>Total Drivers</p></div>
  <div class="stat-box"><h2>${report.totalAlerts}</h2><p>Total Alerts</p></div>
  <div class="stat-box"><h2>${report.safetyScore}%</h2><p>Safety Score</p></div>
  <div class="stat-box"><h2>${report.severityBreakdown?.critical || 0}</h2><p>Critical Alerts</p></div>
</div>
<h3>Alert Type Breakdown</h3>
<table><thead><tr><th>Alert Type</th><th>Count</th></tr></thead><tbody>${breakdownRows || '<tr><td colspan="2">No alerts in this period</td></tr>'}</tbody></table>
<h3>Driver Performance</h3>
<table><thead><tr><th>Driver Name</th><th>License</th><th>Safety Score</th><th>Total Alerts</th><th>Critical</th><th>Status</th></tr></thead><tbody>${driverRows || '<tr><td colspan="6">No driver data</td></tr>'}</tbody></table>
<div class="footer">SafeDrive AI — Intelligent Driver Safety Monitoring Platform &nbsp;|&nbsp; Report ID: ${report._id}</div>
</body></html>`;

    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Content-Disposition', `attachment; filename="SafeDrive_${report.type}_report_${report._id}.html"`);
    res.send(html);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  const idx = store.reports.findIndex(r => r._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Report not found' });
  store.reports.splice(idx, 1);
  res.json({ message: 'Report deleted' });
};
