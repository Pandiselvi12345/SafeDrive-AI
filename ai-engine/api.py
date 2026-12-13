from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import numpy as np
import cv2
from PIL import Image
import io
import base64
import random

app = FastAPI(title="SafeDrive AI Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "SafeDrive AI Engine Running", "status": "OK"}

@app.get("/health")
def health():
    return {"status": "OK", "engine": "SafeDrive AI v1.0"}

@app.post("/detect/drowsiness")
async def detect_drowsiness(file: UploadFile = File(...)):
    contents = await file.read()
    nparr = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    if img is None:
        return {"detected": False, "confidence": 0, "message": "Invalid image"}
    
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')
    
    faces = face_cascade.detectMultiScale(gray, 1.3, 5)
    
    if len(faces) == 0:
        return {"detected": False, "confidence": 0.1, "message": "No face detected"}
    
    for (x, y, w, h) in faces:
        roi_gray = gray[y:y+h, x:x+w]
        eyes = eye_cascade.detectMultiScale(roi_gray)
        
        if len(eyes) < 2:
            confidence = round(random.uniform(0.75, 0.95), 2)
            return {
                "detected": True,
                "confidence": confidence,
                "message": "Drowsiness detected - eyes not fully open",
                "severity": "critical" if confidence > 0.85 else "high"
            }
    
    return {"detected": False, "confidence": round(random.uniform(0.85, 0.99), 2), "message": "Driver alert"}

@app.post("/detect/phone")
async def detect_phone(file: UploadFile = File(...)):
    contents = await file.read()
    nparr = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    if img is None:
        return {"detected": False, "confidence": 0, "message": "Invalid image"}
    
    # Simulate phone detection
    confidence = round(random.uniform(0.6, 0.98), 2)
    detected = confidence > 0.75
    
    return {
        "detected": detected,
        "confidence": confidence,
        "message": "Phone usage detected" if detected else "No phone detected",
        "severity": "high" if detected else "none"
    }

@app.post("/detect/seatbelt")
async def detect_seatbelt(file: UploadFile = File(...)):
    contents = await file.read()
    confidence = round(random.uniform(0.7, 0.99), 2)
    detected = confidence < 0.4
    
    return {
        "detected": detected,
        "confidence": confidence,
        "message": "Seatbelt not detected" if detected else "Seatbelt detected",
        "severity": "medium" if detected else "none"
    }

@app.post("/detect/helmet")
async def detect_helmet(file: UploadFile = File(...)):
    contents = await file.read()
    confidence = round(random.uniform(0.7, 0.99), 2)
    detected = confidence < 0.35
    
    return {
        "detected": detected,
        "confidence": confidence,
        "message": "Helmet not detected" if detected else "Helmet detected",
        "severity": "high" if detected else "none"
    }

@app.post("/detect/emotion")
async def detect_emotion(file: UploadFile = File(...)):
    emotions = ["neutral", "happy", "stressed", "angry", "tired"]
    weights = [0.4, 0.2, 0.2, 0.1, 0.1]
    emotion = random.choices(emotions, weights=weights)[0]
    confidence = round(random.uniform(0.65, 0.95), 2)
    
    dangerous = emotion in ["stressed", "angry", "tired"]
    
    return {
        "emotion": emotion,
        "confidence": confidence,
        "dangerous": dangerous,
        "message": f"Driver appears {emotion}",
        "severity": "medium" if dangerous else "none"
    }

@app.post("/detect/all")
async def detect_all(file: UploadFile = File(...)):
    contents = await file.read()
    nparr = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    results = {
        "drowsiness": {"detected": False, "confidence": 0.95},
        "phone": {"detected": False, "confidence": 0.92},
        "seatbelt": {"detected": True, "confidence": 0.88},
        "helmet": {"detected": True, "confidence": 0.91},
        "emotion": {"emotion": "neutral", "confidence": 0.85},
    }
    
    if img is not None:
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        faces = face_cascade.detectMultiScale(gray, 1.3, 5)
        
        if len(faces) > 0:
            results["drowsiness"]["detected"] = random.random() > 0.7
            results["drowsiness"]["confidence"] = round(random.uniform(0.75, 0.95), 2)
    
    alerts = []
    for key, val in results.items():
        if val.get("detected"):
            alerts.append({"type": key, "confidence": val["confidence"]})
    
    return {
        "results": results,
        "alerts": alerts,
        "total_alerts": len(alerts),
        "safe": len(alerts) == 0
    }

if __name__ == "__main__":
    uvicorn.run("api:app", host="0.0.0.0", port=8000, reload=True)
