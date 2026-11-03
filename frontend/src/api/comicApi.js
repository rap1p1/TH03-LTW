import axiosClient from './axiosClient';

export const comicApi = {
  /**
   * Lấy danh sách truyện tranh (GET /api/comics)
   */
  getAll: () => {
    return axiosClient.get('/comics');
  },

  /**
   * Lấy thông tin chi tiết một cuốn truyện (GET /api/comics/{id})
   */
  getById: (id) => {
    return axiosClient.get(`/comics/${id}`);
  },

  /**
   * Thêm truyện tranh mới (POST /api/comics)
   */
  create: (comicData) => {
    return axiosClient.post('/comics', comicData);
  },

  /**
   * Cập nhật thông tin truyện tranh (PUT /api/comics/{id})
   */
  update: (id, comicData) => {
    return axiosClient.put(`/comics/${id}`, comicData);
  },

  /**
   * Xóa truyện tranh (DELETE /api/comics/{id})
   */
  delete: (id) => {
    return axiosClient.delete(`/comics/${id}`);
  },
};
