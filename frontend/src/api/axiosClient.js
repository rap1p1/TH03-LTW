import axios from 'axios';

// Backend ASP.NET Core API URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const axiosClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Tu dong gan Bearer Token tu localStorage vao Header
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Xu ly data tra ve va format loi
axiosClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    let errorMessage = 'Đã xảy ra lỗi không xác định. Vui lòng thử lại!';

    if (error.response) {
      // Backend tra ve response loi
      const data = error.response.data;
      if (typeof data === 'string') {
        errorMessage = data;
      } else if (data && data.message) {
        errorMessage = data.message;
      } else if (data && data.errors) {
        // Validation errors tu ModelState ASP.NET
        const firstKey = Object.keys(data.errors)[0];
        errorMessage = data.errors[firstKey][0] || 'Dữ liệu không hợp lệ!';
      } else if (error.response.status === 401) {
        errorMessage = 'Phiên đăng nhập đã hết hạn hoặc không có quyền truy cập.';
      } else if (error.response.status === 404) {
        errorMessage = 'Không tìm thấy tài nguyên yêu cầu (404).';
      }
    } else if (error.request) {
      // Khong the ket noi toi Backend
      errorMessage = 'Không thể kết nối đến Backend API (http://localhost:5000). Hãy kiểm tra xem Backend đã chạy chưa!';
    } else {
      errorMessage = error.message;
    }

    return Promise.reject(new Error(errorMessage));
  }
);

export default axiosClient;
