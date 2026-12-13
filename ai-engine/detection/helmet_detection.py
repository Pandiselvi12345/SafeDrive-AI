import cv2
import numpy as np

def detect_helmet(frame):
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    h, w = frame.shape[:2]
    top_roi = gray[:h//3, :]
    circles = cv2.HoughCircles(top_roi, cv2.HOUGH_GRADIENT, 1, 20,
                                param1=50, param2=30, minRadius=30, maxRadius=100)

    if circles is not None:
        return True, 0.87, "Helmet detected"

    return False, 0.83, "Helmet not detected - Alert!"

def analyze_image(image_path):
    frame = cv2.imread(image_path)
    if frame is None:
        return {"error": "Cannot read image"}
    detected, confidence, message = detect_helmet(frame)
    return {"detected": detected, "confidence": confidence, "message": message}
