import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MdPerson, MdEmail, MdPhone, MdEdit, MdSave, MdShield } from 'react-icons/md';
import { toast } from 'react-toastify';
import './Profile.css';

export default function Profile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || 'Admin User',
    email: user?.email || 'admin@safedrive.ai',
    phone: user?.phone || '+91 9876543210',
    role: user?.role || 'Administrator',
    company: 'SafeDrive Transport Co.',
  });

  const handleSave = () => {
    setEditing(false);
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Profile</h1>
      <p className="page-subtitle">Manage your account information</p>

      <div className="profile-grid">
        <div className="card profile-card">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar">{form.name[0]?.toUpperCase()}</div>
            <div className="profile-badge"><MdShield /></div>
          </div>
          <h2 className="profile-name">{form.name}</h2>
          <p className="profile-role">{form.role}</p>
          <p className="profile-company">{form.company}</p>
          <div className="profile-stats">
            <div className="pstat"><h4>48</h4><p>Drivers</p></div>
            <div className="pstat"><h4>32</h4><p>Vehicles</p></div>
            <div className="pstat"><h4>84%</h4><p>Safety Score</p></div>
          </div>
        </div>

        <div className="card profile-details">
          <div className="flex-between mb-16">
            <h3>Personal Information</h3>
            {editing ? (
              <button className="btn btn-primary btn-sm" onClick={handleSave}><MdSave /> Save</button>
            ) : (
              <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}><MdEdit /> Edit</button>
            )}
          </div>

          <div className="profile-form">
            {[
              { label: 'Full Name', key: 'name', icon: MdPerson, type: 'text' },
              { label: 'Email Address', key: 'email', icon: MdEmail, type: 'email' },
              { label: 'Phone Number', key: 'phone', icon: MdPhone, type: 'tel' },
              { label: 'Role', key: 'role', icon: MdShield, type: 'text' },
            ].map(({ label, key, icon: Icon, type }) => (
              <div key={key} className="pf-group">
                <label>{label}</label>
                <div className="pf-input">
                  <Icon className="pf-icon" />
                  <input
                    type={type}
                    value={form[key]}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                    disabled={!editing}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
