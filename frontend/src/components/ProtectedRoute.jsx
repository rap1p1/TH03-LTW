import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Luu lai duong dan nguoi dung dang muon truy cap de sau khi dang nhap chuyen huong ve do
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
