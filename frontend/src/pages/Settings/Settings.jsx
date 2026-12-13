import React, { useState } from 'react';
import { MdNotifications, MdSecurity, MdStorage, MdSave } from 'react-icons/md';
import { toast } from 'react-toastify';
import './Settings.css';

export default function Settings() {
  const [settings, setSettings] = useState({
    emailAlerts: true,
    smsAlerts: true,
    pushNotifications: true,
    drowsinessThreshold: 0.85,
    phoneThreshold: 0.80,
    alertCooldown: 30,
    autoResolve: false,
    dataRetention: 90,
    backupEnabled: true,
  });

  const toggle = (key) => setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  const update = (key, val) => setSettings(prev => ({ ...prev, [key]: val }));

  const handleSave = () => toast.success('Settings saved successfully!');

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Configure system preferences</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave}><MdSave /> Save Changes</button>
      </div>

      <div className="settings-grid">
        <div className="card settings-section">
          <div className="settings-header"><MdNotifications className="sh-icon" /><h3>Notifications</h3></div>
          <div className="settings-list">
            {[
              { key: 'emailAlerts', label: 'Email Alerts', desc: 'Receive alerts via email' },
              { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Receive alerts via SMS' },
              { key: 'pushNotifications', label: 'Push Notifications', desc: 'Browser push notifications' },
            ].map(({ key, label, desc }) => (
              <div key={key} className="setting-item">
                <div><p className="setting-label">{label}</p><p className="setting-desc">{desc}</p></div>
                <button className={`toggle-btn ${settings[key] ? 'on' : 'off'}`} onClick={() => toggle(key)}>
                  <span className="toggle-thumb" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="card settings-section">
          <div className="settings-header"><MdSecurity className="sh-icon" /><h3>AI Detection Thresholds</h3></div>
          <div className="settings-list">
            {[
              { key: 'drowsinessThreshold', label: 'Drowsiness Threshold', min: 0.5, max: 1, step: 0.05 },
              { key: 'phoneThreshold', label: 'Phone Detection Threshold', min: 0.5, max: 1, step: 0.05 },
            ].map(({ key, label, min, max, step }) => (
              <div key={key} className="setting-item">
                <div>
                  <p className="setting-label">{label}</p>
                  <p className="setting-desc">Current: {(settings[key] * 100).toFixed(0)}%</p>
                </div>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={settings[key]}
                  onChange={e => update(key, parseFloat(e.target.value))}
                  className="range-input"
                />
              </div>
            ))}
            <div className="setting-item">
              <div>
                <p className="setting-label">Alert Cooldown</p>
                <p className="setting-desc">Seconds between repeated alerts</p>
              </div>
              <input
                type="number"
                value={settings.alertCooldown}
                onChange={e => update('alertCooldown', parseInt(e.target.value))}
                className="number-input"
                min={10}
                max={300}
              />
            </div>
          </div>
        </div>

        <div className="card settings-section">
          <div className="settings-header"><MdStorage className="sh-icon" /><h3>Data Management</h3></div>
          <div className="settings-list">
            <div className="setting-item">
              <div>
                <p className="setting-label">Data Retention (days)</p>
                <p className="setting-desc">How long to keep detection logs</p>
              </div>
              <input
                type="number"
                value={settings.dataRetention}
                onChange={e => update('dataRetention', parseInt(e.target.value))}
                className="number-input"
                min={30}
                max={365}
              />
            </div>
            <div className="setting-item">
              <div><p className="setting-label">Auto Backup</p><p className="setting-desc">Automatic daily database backup</p></div>
              <button className={`toggle-btn ${settings.backupEnabled ? 'on' : 'off'}`} onClick={() => toggle('backupEnabled')}>
                <span className="toggle-thumb" />
              </button>
            </div>
            <div className="setting-item">
              <div><p className="setting-label">Auto Resolve Alerts</p><p className="setting-desc">Auto-resolve alerts after 24 hours</p></div>
              <button className={`toggle-btn ${settings.autoResolve ? 'on' : 'off'}`} onClick={() => toggle('autoResolve')}>
                <span className="toggle-thumb" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
