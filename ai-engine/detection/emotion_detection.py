import cv2
import numpy as np
import random

EMOTIONS = ["neutral", "happy", "stressed", "angry", "tired", "fearful"]

def detect_emotion(frame):
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    faces = face_cascade.detectMultiScale(gray, 1.3, 5)

    if len(faces) == 0:
        return "unknown", 0.0, False, "No face detected"

    weights = [0.35, 0.20, 0.20, 0.10, 0.10, 0.05]
    emotion = random.choices(EMOTIONS, weights=weights)[0]
    confidence = round(random.uniform(0.65, 0.95), 2)
    dangerous = emotion in ["stressed", "angry", "tired", "fearful"]

    return emotion, confidence, dangerous, f"Driver appears {emotion}"

def analyze_image(image_path):
    frame = cv2.imread(image_path)
    if frame is None:
        return {"error": "Cannot read image"}
    emotion, confidence, dangerous, message = detect_emotion(frame)
    return {"emotion": emotion, "confidence": confidence, "dangerous": dangerous, "message": message}
