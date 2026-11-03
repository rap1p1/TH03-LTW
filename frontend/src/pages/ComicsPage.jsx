import React, { useState, useEffect } from 'react';
import { comicApi } from '../api/comicApi';
import { useAuth } from '../context/AuthContext';

export default function ComicsPage() {
  const { user, isAuthenticated } = useAuth();

  const [comics, setComics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  // Modal / Form state
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    id: 0,
    title: '',
    author: '',
    genre: '',
    price: '',
    stock: '',
    description: '',
    coverImage: '',
  });

  // Search state
  const [searchTerm, setSearchTerm] = useState('');

  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3500);
  };

  // 1. GET: Lay danh sach comics tu Backend qua Axios
  const loadComics = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await comicApi.getAll();
      setComics(data);
    } catch (err) {
      setError(err.message || 'Lỗi khi tải danh sách truyện tranh.');
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComics();
  }, []);

  // Mo modal them moi
  const handleOpenCreateModal = () => {
    setIsEditing(false);
    setFormData({
      id: 0,
      title: '',
      author: '',
      genre: 'Shounen',
      price: '',
      stock: '',
      description: '',
      coverImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    });
    setShowModal(true);
  };

  // Mo modal sua (PUT)
  const handleOpenEditModal = (comic) => {
    setIsEditing(true);
    setFormData({
      id: comic.id,
      title: comic.title,
      author: comic.author,
      genre: comic.genre,
      price: comic.price,
      stock: comic.stock,
      description: comic.description || '',
      coverImage: comic.coverImage || '',
    });
    setShowModal(true);
  };

  // 2. POST & PUT: Xu ly luu truyen tranh
  const handleSubmitComic = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.author.trim() || !formData.price) {
      showToast('Vui lòng điền đầy đủ Tên truyện, Tác giả và Giá bán.', 'error');
      return;
    }

    try {
      const payload = {
        title: formData.title.trim(),
        author: formData.author.trim(),
        genre: formData.genre.trim(),
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock) || 0,
        description: formData.description.trim(),
        coverImage: formData.coverImage.trim() || null,
      };

      if (isEditing) {
        // Axios PUT: Cap nhat
        payload.id = formData.id;
        await comicApi.update(formData.id, payload);
        showToast(`Đã cập nhật thành công cuốn: "${payload.title}" (Axios PUT)`, 'success');
      } else {
        // Axios POST: Them moi
        await comicApi.create(payload);
        showToast(`Đã thêm mới thành công: "${payload.title}" (Axios POST)`, 'success');
      }

      setShowModal(false);
      loadComics();
    } catch (err) {
      showToast('Lỗi thao tác: ' + err.message, 'error');
    }
  };

  // 3. DELETE: Xoa truyen tranh bang Axios
  const handleDeleteComic = async (id, title) => {
    if (!window.confirm(`Bạn có chắc chắn muốn xóa cuốn truyện "${title}" (ID: ${id}) không?`)) {
      return;
    }

    try {
      await comicApi.delete(id);
      showToast(`Đã xóa truyện "${title}" thành công! (Axios DELETE)`, 'success');
      loadComics();
    } catch (err) {
      showToast('Lỗi khi xóa: ' + err.message, 'error');
    }
  };

  const filteredComics = comics.filter((c) =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="comics-page">
      {/* Toast Notification */}
      {notification.show && (
        <div className={`toast-notification ${notification.type}`}>
          {notification.type === 'success' ? '✅ ' : '❌ '} {notification.message}
        </div>
      )}

      <div className="page-header-flex">
        <div>
          <span className="badge">Bài tập 2 + Bài tập 3</span>
          <h1 className="page-title">Kho Truyện & Quản Lý CRUD</h1>
          <p className="page-subtitle">
            Minh họa toàn diện các phương thức <strong>GET, POST, PUT, DELETE</strong> bằng Axios kết nối tới ASP.NET Core API.
          </p>
        </div>
        <button onClick={handleOpenCreateModal} className="btn btn-primary btn-add-comic">
          ➕ Thêm Truyện Mới (POST)
        </button>
      </div>

      {/* Search bar & Refresh */}
      <div className="table-controls">
        <div className="search-wrap">
          <input
            type="text"
            placeholder="Tìm theo tên truyện, tác giả, thể loại..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button onClick={loadComics} className="btn btn-outline" title="Tải lại từ server">
          🔄 Tải lại dữ liệu (GET)
        </button>
      </div>

      {/* Main Table */}
      {loading ? (
        <div className="loading-state">Đang tải danh sách truyện qua Axios GET...</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : filteredComics.length === 0 ? (
        <div className="empty-state">
          <p>Không tìm thấy cuốn truyện nào phù hợp.</p>
        </div>
      ) : (
        <div className="table-card">
          <table className="table comic-table">
            <thead>
              <tr>
                <th style={{ width: '60px' }}>Ảnh</th>
                <th>Tên truyện</th>
                <th>Tác giả</th>
                <th>Thể loại</th>
                <th>Giá bán</th>
                <th>Tồn kho</th>
                <th style={{ textAlign: 'center', width: '180px' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredComics.map((comic) => (
                <tr key={comic.id}>
                  <td>
                    <img
                      src={comic.coverImage || 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80'}
                      alt={comic.title}
                      className="table-thumb"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80';
                      }}
                    />
                  </td>
                  <td>
                    <strong>{comic.title}</strong>
                    <div className="text-muted text-sm">{comic.description}</div>
                  </td>
                  <td>{comic.author}</td>
                  <td><span className="badge-genre">{comic.genre}</span></td>
                  <td className="price-tag font-bold">{Number(comic.price).toLocaleString('vi-VN')} đ</td>
                  <td>
                    <span className={comic.stock > 10 ? 'stock-ok' : 'stock-low'}>
                      {comic.stock} cuốn
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleOpenEditModal(comic)}
                        className="btn-action btn-edit"
                        title="Chỉnh sửa truyện (Axios PUT)"
                      >
                        Sửa (PUT)
                      </button>
                      <button
                        onClick={() => handleDeleteComic(comic.id, comic.title)}
                        className="btn-action btn-delete"
                        title="Xóa truyện (Axios DELETE)"
                      >
                        Xóa (DELETE)
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Them / Sua Truyen */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{isEditing ? '✏️ Chỉnh Sửa Truyện Tranh (PUT)' : '➕ Thêm Truyện Mới (POST)'}</h2>
              <button onClick={() => setShowModal(false)} className="btn-close">✕</button>
            </div>
            <form onSubmit={handleSubmitComic} className="modal-form">
              <div className="form-group">
                <label className="form-label">Tên truyện <span className="text-danger">*</span></label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="VD: One Piece Tập 2"
                  className="form-input"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Tác giả <span className="text-danger">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="VD: Eiichiro Oda"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Thể loại</label>
                  <input
                    type="text"
                    value={formData.genre}
                    onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                    placeholder="VD: Shounen, Hành động"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Giá bán (VNĐ) <span className="text-danger">*</span></label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="1000"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="35000"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Số lượng tồn kho</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    placeholder="50"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">URL Ảnh Bìa</label>
                <input
                  type="url"
                  value={formData.coverImage}
                  onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                  placeholder="https://..."
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Mô tả tóm tắt</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Giới thiệu nội dung tập truyện..."
                  className="form-input"
                />
              </div>

              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">
                  Hủy bỏ
                </button>
                <button type="submit" className="btn btn-primary">
                  {isEditing ? 'Lưu thay đổi (PUT)' : 'Thêm mới vào DB (POST)'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
