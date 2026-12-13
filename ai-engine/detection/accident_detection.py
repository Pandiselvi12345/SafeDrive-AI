import cv2
import numpy as np

def detect_accident(frame, prev_frame=None):
    if prev_frame is None:
        return False, 0.99, "No accident detected"

    diff = cv2.absdiff(frame, prev_frame)
    gray = cv2.cvtColor(diff, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 30, 255, cv2.THRESH_BINARY)
    change_percent = np.sum(thresh > 0) / thresh.size

    if change_percent > 0.4:
        return True, 0.89, "Sudden impact detected - Possible accident!"

    return False, 0.97, "No accident detected"

def analyze_image(image_path):
    frame = cv2.imread(image_path)
    if frame is None:
        return {"error": "Cannot read image"}
    detected, confidence, message = detect_accident(frame)
    return {"detected": detected, "confidence": confidence, "message": message}
