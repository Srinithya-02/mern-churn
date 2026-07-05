# 🎬 OTT Churn Prediction & Retention System

An AI-powered OTT analytics platform that predicts customer churn and improves customer retention using machine learning, personalized offers, feedback analysis, and real-time analytics.

---

## 📌 Project Overview

This project helps OTT platforms (like Netflix, Prime Video, Hotstar) identify users who are likely to cancel subscriptions (**churn prediction**) and reduce churn by offering personalized retention strategies.

The system analyzes user activity, feedback, subscription behavior, and engagement patterns to predict churn risk and provide targeted offers.

---

## ✨ Features

### 👤 User Module
- User Signup/Login (JWT Authentication)
- View trending movies using TMDB API
- Movie details page with poster, description, rating, runtime
- Submit movie ratings and feedback
- View personalized retention offers
- Redeem offers (one-time redemption only)

### 🔐 Admin Module
- Admin Login
- Create retention offers for users
- Send offer notifications through email
- Remove/Deactivate offers
- Monitor analytics dashboard

### 📊 Analytics Dashboard
- Churn Risk Distribution
- User Engagement Trend
- Rating Distribution
- Offer Redemption Analysis

### 🤖 Machine Learning
- Customer churn prediction using **XGBoost**
- Predicts:
  - High Risk Users
  - Medium Risk Users
  - Low Risk Users

### 📧 Email Notification System
- When admin creates a new offer
- Email automatically sent to users

---

## 🛠 Tech Stack

### Frontend
- React.js
- CSS
- Axios
- React Router DOM
- Chart.js

### Backend
- FastAPI
- Python
- JWT Authentication
- Background Tasks

### Database
- MongoDB Atlas

### Machine Learning
- Python
- Pandas
- NumPy
- Scikit-learn
- XGBoost

### External API
- TMDB API (Movie Database)

---

## 📂 Project Structure

```
mern-churn/
│
├── frontend/                 # React Frontend
│   ├── pages/
│   ├── components/
│   └── App.jsx
│
├── ml-service/              # FastAPI Backend + ML
│   ├── routes/
│   ├── utils/
│   ├── model/
│   └── main.py
│
└── README.md
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/ott-churn-prediction.git
cd ott-churn-prediction
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs on:

```bash
http://localhost:5173
```

---

### Backend Setup

```bash
cd ml-service

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Runs on:

```bash
http://127.0.0.1:8000
```

---

## API Endpoints

### Authentication

```bash
POST /auth/signup
POST /auth/login
GET  /auth/profile
```

### Feedback

```bash
POST /feedback
GET  /feedback
```

### Offers

```bash
POST   /offers          # Admin creates offer
GET    /offers         # User fetch offers
POST   /offers/redeem/{id}
DELETE /offers/{id}
```

### Analytics

```bash
GET /analytics
```

---

## Screenshots

### User Dashboard
- Trending movies from TMDB API
- Movie details page

### Admin Dashboard
- Analytics charts
- Offer management

---

## Future Improvements

- Recommendation System
- Subscription Cancellation Prediction
- Payment Failure Prediction
- SMS Notifications
- Movie Recommendation Engine
- Deploy on AWS / Render / Vercel

---

## SDG Goals Supported

This project supports:

- **SDG 8** → Decent Work and Economic Growth  
- **SDG 9** → Industry, Innovation and Infrastructure  
- **SDG 12** → Responsible Consumption and Production  

---

## Resume Description

**OTT Churn Prediction System (Web Development & Machine Learning)**  
Built an OTT analytics platform to predict customer churn and improve retention using personalized offers, feedback analysis, and real-time dashboards.  

**Technologies:** React.js, FastAPI, MongoDB, Python, XGBoost, Chart.js, TMDB API

---
