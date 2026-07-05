import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import AdminDashboard from "./pages/Dashboard";
import AdminAnalytics from "./pages/AdminAnalytics";   // ✅ Analytics
import UserDashboard from "./pages/UserDashboard";

import Offers from "./pages/Offers";
import Feedback from "./pages/Feedback";
import Profile from "./pages/Profile";

import UserProfile from "./pages/UserProfile";
import UserFeedback from "./pages/UserFeedback";

import ProtectedRoute from "./components/ProtectedRoute";


import UserOffers from "./pages/UserOffers";


import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    <Routes>

      {/* ================= PUBLIC ROUTES ================= */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />


          
      {/* ================= ADMIN ROUTES ================= */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* ✅ NEW ANALYTICS PAGE */}
      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute role="admin">
            <AdminAnalytics />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/offers"
        element={
          <ProtectedRoute role="admin">
            <Offers />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/feedback"
        element={
          <ProtectedRoute role="admin">
            <Feedback />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/profile"
        element={
          <ProtectedRoute role="admin">
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* ================= USER ROUTES ================= */}
      <Route
        path="/user/dashboard"
        element={
          <ProtectedRoute role="user">
            <UserDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/movie/:id" element={<MovieDetails />} />

      <Route path="/offers" element={<UserOffers />} />

      <Route
        path="/user/profile"
        element={
          <ProtectedRoute role="user">
            <UserProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/feedback"
        element={
          <ProtectedRoute role="user">
            <UserFeedback />
          </ProtectedRoute>
        }
      />

      {/* ================= DEFAULT REDIRECT ================= */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}

export default App;
