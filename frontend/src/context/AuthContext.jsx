import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';

// 1. Khoi tao Context quan ly thong tin dang nhap cua nguoi dung
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Doc thong tin user tu LocalStorage khi ung dung khoi dong
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (err) {
      console.error('Lỗi khi đọc user từ localStorage:', err);
      return null;
    }
  });

  // Doc token tu LocalStorage
  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || null;
  });

  const [loading, setLoading] = useState(false);

  // Ham dang nhap: Goi API -> Luu LocalStorage -> Cap nhat Context state
  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await authApi.login({ email, password });
      
      const authToken = response.token;
      const currentUser = response.user;

      // 1. Luu vao LocalStorage cua Browser
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(currentUser));

      // 2. Cap nhat State trong React Context
      setToken(authToken);
      setUser(currentUser);

      return { success: true, user: currentUser, message: response.message };
    } catch (error) {
      return { success: false, message: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Ham dang ky: Goi API -> Luu LocalStorage -> Cap nhat Context state
  const register = async (userData) => {
    setLoading(true);
    try {
      const response = await authApi.register(userData);
      
      const authToken = response.token;
      const currentUser = response.user;

      // 1. Luu vao LocalStorage
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(currentUser));

      // 2. Cap nhat Context State
      setToken(authToken);
      setUser(currentUser);

      return { success: true, user: currentUser, message: response.message };
    } catch (error) {
      return { success: false, message: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Ham dang xuat: Xoa khoi LocalStorage & Reset Context State
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  // Cap nhat thong tin user trong Context va LocalStorage khi sua ho so
  const updateUser = (newUserData) => {
    const updated = { ...user, ...newUserData };
    setUser(updated);
    localStorage.setItem('user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook de su dung AuthContext de dang trong cac components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth phải được sử dụng bên trong AuthProvider');
  }
  return context;
};
