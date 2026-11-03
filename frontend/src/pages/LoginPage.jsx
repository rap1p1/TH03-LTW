import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Lay duong dan ma user dinh vao truoc do (neu bi ProtectedRoute chan)
  const from = location.state?.from?.pathname || '/profile';

  // Form states
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Validation errors
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Chuyen trang neu da dang nhap
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/profile', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Validate form client-side
  const validateForm = () => {
    const newErrors = {};

    // Validate email
    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập địa chỉ email.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Địa chỉ email không đúng định dạng (VD: example@domain.com).';
      }
    }

    // Validate password
    if (!formData.password) {
      newErrors.password = 'Vui lòng nhập mật khẩu.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Mật khẩu phải từ 6 ký tự trở lên.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Xoa loi cua field dang nhap
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setServerError('');
  };

  // Xu ly submit dang nhap
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Goi ham login tu AuthContext (Luu vao Context & LocalStorage)
      const result = await login(formData.email.trim(), formData.password);

      if (result.success) {
        setSuccessMessage('Đăng nhập thành công! Đang chuyển hướng...');
        setTimeout(() => {
          navigate(from, { replace: true });
        }, 1000);
      } else {
        setServerError(result.message || 'Email hoặc mật khẩu không chính xác.');
      }
    } catch (err) {
      setServerError(err.message || 'Có lỗi xảy ra khi kết nối máy chủ.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Ham dien nhanh tai khoan mau de giao vien/nguoi cham test tien loi
  const handleQuickFill = (email, pass) => {
    setFormData({
      email,
      password: pass,
    });
    setErrors({});
    setServerError('');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">🔐</div>
          <h1 className="auth-title">Đăng Nhập Tài Khoản</h1>
          <p className="auth-subtitle">Nhập email và mật khẩu của bạn để tiếp tục</p>
        </div>

        {/* Thong bao loi tu server */}
        {serverError && (
          <div className="alert alert-danger">
            <span className="alert-icon">⚠️</span>
            <span>{serverError}</span>
          </div>
        )}

        {/* Thong bao thanh cong */}
        {successMessage && (
          <div className="alert alert-success">
            <span className="alert-icon">✅</span>
            <span>{successMessage}</span>
          </div>
        )}

        {/* Quick login / Tai khoan test */}
        <div className="quick-fill-box">
          <span className="quick-title">⚡ Tài khoản test nhanh (Bấm để điền):</span>
          <div className="quick-buttons">
            <button
              type="button"
              className="btn-quick"
              onClick={() => handleQuickFill('admin@comicstore.com', 'Admin@123')}
            >
              👑 Quản trị (Admin)
            </button>
            <button
              type="button"
              className="btn-quick"
              onClick={() => handleQuickFill('user@comicstore.com', 'User@123')}
            >
              👤 Khách hàng (User)
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Địa chỉ Email <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="nhap.email@example.com"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              autoComplete="email"
              disabled={isSubmitting}
            />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="password" className="form-label">
                Mật khẩu <span className="text-danger">*</span>
              </label>
            </div>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className={`form-input ${errors.password ? 'input-error' : ''}`}
              autoComplete="current-password"
              disabled={isSubmitting}
            />
            {errors.password && <p className="error-message">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block btn-lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="btn-loading">
                <span className="spinner"></span> Đang xác thực với DB...
              </span>
            ) : (
              'Đăng Nhập Ngay'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Chưa có tài khoản?{' '}
            <Link to="/register" className="auth-link font-bold">
              Đăng ký tài khoản mới ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
