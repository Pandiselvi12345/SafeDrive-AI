import cv2
import numpy as np

def detect_seatbelt(frame):
    h, w = frame.shape[:2]
    roi = frame[h//4:3*h//4, :w//2]
    gray = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY)
    edges = cv2.Canny(gray, 50, 150)
    lines = cv2.HoughLinesP(edges, 1, np.pi/180, 50, minLineLength=100, maxLineGap=10)

    if lines is not None and len(lines) > 3:
        return True, 0.88, "Seatbelt detected"

    return False, 0.82, "Seatbelt not detected - Alert!"

def analyze_image(image_path):
    frame = cv2.imread(image_path)
    if frame is None:
        return {"error": "Cannot read image"}
    detected, confidence, message = detect_seatbelt(frame)
    return {"detected": detected, "confidence": confidence, "message": message}
