import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { comicApi } from '../api/comicApi';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user, isAuthenticated } = useAuth();
  const [featuredComics, setFeaturedComics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComics = async () => {
      try {
        setLoading(true);
        // Goi API Backend qua Axios de lay danh sach truyen
        const data = await comicApi.getAll();
        setFeaturedComics(data.slice(0, 6)); // Lay toi da 6 truyen noi bat
        setError(null);
      } catch (err) {
        console.warn('Lỗi kết nối Backend:', err.message);
        setError('Chưa thể kết nối tới Backend API. Hãy chắc chắn Backend đang chạy tại http://localhost:5000');
        // Du lieu mau du phong neu backend chua khoi dong
        setFeaturedComics([
          {
            id: 1,
            title: 'One Piece Tập 1: Romance Dawn',
            author: 'Eiichiro Oda',
            genre: 'Shounen, Phiêu lưu',
            price: 35000,
            stock: 50,
            coverImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
          },
          {
            id: 2,
            title: 'Naruto Tập 1: Naruto Uzumaki',
            author: 'Masashi Kishimoto',
            genre: 'Ninja, Hành động',
            price: 30000,
            stock: 45,
            coverImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
          },
          {
            id: 3,
            title: 'Doraemon Tập 1: Mèo máy tương lai',
            author: 'Fujiko F. Fujio',
            genre: 'Hài hước, Thiếu nhi',
            price: 25000,
            stock: 100,
            coverImage: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchComics();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-tag">🔥 Cửa hàng truyện tranh hàng đầu Việt Nam</span>
          <h1 className="hero-title">
            Thế Giới Truyện Tranh <span className="text-gradient">Đỉnh Cao</span> Của Bạn
          </h1>
          <p className="hero-subtitle">
            Khám phá hàng ngàn tựa Manga, Comic, Webtoon bản quyền chất lượng cao với ưu đãi ngập tràn.
            Kết hợp hoàn hảo giữa React Vite Frontend và ASP.NET Core 8 Web API Backend.
          </p>

          <div className="hero-actions">
            {isAuthenticated ? (
              <Link to="/comics" className="btn btn-primary btn-lg">
                Khám phá kho truyện ngay ➔
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">
                  Đăng ký tài khoản ngay
                </Link>
                <Link to="/login" className="btn btn-outline btn-lg">
                  Đăng nhập
                </Link>
              </>
            )}
            <Link to="/about-us" className="btn btn-ghost btn-lg">
              Tìm hiểu thêm
            </Link>
          </div>

          {isAuthenticated && user && (
            <div className="welcome-banner">
              <span className="badge-online">● Đang đăng nhập</span>
              <p>Chào mừng trở lại, <strong>{user.fullName}</strong>! Bạn đang đăng nhập với quyền: <strong>{user.role}</strong>.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Comics Section */}
      <section className="featured-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Truyện Tranh Nổi Bật</h2>
            <p className="section-subtitle">Dữ liệu được lấy trực tiếp từ ASP.NET Core Web API qua Axios GET</p>
          </div>
          <Link to="/comics" className="view-all-link">
            Xem tất cả ({featuredComics.length}+) ➔
          </Link>
        </div>

        {error && (
          <div className="alert alert-warning">
            <span>ℹ️</span> {error}
          </div>
        )}

        {loading ? (
          <div className="loading-spinner">Đang tải dữ liệu truyện tranh từ server...</div>
        ) : (
          <div className="comic-grid">
            {featuredComics.map((comic) => (
              <div key={comic.id} className="comic-card">
                <div className="comic-cover-wrap">
                  <img
                    src={comic.coverImage || 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80'}
                    alt={comic.title}
                    className="comic-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80';
                    }}
                  />
                  <span className="comic-genre-badge">{comic.genre}</span>
                </div>
                <div className="comic-info">
                  <h3 className="comic-title">{comic.title}</h3>
                  <p className="comic-author">Tác giả: {comic.author}</p>
                  <p className="comic-desc">{comic.description}</p>
                  <div className="comic-footer">
                    <span className="comic-price">{Number(comic.price).toLocaleString('vi-VN')} đ</span>
                    <span className="comic-stock">Còn {comic.stock} cuốn</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Features highlight */}
      <section className="features-section">
        <h2 className="section-title text-center">Tại Sao Chọn ComicStore?</h2>
        <div className="features-grid">
          <div className="feature-box">
            <div className="feature-icon">💎</div>
            <h3>100% Bản Quyền Chính Hãng</h3>
            <p>Cam kết tất cả truyện tranh đều có bản quyền xuất bản chính thức, bản in giấy cao cấp, màu sắc trung thực.</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon">⚡</div>
            <h3>Giao Hàng Thần Tốc</h3>
            <p>Đóng gói cẩn thận bằng bóng khí, giao hàng toàn quốc trong vòng 24-48 giờ làm việc.</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon">🛡️</div>
            <h3>Bảo Mật & An Toàn</h3>
            <p>Hệ thống xác thực mã hóa mật khẩu PBKDF2/SHA256, lưu trữ an toàn với ASP.NET Core & SQLite.</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon">🎁</div>
            <h3>Tích Điểm Đổi Quà</h3>
            <p>Đăng ký tài khoản thành viên để nhận ngay voucher giảm 20% cho đơn hàng đầu tiên.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
