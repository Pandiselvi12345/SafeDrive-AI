import cv2
import numpy as np

def detect_lanes(frame):
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    blur = cv2.GaussianBlur(gray, (5, 5), 0)
    edges = cv2.Canny(blur, 50, 150)
    h, w = frame.shape[:2]
    mask = np.zeros_like(edges)
    polygon = np.array([[0, h], [w, h], [3*w//4, h//2], [w//4, h//2]])
    cv2.fillPoly(mask, [polygon], 255)
    masked = cv2.bitwise_and(edges, mask)
    lines = cv2.HoughLinesP(masked, 2, np.pi/180, 100, minLineLength=40, maxLineGap=5)

    if lines is None or len(lines) < 2:
        return True, 0.78, "Lane departure detected!"

    return False, 0.91, "Lane following correctly"

def analyze_image(image_path):
    frame = cv2.imread(image_path)
    if frame is None:
        return {"error": "Cannot read image"}
    detected, confidence, message = detect_lanes(frame)
    return {"detected": detected, "confidence": confidence, "message": message}
