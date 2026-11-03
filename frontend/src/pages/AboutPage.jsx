import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="page-header">
        <span className="badge">Về chúng tôi</span>
        <h1 className="page-title">Giới Thiệu Về ComicStore</h1>
        <p className="page-subtitle">
          Khám phá câu chuyện hình thành và sứ mệnh mang những bộ truyện tranh đặc sắc nhất đến tay độc giả Việt Nam.
        </p>
      </div>

      <div className="about-content">
        <div className="about-card">
          <h2>📖 Câu Chuyện Của Chúng Tôi</h2>
          <p>
            ComicStore được thành lập với niềm đam mê cháy bỏng dành cho thế giới truyện tranh Manga, Comic và Webtoon. 
            Từ một nhóm bạn trẻ yêu thích những trang sách của One Piece, Doraemon, Naruto, chúng tôi đã xây dựng nên 
            một nền tảng hiện đại giúp độc giả dễ dàng tiếp cận những tác phẩm có bản quyền với chất lượng in ấn tốt nhất.
          </p>
          <p>
            Đây cũng là đề tài thực hành môn <strong>Lập Trình Web (TH03)</strong> kết hợp kiến trúc Fullstack:
            giao diện hiện đại sử dụng ReactJS với Vite và hệ thống Backend mạnh mẽ viết bằng ASP.NET Core Web API cùng Entity Framework Core.
          </p>
        </div>

        <div className="about-grid">
          <div className="info-card">
            <h3>🎯 Sứ Mệnh</h3>
            <p>
              Tạo nên không gian kết nối cộng đồng người yêu thích truyện tranh tại Việt Nam, tôn trọng giá trị bản quyền và công sức của các tác giả, họa sĩ.
            </p>
          </div>
          <div className="info-card">
            <h3>🌟 Tầm Nhìn</h3>
            <p>
              Trở thành hệ thống bán lẻ và phân phối truyện tranh trực tuyến số 1 tại Việt Nam, mang đến trải nghiệm mua sắm mượt mà trên mọi thiết bị.
            </p>
          </div>
          <div className="info-card">
            <h3>💡 Giá Trị Cốt Lõi</h3>
            <p>
              Chất lượng đỉnh cao - Tận tâm với độc giả - Minh bạch nguồn gốc - Ứng dụng công nghệ phần mềm tiên tiến nhất.
            </p>
          </div>
        </div>

        <div className="tech-stack-card">
          <h2>💻 Kiến Trúc Công Nghệ Dự Án (TH03 - LTW)</h2>
          <div className="tech-columns">
            <div className="tech-col">
              <h4>🎨 Frontend (React + Vite)</h4>
              <ul>
                <li><strong>Vite 6:</strong> Bundler siêu tốc, Hot Module Replacement (HMR).</li>
                <li><strong>React 18:</strong> Component-based architecture, Hooks (useState, useEffect, useContext).</li>
                <li><strong>React Router DOM:</strong> Điều hướng đa trang (/about-us, /comics, /login, /register, /profile).</li>
                <li><strong>Axios:</strong> Xử lý HTTP request với đầy đủ GET, POST, PUT, DELETE và Interceptor tự động đính kèm Token.</li>
                <li><strong>React Context API:</strong> Quản lý trạng thái xác thực toàn cục (AuthContext).</li>
                <li><strong>LocalStorage:</strong> Lưu trữ token và thông tin user an toàn ở trình duyệt client.</li>
              </ul>
            </div>

            <div className="tech-col">
              <h4>⚙️ Backend (ASP.NET Core 8 Web API)</h4>
              <ul>
                <li><strong>ASP.NET Core 8:</strong> Hiệu năng cao, bảo mật, chuẩn RESTful API.</li>
                <li><strong>Entity Framework Core:</strong> ORM mapping dữ liệu, tự động tạo migrations và schema.</li>
                <li><strong>SQLite Database:</strong> Cơ sở dữ liệu nhẹ, tự động migrate khi chạy ứng dụng.</li>
                <li><strong>Bảo mật mật khẩu:</strong> Băm mật khẩu bằng thuật toán PBKDF2 với SHA256 và Salt 100.000 vòng lặp.</li>
                <li><strong>JWT Authentication:</strong> Phát sinh Bearer Token cho các phiên làm việc của người dùng.</li>
                <li><strong>Swagger UI:</strong> Hỗ trợ test trực quan các endpoint API.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="about-cta">
          <h3>Sẵn sàng trải nghiệm cùng chúng tôi?</h3>
          <p>Tạo tài khoản ngay hôm nay để nhận thông báo về những đầu truyện mới nhất.</p>
          <div className="cta-buttons">
            <Link to="/register" className="btn btn-primary">Đăng ký thành viên</Link>
            <Link to="/comics" className="btn btn-outline">Xem kho truyện</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
