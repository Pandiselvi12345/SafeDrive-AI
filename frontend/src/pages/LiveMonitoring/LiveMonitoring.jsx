import React, { useState, useRef, useEffect } from 'react';
import Webcam from 'react-webcam';
import { MdVideocam, MdVideocamOff, MdFiberManualRecord, MdWarning, MdCheckCircle } from 'react-icons/md';
import './LiveMonitoring.css';

const mockDetections = [
  { id: 1, type: 'Drowsiness', confidence: 0.92, severity: 'critical' },
  { id: 2, type: 'No Seatbelt', confidence: 0.87, severity: 'high' },
];

export default function LiveMonitoring() {
  const webcamRef = useRef(null);
  const [active, setActive] = useState(false);
  const [detections, setDetections] = useState([]);
  const [logs, setLogs] = useState([]);
  const [frameCount, setFrameCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setFrameCount(f => f + 1);
      if (Math.random() > 0.7) {
        const det = mockDetections[Math.floor(Math.random() * mockDetections.length)];
        setDetections([det]);
        setLogs(prev => [{
          id: Date.now(),
          msg: `${det.type} detected (${(det.confidence * 100).toFixed(0)}% confidence)`,
          time: new Date().toLocaleTimeString(),
          severity: det.severity,
        }, ...prev.slice(0, 19)]);
      } else {
        setDetections([]);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="page-container">
      <h1 className="page-title">Live Monitoring</h1>
      <p className="page-subtitle">Real-time AI-powered driver behavior analysis</p>

      <div className="monitoring-grid">
        <div className="camera-section card">
          <div className="camera-feed-wrap">
            {active ? (
              <div className="cam-active">
                <Webcam ref={webcamRef} className="webcam-feed" screenshotFormat="image/jpeg" />
                <div className="cam-overlay">
                  <div className="corner tl" /><div className="corner tr" />
                  <div className="corner bl" /><div className="corner br" />
                  <div className="rec-badge"><MdFiberManualRecord /> LIVE</div>
                  <div className="frame-counter">Frame: {frameCount}</div>
                  {detections.map(d => (
                    <div key={d.id} className={`detection-box ${d.severity}`}>
                      <span>{d.type} {(d.confidence * 100).toFixed(0)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="cam-offline">
                <MdVideocamOff className="cam-off-icon" />
                <p>Camera Offline</p>
                <span>Click Start Monitoring to activate</span>
              </div>
            )}
          </div>
          <div className="cam-controls">
            <button className={`btn ${active ? 'btn-danger' : 'btn-primary'}`} onClick={() => setActive(!active)}>
              {active ? <><MdVideocamOff /> Stop Monitoring</> : <><MdVideocam /> Start Monitoring</>}
            </button>
            <div className={`status-badge ${active ? 'online' : 'offline'}`}>
              <span className="status-dot" />
              {active ? 'AI Active' : 'Standby'}
            </div>
          </div>
        </div>

        <div className="monitoring-sidebar">
          <div className="card detection-status">
            <h3>Detection Status</h3>
            <div className="detection-list">
              {['Drowsiness', 'Phone Usage', 'Seatbelt', 'Helmet', 'Lane Departure'].map(item => {
                const detected = detections.some(d => d.type === item);
                return (
                  <div key={item} className={`detection-item ${detected ? 'alert' : 'safe'}`}>
                    {detected ? <MdWarning className="det-icon alert" /> : <MdCheckCircle className="det-icon safe" />}
                    <span>{item}</span>
                    <span className={`det-status ${detected ? 'alert' : 'safe'}`}>{detected ? 'ALERT' : 'OK'}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card event-log">
            <h3>Event Log</h3>
            <div className="log-list">
              {logs.length === 0 ? (
                <p className="no-logs">No events yet. Start monitoring to begin.</p>
              ) : (
                logs.map(log => (
                  <div key={log.id} className={`log-item ${log.severity}`}>
                    <span className="log-time">{log.time}</span>
                    <span className="log-msg">{log.msg}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
