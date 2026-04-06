# 📊 Auto Attendance Tracker (QR Based)

A full-stack web application that automates attendance using QR code technology.
This system allows admins to generate QR codes for lectures and students to scan them for real-time attendance marking.

---

## 🚀 Features

- 🔐 JWT-based Authentication (Login System)
- 👨‍🏫 Role-based Access (Admin / Student)
- 📱 QR Code Generation (Admin)
- 📷 QR Code Scanning (Student)
- ✅ Real-time Attendance Marking
- 🕒 Automatic Date & Time Tracking
- 📋 Attendance Viewing Dashboard
- ❌ Duplicate Attendance Prevention (Basic)

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Axios
- React Router
- HTML5 QR Scanner

### Backend

- Node.js
- Express.js
- JWT Authentication

### Database

- MySQL

---

## 📂 Project Structure

auto-attendance-tracker/
│
├── backend/
│ ├── routes/
│ ├── controllers/
│ ├── config/
│ └── server.js
│
├── frontend/
│ ├── src/pages/
│ ├── src/components/
│ └── App.jsx
│
└── README.md

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

git clone https://github.com/your-username/auto-attendance-tracker.git

cd auto-attendance-tracker

---

### 2️⃣ Backend Setup

cd backend
npm install

Create `.env` file:

JWT_SECRET=your_secret_key

Run backend:

node server.js

---

### 3️⃣ Frontend Setup

cd frontend
npm install
npm run dev

---

### 4️⃣ Database Setup (MySQL)

Create database:

CREATE DATABASE attendance_db;

Create table:

CREATE TABLE users (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(100),
password VARCHAR(255),
role VARCHAR(20)
);

CREATE TABLE attendance (
id INT AUTO_INCREMENT PRIMARY KEY,
student_id INT,
lecture_id VARCHAR(100),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

---

## 🔄 How It Works

### 👨‍🏫 Admin Flow

1. Admin logs in
2. Generates QR code for a lecture
3. Displays QR to students

### 🎓 Student Flow

1. Student logs in
2. Scans QR code
3. Attendance is marked instantly
4. Can view attendance with date & time

---

## 🔐 Security

- JWT-based authentication
- Role-based access control
- Token-protected attendance marking API

---

## 📌 Future Improvements

- ⏳ QR Code Expiry System (Time-based validation)
- 📊 Admin Dashboard (View all students attendance)
- 📥 Export Attendance to Excel
- 🌐 Deployment (Vercel + Render)
- 📍 Location-based attendance validation

---

## 💼 Author

**Kanhaiya Kumar**
Aspiring Full Stack Developer

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and share your feedback!
