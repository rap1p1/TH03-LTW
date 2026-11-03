import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <div className="footer-logo">
            <span className="logo-icon">📚</span>
            <span className="logo-text">Comic<span className="text-primary">Store</span></span>
          </div>
          <p className="footer-desc">
            Hệ thống phân phối và quản lý truyện tranh bản quyền hàng đầu. Nơi hội tụ các tựa manga, comic đình đám thế giới.
          </p>
          <p className="footer-badge">Bài tập thực hành số 3 - Lập trình Web</p>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Khám phá</h4>
          <ul className="footer-links">
            <li><Link to="/">Trang chủ</Link></li>
            <li><Link to="/about-us">Về chúng tôi (About Us)</Link></li>
            <li><Link to="/comics">Danh mục truyện tranh</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Tài khoản</h4>
          <ul className="footer-links">
            <li><Link to="/login">Đăng nhập</Link></li>
            <li><Link to="/register">Đăng ký thành viên</Link></li>
            <li><Link to="/profile">Hồ sơ cá nhân</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Công nghệ sử dụng</h4>
          <div className="tech-tags">
            <span className="tag">ASP.NET Core 8</span>
            <span className="tag">Entity Framework Core</span>
            <span className="tag">SQLite</span>
            <span className="tag">React + Vite</span>
            <span className="tag">React Router DOM</span>
            <span className="tag">Axios</span>
            <span className="tag">React Context</span>
            <span className="tag">LocalStorage</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Comic Store - Sinh viên: <strong>rap1p1</strong> | Bài tập thực hành số 3 - Lập trình Web</p>
      </div>
    </footer>
  );
}
