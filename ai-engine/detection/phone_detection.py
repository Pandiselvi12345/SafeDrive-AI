import cv2
import numpy as np

def detect_phone(frame):
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
    h, w = frame.shape[:2]
    roi = frame[h//4:3*h//4, w//4:3*w//4]
    gray = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY)
    edges = cv2.Canny(gray, 50, 150)
    contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    for cnt in contours:
        area = cv2.contourArea(cnt)
        if 2000 < area < 20000:
            x, y, cw, ch = cv2.boundingRect(cnt)
            aspect_ratio = cw / ch if ch > 0 else 0
            if 0.4 < aspect_ratio < 0.7:
                return True, 0.85, "Phone detected in hand"

    return False, 0.92, "No phone detected"

def analyze_image(image_path):
    frame = cv2.imread(image_path)
    if frame is None:
        return {"error": "Cannot read image"}
    detected, confidence, message = detect_phone(frame)
    return {"detected": detected, "confidence": confidence, "message": message}
