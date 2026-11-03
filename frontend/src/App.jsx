import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ComicsPage from './pages/ComicsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <div className="app-layout">
      {/* Thanh Menu Header */}
      <Navbar />

      {/* Noi dung cac Route */}
      <main className="main-content">
        <Routes>
          {/* Trang chu */}
          <Route path="/" element={<HomePage />} />

          {/* Trang gioi thieu theo yeu cau Bai 1: /about-us */}
          <Route path="/about-us" element={<AboutPage />} />

          {/* Trang danh sach & quan ly truyen (GET, POST, PUT, DELETE Axios theo yeu cau Bai 2) */}
          <Route path="/comics" element={<ComicsPage />} />

          {/* Trang Dang nhap theo yeu cau Bai 3 */}
          <Route path="/login" element={<LoginPage />} />

          {/* Trang Dang ky theo yeu cau Bai 3 */}
          <Route path="/register" element={<RegisterPage />} />

          {/* Trang Ho so ca nhan (Protected Route - yeu cau da dang nhap) */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Route fallback 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
