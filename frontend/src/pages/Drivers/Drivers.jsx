import React, { useState, useEffect } from 'react';
import { MdAdd, MdSearch, MdEdit, MdDelete, MdVisibility, MdRefresh } from 'react-icons/md';
import { driverService } from '../../services/driverService';
import { toast } from 'react-toastify';
import './Drivers.css';

const DEMO_DRIVERS = [
  { _id: '1', name: 'Ravi Kumar', phone: '+91 9876543210', license: 'TN1234567890', vehicle: { regNo: 'TN01AB1234' }, safetyScore: 72, totalAlerts: 8, status: 'active' },
  { _id: '2', name: 'Priya Singh', phone: '+91 9876543211', license: 'TN2345678901', vehicle: { regNo: 'TN02CD5678' }, safetyScore: 88, totalAlerts: 3, status: 'active' },
  { _id: '3', name: 'Arjun Mehta', phone: '+91 9876543212', license: 'TN3456789012', vehicle: null, safetyScore: 65, totalAlerts: 12, status: 'inactive' },
  { _id: '4', name: 'Sunita Rao', phone: '+91 9876543213', license: 'TN4567890123', vehicle: { regNo: 'TN04GH3456' }, safetyScore: 91, totalAlerts: 1, status: 'active' },
  { _id: '5', name: 'Kiran Patel', phone: '+91 9876543214', license: 'TN5678901234', vehicle: { regNo: 'TN05IJ7890' }, safetyScore: 78, totalAlerts: 5, status: 'active' },
];

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0 });
  const [showModal, setShowModal] = useState(false);
  const [editDriver, setEditDriver] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', license: '', status: 'active' });

  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const data = await driverService.getAll({ search });
      const list = data.drivers || data;
      setDrivers(list);
      const statsData = await driverService.getStats();
      setStats(statsData);
    } catch {
      setDrivers(DEMO_DRIVERS);
      setStats({ total: 5, active: 4, inactive: 1 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDrivers(); }, []); // eslint-disable-line

  const filtered = drivers.filter(d =>
    d.name?.toLowerCase().includes(search.toLowerCase()) ||
    d.license?.toLowerCase().includes(search.toLowerCase()) ||
    d.phone?.includes(search)
  );

  const openAdd = () => {
    setEditDriver(null);
    setForm({ name: '', phone: '', email: '', license: '', status: 'active' });
    setShowModal(true);
  };

  const openEdit = (driver) => {
    setEditDriver(driver);
    setForm({ name: driver.name, phone: driver.phone, email: driver.email || '', license: driver.license, status: driver.status });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editDriver) {
        await driverService.update(editDriver._id, form);
        toast.success('Driver updated!');
      } else {
        await driverService.create(form);
        toast.success('Driver added!');
      }
      setShowModal(false);
      fetchDrivers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this driver?')) return;
    try {
      await driverService.remove(id);
      toast.success('Driver deleted');
      fetchDrivers();
    } catch {
      toast.error('Failed to delete driver');
    }
  };

  const getScoreColor = (score) => score >= 85 ? 'success' : score >= 70 ? 'warning' : 'danger';

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Drivers</h1>
          <p className="page-subtitle">Manage and monitor all drivers</p>
        </div>
        <div className="flex-gap">
          <button className="btn btn-secondary" onClick={fetchDrivers}><MdRefresh /></button>
          <button className="btn btn-primary" onClick={openAdd}><MdAdd /> Add Driver</button>
        </div>
      </div>

      <div className="grid-3 mb-24">
        <div className="card driver-stat"><div className="ds-val">{stats.total || drivers.length}</div><div className="ds-lbl">Total Drivers</div></div>
        <div className="card driver-stat"><div className="ds-val success">{stats.active || drivers.filter(d => d.status === 'active').length}</div><div className="ds-lbl">Active</div></div>
        <div className="card driver-stat"><div className="ds-val warning">{stats.inactive || drivers.filter(d => d.status === 'inactive').length}</div><div className="ds-lbl">Inactive</div></div>
      </div>

      <div className="card">
        <div className="table-toolbar">
          <div className="search-input">
            <MdSearch />
            <input placeholder="Search drivers..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <span className="result-count">{filtered.length} drivers</span>
        </div>

        {loading ? (
          <div className="loading-row">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state"><p>No drivers found.</p></div>
        ) : (
          <div className="drivers-table">
            <div className="dt-header">
              <span>Driver</span><span>License</span><span>Vehicle</span>
              <span>Safety Score</span><span>Alerts</span><span>Status</span><span>Actions</span>
            </div>
            {filtered.map(driver => (
              <div key={driver._id} className="dt-row">
                <div className="driver-info">
                  <div className="driver-avatar">{driver.name[0]}</div>
                  <div>
                    <p className="driver-name">{driver.name}</p>
                    <p className="driver-phone">{driver.phone}</p>
                  </div>
                </div>
                <span className="text-muted">{driver.license}</span>
                <span className="text-primary-color">{driver.vehicle?.regNo || 'N/A'}</span>
                <div className="score-cell">
                  <span className={`score-badge ${getScoreColor(driver.safetyScore)}`}>{driver.safetyScore}%</span>
                  <div className="score-bar">
                    <div className={`score-fill ${getScoreColor(driver.safetyScore)}`} style={{ width: `${driver.safetyScore}%` }} />
                  </div>
                </div>
                <span className={driver.totalAlerts > 5 ? 'text-danger' : 'text-warning'}>{driver.totalAlerts}</span>
                <span><span className={`status-pill ${driver.status}`}>{driver.status}</span></span>
                <div className="row-actions">
                  <button className="icon-action" title="View" onClick={() => openEdit(driver)}><MdVisibility /></button>
                  <button className="icon-action" title="Edit" onClick={() => openEdit(driver)}><MdEdit /></button>
                  <button className="icon-action danger" title="Delete" onClick={() => handleDelete(driver._id)}><MdDelete /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3>{editDriver ? 'Edit Driver' : 'Add New Driver'}</h3>
            <form onSubmit={handleSubmit} className="modal-form">
              <input placeholder="Full Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              <input placeholder="Phone *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
              <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <input placeholder="License Number *" value={form.license} onChange={e => setForm({ ...form, license: e.target.value })} required />
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="on-leave">On Leave</option>
              </select>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editDriver ? 'Update' : 'Add Driver'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
