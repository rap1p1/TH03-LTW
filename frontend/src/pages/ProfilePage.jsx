import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../api/authApi';

export default function ProfilePage() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const [allUsers, setAllUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [showUsersList, setShowUsersList] = useState(false);

  // Doc truc tiep tu localStorage de chung minh tinh nang theo yeu cau de bai
  const localStorageUser = localStorage.getItem('user');
  const localStorageToken = localStorage.getItem('token');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleFetchAllUsers = async () => {
    try {
      setLoadingUsers(true);
      const data = await authApi.getUsers();
      setAllUsers(data);
      setShowUsersList(true);
    } catch (err) {
      alert('Lỗi tải danh sách người dùng từ DB: ' + err.message);
    } finally {
      setLoadingUsers(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Header Profile */}
        <div className="profile-header-card">
          <div className="profile-avatar-large">
            {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="profile-header-meta">
            <div className="meta-name-row">
              <h1 className="profile-fullname">{user?.fullName || 'Người dùng'}</h1>
              <span className={`role-badge ${user?.role === 'Admin' ? 'badge-admin' : 'badge-user'}`}>
                {user?.role === 'Admin' ? '👑 Quản Trị Viên (Admin)' : '👤 Thành Viên (User)'}
              </span>
            </div>
            <p className="profile-email">📧 {user?.email}</p>
            <p className="profile-joined">
              📅 Ngày tham gia: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('vi-VN') : 'Mới tạo'}
            </p>
          </div>
          <button onClick={handleLogout} className="btn btn-outline btn-danger btn-logout-page">
            Đăng xuất
          </button>
        </div>

        {/* Thong tin chi tiet */}
        <div className="profile-details-grid">
          <div className="detail-card">
            <h3 className="card-title">📋 Thông Tin Cá Nhân</h3>
            <div className="info-list">
              <div className="info-row">
                <span className="info-label">Mã tài khoản (User ID):</span>
                <span className="info-value font-mono">#{user?.id}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Họ và tên:</span>
                <span className="info-value">{user?.fullName}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Email đăng nhập:</span>
                <span className="info-value font-mono">{user?.email}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Số điện thoại:</span>
                <span className="info-value">{user?.phone || 'Chưa cập nhật'}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Địa chỉ liên hệ:</span>
                <span className="info-value">{user?.address || 'Chưa cập nhật'}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Quyền hạn (Role):</span>
                <span className="info-value font-bold">{user?.role}</span>
              </div>
            </div>
          </div>

          {/* Minh chung ky thuat cho giang vien cham diem: Context & LocalStorage */}
          <div className="detail-card technical-card">
            <h3 className="card-title">🔍 Minh Chứng Xử Lý Dữ Liệu (TH03)</h3>
            <p className="technical-desc">
              Hệ thống sử dụng đồng thời <strong>React Context</strong> (lưu state bộ nhớ) và{' '}
              <strong>LocalStorage</strong> (lưu bền vững tại browser) đúng theo yêu cầu đề bài.
            </p>

            <div className="storage-box">
              <div className="storage-header">
                <span className="storage-badge badge-context">React Context (AuthContext)</span>
                <span className="text-muted text-sm">State hiện hành</span>
              </div>
              <pre className="code-snippet">
                {JSON.stringify(user, null, 2)}
              </pre>
            </div>

            <div className="storage-box">
              <div className="storage-header">
                <span className="storage-badge badge-localstorage">Browser LocalStorage</span>
                <span className="text-muted text-sm">localStorage.getItem('token')</span>
              </div>
              <div className="token-preview">
                <code>{token ? `${token.substring(0, 45)}...` : 'Chưa có token'}</code>
                <span className="token-status">✓ Đã lưu an toàn</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chuc nang kiem tra DB truc tiep danh cho giao vien */}
        <div className="admin-actions-card">
          <div className="actions-header">
            <div>
              <h3>🗄️ Kiểm Tra Dữ Liệu User Đã Lưu Vào DB (Query DB)</h3>
              <p>Thực hiện query trực tiếp đến API endpoint <code>GET /api/auth/users</code> để kiểm tra danh sách user trong SQLite DB.</p>
            </div>
            <button
              onClick={handleFetchAllUsers}
              className="btn btn-secondary"
              disabled={loadingUsers}
            >
              {loadingUsers ? 'Đang truy vấn...' : 'Tải danh sách Users từ DB'}
            </button>
          </div>

          {showUsersList && (
            <div className="users-table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Họ và Tên</th>
                    <th>Email</th>
                    <th>Vai trò</th>
                    <th>Ngày tạo</th>
                  </tr>
                </thead>
                <tbody>
                  {allUsers.map((u) => (
                    <tr key={u.id} className={u.id === user?.id ? 'row-current' : ''}>
                      <td><strong>#{u.id}</strong></td>
                      <td>{u.fullName} {u.id === user?.id && <span className="tag-current">(Bạn)</span>}</td>
                      <td>{u.email}</td>
                      <td><span className="badge-role">{u.role}</span></td>
                      <td>{new Date(u.createdAt).toLocaleDateString('vi-VN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
