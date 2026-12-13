import React, { useRef, useCallback, useState } from 'react';
import Webcam from 'react-webcam';
import { MdVideocam, MdVideocamOff, MdFiberManualRecord } from 'react-icons/md';
import './CameraView.css';

export default function CameraView({ onFrame, showOverlay = true }) {
  const webcamRef = useRef(null);
  const [active, setActive] = useState(false);
  const [recording, setRecording] = useState(false);

  const capture = useCallback(() => {
    if (webcamRef.current && onFrame) {
      const img = webcamRef.current.getScreenshot();
      if (img) onFrame(img);
    }
  }, [onFrame]);

  return (
    <div className="camera-view">
      <div className="camera-feed">
        {active ? (
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="webcam"
            onUserMedia={() => setActive(true)}
          />
        ) : (
          <div className="camera-placeholder">
            <MdVideocamOff className="cam-off-icon" />
            <p>Camera Offline</p>
            <span>Click Start to activate camera</span>
          </div>
        )}
        {active && showOverlay && (
          <div className="camera-overlay">
            <div className="corner tl" /><div className="corner tr" />
            <div className="corner bl" /><div className="corner br" />
            {recording && <div className="rec-badge"><MdFiberManualRecord /> REC</div>}
          </div>
        )}
      </div>
      <div className="camera-controls">
        <button className={`btn ${active ? 'btn-danger' : 'btn-primary'}`} onClick={() => setActive(!active)}>
          {active ? <><MdVideocamOff /> Stop</> : <><MdVideocam /> Start Camera</>}
        </button>
        {active && (
          <button className="btn btn-secondary" onClick={capture}>Capture Frame</button>
        )}
      </div>
    </div>
  );
}
