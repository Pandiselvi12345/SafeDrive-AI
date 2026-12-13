# 🚗 SafeDrive AI - Intelligent Driver Safety Monitoring System

![SafeDrive AI](https://img.shields.io/badge/SafeDrive-AI-00d4ff?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)
![Python](https://img.shields.io/badge/Python-3.10-3776AB?style=for-the-badge&logo=python)

## 🎯 Problem Statement

India records **1.5 lakh+ road accident deaths** annually, mostly due to driver negligence:
- 😴 Drowsy driving
- 📱 Phone usage while driving
- 🪑 No seatbelt / helmet
- 🚗 Rash driving & lane departure

## 💡 Our Solution

**SafeDrive AI** is a real-time AI-powered driver safety monitoring system that:
- Detects dangerous driver behavior using computer vision
- Sends instant alerts to fleet managers
- Tracks driver safety scores
- Generates comprehensive safety reports

---

## 🔥 Features

| Feature | Description |
|---------|-------------|
| 😴 Drowsiness Detection | Eye closure & head pose analysis |
| 📱 Phone Usage Detection | Real-time mobile phone detection |
| 🪑 Seatbelt Detection | Seatbelt compliance monitoring |
| 🪖 Helmet Detection | Helmet usage for two-wheelers |
| 🛣️ Lane Departure | Lane deviation detection |
| 💥 Accident Detection | Collision & impact detection |
| 😤 Emotion Analysis | Driver emotional state monitoring |

---

## 🏗️ Tech Stack

### Frontend
- **React.js 18** - UI Framework
- **React Router v6** - Navigation
- **Recharts** - Data Visualization
- **Socket.io Client** - Real-time updates
- **React Webcam** - Camera access

### Backend
- **Node.js + Express.js** - REST API
- **MongoDB Atlas** - Cloud Database
- **JWT** - Authentication
- **Socket.io** - Real-time events
- **Bcryptjs** - Password security

### AI Engine
- **Python + FastAPI** - AI API Server
- **OpenCV** - Image Processing
- **MediaPipe** - Face Detection
- **NumPy** - Numerical Computing

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- Python 3.10+
- MongoDB Atlas account

### Installation

#### 1. Clone the repository
```bash
git clone https://github.com/yourusername/SafeDrive-AI.git
cd SafeDrive-AI
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```

#### 3. Backend Setup
```bash
cd backend
npm install
# Add your MongoDB URI in .env
node server.js
```

#### 4. AI Engine Setup
```bash
cd ai-engine
pip install -r requirements.txt
python api.py
```

---

## 🌐 Running the Application

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000/api/health |
| AI Engine | http://localhost:8000 |

### Demo Credentials
- **Email:** admin@safedrive.ai
- **Password:** Admin@123

---

## 📱 Screenshots

### Dashboard
- Real-time safety statistics
- Alert trend charts
- Detection breakdown

### Live Monitoring
- Webcam-based AI detection
- Real-time event logging
- Detection status panel

### Alerts Management
- Filter by severity & status
- Acknowledge & resolve alerts
- Alert history

---

## 👥 Team

Built with ❤️ for Hackathon 2026

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file
