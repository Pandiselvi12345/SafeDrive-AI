import cv2
import numpy as np

face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')

EYE_CLOSED_FRAMES = 0
DROWSY_THRESHOLD = 15

def detect_drowsiness_frame(frame):
    global EYE_CLOSED_FRAMES
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(gray, 1.3, 5)

    for (x, y, w, h) in faces:
        roi_gray = gray[y:y+h, x:x+w]
        eyes = eye_cascade.detectMultiScale(roi_gray)

        if len(eyes) < 2:
            EYE_CLOSED_FRAMES += 1
        else:
            EYE_CLOSED_FRAMES = 0

        if EYE_CLOSED_FRAMES >= DROWSY_THRESHOLD:
            return True, 0.92, "DROWSY - Eyes closed too long!"

        cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)
        for (ex, ey, ew, eh) in eyes:
            cv2.rectangle(frame[y:y+h, x:x+w], (ex, ey), (ex+ew, ey+eh), (0, 0, 255), 2)

    return False, 0.95, "Alert"

def analyze_image(image_path):
    frame = cv2.imread(image_path)
    if frame is None:
        return {"error": "Cannot read image"}
    detected, confidence, message = detect_drowsiness_frame(frame)
    return {"detected": detected, "confidence": confidence, "message": message}
