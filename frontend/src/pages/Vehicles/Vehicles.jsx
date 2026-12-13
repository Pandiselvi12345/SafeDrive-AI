import React, { useState, useEffect } from 'react';
import { MdAdd, MdSearch, MdDirectionsCar, MdEdit, MdDelete, MdVisibility, MdRefresh } from 'react-icons/md';
import { vehicleService } from '../../services/driverService';
import { toast } from 'react-toastify';
import './Vehicles.css';

const DEMO_VEHICLES = [
  { _id: '1', regNo: 'TN01AB1234', type: 'Truck', make: 'Tata', model: 'Prima', year: 2022, driver: { name: 'Ravi Kumar' }, status: 'active', fuelLevel: 78, mileage: 45230 },
  { _id: '2', regNo: 'TN02CD5678', type: 'Bus', make: 'Ashok Leyland', model: 'Viking', year: 2021, driver: { name: 'Priya Singh' }, status: 'active', fuelLevel: 45, mileage: 89120 },
  { _id: '3', regNo: 'TN03EF9012', type: 'Car', make: 'Maruti', model: 'Swift', year: 2023, driver: { name: 'Arjun Mehta' }, status: 'maintenance', fuelLevel: 20, mileage: 12450 },
  { _id: '4', regNo: 'TN04GH3456', type: 'Van', make: 'Force', model: 'Traveller', year: 2020, driver: { name: 'Sunita Rao' }, status: 'active', fuelLevel: 92, mileage: 67890 },
  { _id: '5', regNo: 'TN05IJ7890', type: 'Truck', make: 'Mahindra', model: 'Blazo', year: 2022, driver: { name: 'Kiran Patel' }, status: 'inactive', fuelLevel: 55, mileage: 34560 },
];

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editVehicle, setEditVehicle] = useState(null);
  const [form, setForm] = useState({ regNo: '', type: 'Car', make: '', model: '', year: new Date().getFullYear(), status: 'active' });

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const data = await vehicleService.getAll({ search });
      setVehicles(data.vehicles || data);
    } catch {
      setVehicles(DEMO_VEHICLES);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchVehicles(); }, []); // eslint-disable-line

  const filtered = vehicles.filter(v =>
    v.regNo?.toLowerCase().includes(search.toLowerCase()) ||
    v.driver?.name?.toLowerCase().includes(search.toLowerCase()) ||
    v.make?.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditVehicle(null);
    setForm({ regNo: '', type: 'Car', make: '', model: '', year: new Date().getFullYear(), status: 'active' });
    setShowModal(true);
  };

  const openEdit = (v) => {
    setEditVehicle(v);
    setForm({ regNo: v.regNo, type: v.type, make: v.make, model: v.model, year: v.year, status: v.status });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editVehicle) {
        await vehicleService.update(editVehicle._id, form);
        toast.success('Vehicle updated!');
      } else {
        await vehicleService.create(form);
        toast.success('Vehicle added!');
      }
      setShowModal(false);
      fetchVehicles();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this vehicle?')) return;
    try {
      await vehicleService.remove(id);
      toast.success('Vehicle deleted');
      fetchVehicles();
    } catch {
      toast.error('Failed to delete vehicle');
    }
  };

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Vehicles</h1>
          <p className="page-subtitle">Fleet management and vehicle tracking</p>
        </div>
        <div className="flex-gap">
          <button className="btn btn-secondary" onClick={fetchVehicles}><MdRefresh /></button>
          <button className="btn btn-primary" onClick={openAdd}><MdAdd /> Add Vehicle</button>
        </div>
      </div>

      <div className="grid-4 mb-24">
        <div className="card vstat"><MdDirectionsCar className="vs-icon primary" /><div><h3>{vehicles.length}</h3><p>Total Fleet</p></div></div>
        <div className="card vstat"><MdDirectionsCar className="vs-icon success" /><div><h3>{vehicles.filter(v => v.status === 'active').length}</h3><p>Active</p></div></div>
        <div className="card vstat"><MdDirectionsCar className="vs-icon warning" /><div><h3>{vehicles.filter(v => v.status === 'maintenance').length}</h3><p>Maintenance</p></div></div>
        <div className="card vstat"><MdDirectionsCar className="vs-icon muted" /><div><h3>{vehicles.filter(v => v.status === 'inactive').length}</h3><p>Inactive</p></div></div>
      </div>

      <div className="card">
        <div className="table-toolbar">
          <div className="search-input">
            <MdSearch />
            <input placeholder="Search vehicles..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <span className="result-count">{filtered.length} vehicles</span>
        </div>

        {loading ? (
          <div className="loading-row">Loading...</div>
        ) : (
          <div className="vehicles-table">
            <div className="vt-header">
              <span>Reg. Number</span><span>Type / Make</span><span>Driver</span>
              <span>Fuel Level</span><span>Mileage</span><span>Status</span><span>Actions</span>
            </div>
            {filtered.map(v => (
              <div key={v._id} className="vt-row">
                <div>
                  <p className="reg-no">{v.regNo}</p>
                  <p className="vehicle-year">{v.year}</p>
                </div>
                <div>
                  <p className="vehicle-type">{v.type}</p>
                  <p className="vehicle-make">{v.make} {v.model}</p>
                </div>
                <span className="text-primary-color">{v.driver?.name || 'Unassigned'}</span>
                <div className="fuel-cell">
                  <span className={`fuel-val ${(v.fuelLevel || v.fuel) < 30 ? 'danger' : (v.fuelLevel || v.fuel) < 60 ? 'warning' : 'success'}`}>{v.fuelLevel || v.fuel}%</span>
                  <div className="fuel-bar">
                    <div className={`fuel-fill ${(v.fuelLevel || v.fuel) < 30 ? 'danger' : (v.fuelLevel || v.fuel) < 60 ? 'warning' : 'success'}`} style={{ width: `${v.fuelLevel || v.fuel}%` }} />
                  </div>
                </div>
                <span className="text-muted">{(v.mileage || 0).toLocaleString()} km</span>
                <span><span className={`status-pill ${v.status}`}>{v.status}</span></span>
                <div className="row-actions">
                  <button className="icon-action" title="View" onClick={() => openEdit(v)}><MdVisibility /></button>
                  <button className="icon-action" title="Edit" onClick={() => openEdit(v)}><MdEdit /></button>
                  <button className="icon-action danger" title="Delete" onClick={() => handleDelete(v._id)}><MdDelete /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3>{editVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
            <form onSubmit={handleSubmit} className="modal-form">
              <input placeholder="Registration Number *" value={form.regNo} onChange={e => setForm({ ...form, regNo: e.target.value.toUpperCase() })} required />
              <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                {['Car', 'Truck', 'Bus', 'Van', 'Bike', 'Other'].map(t => <option key={t}>{t}</option>)}
              </select>
              <input placeholder="Make (e.g. Tata) *" value={form.make} onChange={e => setForm({ ...form, make: e.target.value })} required />
              <input placeholder="Model (e.g. Prima) *" value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} required />
              <input type="number" placeholder="Year *" value={form.year} onChange={e => setForm({ ...form, year: parseInt(e.target.value) })} required min="2000" max="2030" />
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="maintenance">Maintenance</option>
              </select>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editVehicle ? 'Update' : 'Add Vehicle'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
