import axiosClient from './axiosClient';

export const authApi = {
  /**
   * Đăng ký tài khoản mới (POST /api/auth/register)
   * Nhận thông tin: fullName, email, password, confirmPassword, phone, address
   */
  register: (data) => {
    return axiosClient.post('/auth/register', data);
  },

  /**
   * Đăng nhập (POST /api/auth/login)
   * Nhận thông tin: email, password
   * Trả về: { token, user: { id, email, fullName, role, ... }, message }
   */
  login: (data) => {
    return axiosClient.post('/auth/login', data);
  },

  /**
   * Lấy thông tin tài khoản hiện tại (GET /api/auth/me)
   */
  getMe: (email) => {
    return axiosClient.get('/auth/me', {
      params: email ? { email } : undefined,
    });
  },

  /**
   * Lấy danh sách tất cả người dùng (GET /api/auth/users)
   */
  getUsers: () => {
    return axiosClient.get('/auth/users');
  },
};
