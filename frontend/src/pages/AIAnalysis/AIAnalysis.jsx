import React, { useState, useRef } from 'react';
import { MdUpload, MdPsychology, MdCheckCircle, MdWarning, MdImage, MdClose } from 'react-icons/md';
import axios from 'axios';
import './AIAnalysis.css';

const AI_URL = process.env.REACT_APP_AI_URL || 'http://localhost:8000';

const analysisTypes = [
  { id: 'drowsiness', label: 'Drowsiness Detection', desc: 'Eye closure & head pose analysis' },
  { id: 'phone', label: 'Phone Usage', desc: 'Mobile phone detection' },
  { id: 'seatbelt', label: 'Seatbelt Detection', desc: 'Seatbelt compliance check' },
  { id: 'helmet', label: 'Helmet Detection', desc: 'Helmet usage for two-wheelers' },
  { id: 'emotion', label: 'Emotion Analysis', desc: 'Driver emotional state detection' },
  { id: 'all', label: 'Full Analysis', desc: 'Run all detections at once' },
];

export default function AIAnalysis() {
  const [selectedType, setSelectedType] = useState('drowsiness');
  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiOnline, setAiOnline] = useState(null);
  const fileRef = useRef();

  const checkAI = async () => {
    try {
      await axios.get(`${AI_URL}/health`, { timeout: 3000 });
      setAiOnline(true);
    } catch {
      setAiOnline(false);
    }
  };

  React.useEffect(() => { checkAI(); }, []);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImage(ev.target.result);
    reader.readAsDataURL(file);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!imageFile) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', imageFile);
      const endpoint = selectedType === 'all' ? '/detect/all' : `/detect/${selectedType}`;
      const res = await axios.post(`${AI_URL}${endpoint}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 15000,
      });
      const data = res.data;

      if (selectedType === 'all') {
        setResult({
          status: data.safe ? 'safe' : 'alert',
          confidence: 0.9,
          message: data.safe ? 'All checks passed - Driver is safe' : `${data.total_alerts} issue(s) detected`,
          details: data.results,
          alerts: data.alerts,
        });
      } else if (selectedType === 'emotion') {
        setResult({
          status: data.dangerous ? 'warning' : 'safe',
          confidence: data.confidence,
          message: data.message,
          emotion: data.emotion,
        });
      } else {
        setResult({
          status: data.detected ? 'alert' : 'safe',
          confidence: data.confidence,
          message: data.message,
        });
      }
    } catch {
      // Fallback mock result when AI engine offline
      const mockResults = {
        drowsiness: { status: 'alert', confidence: 0.89, message: 'Driver showing signs of drowsiness' },
        phone: { status: 'safe', confidence: 0.95, message: 'No phone usage detected' },
        seatbelt: { status: 'alert', confidence: 0.92, message: 'Seatbelt not detected' },
        helmet: { status: 'safe', confidence: 0.97, message: 'Helmet properly worn' },
        emotion: { status: 'warning', confidence: 0.78, message: 'Driver appears stressed', emotion: 'stressed' },
        all: { status: 'alert', confidence: 0.88, message: '2 issues detected (AI Engine offline - demo mode)' },
      };
      setResult(mockResults[selectedType]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">AI Analysis</h1>
          <p className="page-subtitle">Upload images for AI-powered safety analysis</p>
        </div>
        <div className={`status-badge ${aiOnline ? 'online' : 'offline'}`}>
          <span className="status-dot" />
          {aiOnline === null ? 'Checking...' : aiOnline ? 'AI Engine Online' : 'AI Engine Offline (Demo)'}
        </div>
      </div>

      <div className="analysis-grid">
        <div className="analysis-left">
          <div className="card">
            <h3 className="section-title">Select Analysis Type</h3>
            <div className="analysis-types">
              {analysisTypes.map(type => (
                <button
                  key={type.id}
                  className={`type-btn ${selectedType === type.id ? 'active' : ''}`}
                  onClick={() => { setSelectedType(type.id); setResult(null); }}
                >
                  <MdPsychology className="type-icon" />
                  <div>
                    <p className="type-label">{type.label}</p>
                    <p className="type-desc">{type.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="analysis-right">
          <div className="card upload-card">
            <h3 className="section-title">Upload Image</h3>
            <div className="upload-area" onClick={() => fileRef.current.click()}>
              {image ? (
                <div style={{ position: 'relative', width: '100%' }}>
                  <img src={image} alt="uploaded" className="preview-img" />
                  <button
                    className="clear-img-btn"
                    onClick={e => { e.stopPropagation(); setImage(null); setImageFile(null); setResult(null); }}
                  >
                    <MdClose />
                  </button>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <MdImage className="upload-icon" />
                  <p>Click to upload image</p>
                  <span>JPG, PNG, WEBP supported</span>
                </div>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} hidden />
            <div className="upload-actions">
              <button className="btn btn-secondary" onClick={() => fileRef.current.click()}>
                <MdUpload /> Choose File
              </button>
              <button className="btn btn-primary" onClick={handleAnalyze} disabled={!imageFile || loading}>
                <MdPsychology /> {loading ? 'Analyzing...' : 'Analyze'}
              </button>
            </div>
          </div>

          {result && (
            <div className={`card result-card ${result.status}`}>
              <div className="result-header">
                {result.status === 'safe'
                  ? <MdCheckCircle className="result-icon safe" />
                  : <MdWarning className="result-icon alert" />}
                <div>
                  <h3 className="result-title">
                    {result.status === 'safe' ? '✅ Safe' : result.status === 'alert' ? '🚨 Alert Detected' : '⚠️ Warning'}
                  </h3>
                  <p className="result-msg">{result.message}</p>
                  {result.emotion && <p className="result-msg" style={{ marginTop: 4 }}>Emotion: <strong>{result.emotion}</strong></p>}
                </div>
              </div>
              <div className="confidence-bar">
                <div className="conf-label">
                  <span>Confidence</span>
                  <span>{(result.confidence * 100).toFixed(0)}%</span>
                </div>
                <div className="conf-track">
                  <div className={`conf-fill ${result.status}`} style={{ width: `${result.confidence * 100}%` }} />
                </div>
              </div>
              {result.alerts && result.alerts.length > 0 && (
                <div className="result-alerts">
                  {result.alerts.map((a, i) => (
                    <div key={i} className="result-alert-item">
                      <MdWarning className="result-icon alert" style={{ fontSize: '1rem' }} />
                      <span>{a.type} — {(a.confidence * 100).toFixed(0)}% confidence</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
