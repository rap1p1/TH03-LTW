# BÀI TẬP THỰC HÀNH SỐ 3 - LẬP TRÌNH WEB

## Đề tài: Comic Store - Hệ Thống Cửa Hàng Truyện Tranh

- **Sinh viên:** rap1p1
- **GitHub Repository:** [https://github.com/rap1p1/TH03-LTW](https://github.com/rap1p1/TH03-LTW)
- **Môn học:** Lập Trình Web (LTW)

---

## 📌 Tổng Quan & Mục Tiêu Đề Bài

Bài tập thực hành số 3 là sự kết hợp hoàn chỉnh giữa **Bài tập số 1** (Frontend ReactJS + Vite + React Router + CSS) và **Bài tập số 2** (Backend ASP.NET Core Web API + EF Core + Database + Axios CRUD):

1. **Kết hợp bài tập số 1 và bài tập số 2:**
   - **Frontend:** Xây dựng bằng ReactJS với Vite, sử dụng `react-router-dom` để điều hướng đa trang (Trang chủ `/`, Giới thiệu `/about-us`, Kho truyện `/comics`, Đăng nhập `/login`, Đăng ký `/register`, Hồ sơ cá nhân `/profile`).
   - **Backend:** Xây dựng bằng ASP.NET Core 8 Web API, sử dụng Entity Framework Core với SQLite (tự động migrate & seed dữ liệu khi chạy).
   - **Giao tiếp:** Sử dụng thư viện `Axios` với đầy đủ các phương thức `GET`, `POST`, `PUT`, `DELETE` và Request Interceptor tự động gắn Bearer Token.
2. **Luồng Đăng ký (Register):**
   - Nhập thông tin: Họ và tên, Email, Mật khẩu, Nhập lại mật khẩu, Số điện thoại, Địa chỉ.
   - **Validate dữ liệu 2 lớp:**
     - *Client-side:* Kiểm tra bắt buộc nhập, định dạng Email (Regex), độ dài mật khẩu (>= 6 ký tự), kiểm tra mật khẩu xác nhận trùng khớp.
     - *Server-side:* Sử dụng Data Annotations (`[Required]`, `[EmailAddress]`, `[MinLength]`, `[Compare]`) và kiểm tra trùng lặp email trong Database.
   - Băm mật khẩu an toàn bằng thuật toán **PBKDF2 với SHA256** (100.000 vòng lặp + Salt ngẫu nhiên 128-bit).
   - Lưu thông tin người dùng vào Database qua Entity Framework Core.
3. **Luồng Đăng nhập (Login):**
   - Nhập thông tin đăng nhập (Email, Mật khẩu).
   - Validate định dạng dữ liệu đầu vào.
   - **Query DB:** Truy vấn tìm người dùng theo Email trong Database (`_context.Users.FirstOrDefaultAsync(...)`).
   - Kiểm tra và xác thực mật khẩu băm (Password Hash Verification).
   - Phát sinh JSON Web Token (JWT) và trả về thông tin người dùng an toàn (không lộ password hash).
4. **Quản lý Trạng thái Xác thực (Context & LocalStorage):**
   - Sử dụng **React Context API (`AuthContext`)** để quản lý trạng thái đăng nhập toàn cục trong ứng dụng (`user`, `token`, `isAuthenticated`, `login`, `register`, `logout`).
   - Sử dụng **LocalStorage của trình duyệt** (`localStorage.setItem('token', ...)`, `localStorage.setItem('user', ...)`) để lưu trữ bền vững phiên đăng nhập, giữ nguyên trạng thái khi reload (F5) trang.
   - Tự động hiển thị tên người dùng và vai trò trên thanh Header Navbar (`Xin chào, {user.fullName}`).
   - Chức năng Đăng xuất (`logout`): Xóa dữ liệu trong cả React Context và LocalStorage, chuyển hướng về trang Đăng nhập.
   - Định tuyến bảo vệ (**ProtectedRoute**): Bảo vệ trang cá nhân `/profile`, tự động chuyển hướng về `/login` nếu chưa đăng nhập.

---

## 🗂️ Cấu Trúc Thư Mục Dự Án

```
TH03-LTW/
├── backend/
│   └── ComicStore.API/              # ASP.NET Core 8 Web API
│       ├── Controllers/
│       │   ├── AuthController.cs    # Endpoints: POST /register, POST /login, GET /me, GET /users
│       │   ├── ComicsController.cs  # Endpoints: GET, POST, PUT, DELETE (kết hợp từ TH02)
│       │   └── OrdersController.cs  # Endpoints quản lý đơn hàng
│       ├── Data/
│       │   ├── AppDbContext.cs      # EF Core DbContext cấu hình Users, Comics, Orders
│       │   └── DbInitializer.cs     # Tự động tạo DB và seed tài khoản Admin, User, Comics
│       ├── DTOs/
│       │   ├── RegisterDto.cs       # DTO Đăng ký + Data Annotations validation
│       │   ├── LoginDto.cs          # DTO Đăng nhập + validation
│       │   ├── UserDto.cs           # DTO trả về thông tin người dùng an toàn
│       │   └── AuthResponseDto.cs   # DTO phản hồi gồm Token + User info
│       ├── Migrations/              # EF Core Migrations
│       ├── Models/
│       │   ├── User.cs              # Entity Người dùng (Id, Email, PasswordHash, FullName, Role...)
│       │   ├── Comic.cs             # Entity Truyện tranh
│       │   └── Order.cs             # Entity Đơn hàng & Chi tiết đơn hàng
│       ├── Services/
│       │   ├── IPasswordHasher.cs   # Interface băm & xác thực mật khẩu
│       │   ├── PasswordHasher.cs    # Cài đặt PBKDF2/SHA256 chuẩn bảo mật cao
│       │   ├── IJwtService.cs       # Interface tạo Token JWT
│       │   └── JwtService.cs        # Cài đặt JWT phát sinh token kèm Claims
│       ├── appsettings.json         # Chuỗi kết nối SQLite & Cấu hình JWT
│       ├── ComicStore.API.csproj    # File cấu hình project .NET 8
│       └── Program.cs               # Cấu hình DI, CORS, JWT Auth, Swagger, Auto-Migrate
├── frontend/                        # React + Vite Client
│   ├── src/
│   │   ├── api/
│   │   │   ├── axiosClient.js       # Cấu hình Axios instance + Interceptors gắn Token
│   │   │   ├── authApi.js           # Gọi API /auth/register, /auth/login, /auth/users
│   │   │   └── comicApi.js          # Gọi API CRUD /comics (GET, POST, PUT, DELETE)
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Thanh điều hướng hiển thị trạng thái đăng nhập
│   │   │   ├── Footer.jsx           # Footer chân trang
│   │   │   └── ProtectedRoute.jsx   # Route bảo vệ trang yêu cầu đăng nhập
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # React Context + LocalStorage đồng bộ trạng thái Auth
│   │   ├── pages/
│   │   │   ├── HomePage.jsx         # Trang chủ với Banner và danh sách truyện (Axios GET)
│   │   │   ├── AboutPage.jsx        # Trang giới thiệu /about-us (theo yêu cầu Bài 1)
│   │   │   ├── LoginPage.jsx        # Trang đăng nhập có Validate & Quick-login test
│   │   │   ├── RegisterPage.jsx     # Trang đăng ký có Validate đa trường
│   │   │   ├── ComicsPage.jsx       # Quản lý truyện: GET, POST, PUT, DELETE bằng Axios (Bài 2)
│   │   │   └── ProfilePage.jsx      # Trang cá nhân + Minh chứng Context & LocalStorage
│   │   ├── App.jsx                  # Cấu hình React Router (BrowserRouter, Routes, Route)
│   │   ├── App.css                  # Toàn bộ định dạng giao diện hiện đại
│   │   ├── index.css                # CSS Variables & Reset
│   │   └── main.jsx                 # Entry point bọc AuthProvider & BrowserRouter
│   ├── index.html                   # HTML gốc
│   ├── package.json                 # Khai báo thư viện (react, react-router-dom, axios, vite...)
│   └── vite.config.js               # Cấu hình Vite chạy cổng 3000
├── .gitignore                       # Bỏ qua bin, obj, node_modules, dist...
└── README.md                        # Tài liệu hướng dẫn chi tiết
```

---

## ⚡ Hướng Dẫn Cài Đặt & Chạy Ứng Dụng

### Yêu Cầu Môi Trường
- **.NET 8 SDK** (để chạy Backend): [https://dotnet.microsoft.com/download](https://dotnet.microsoft.com/download)
- **Node.js (>= 18)** & **npm** (để chạy Frontend): [https://nodejs.org/](https://nodejs.org/)

---

### Bước 1: Khởi Chạy Backend (ASP.NET Core Web API)

Mở terminal thứ nhất và di chuyển vào thư mục backend:

```bash
cd backend/ComicStore.API
```

Khôi phục các thư viện NuGet:

```bash
dotnet restore
```

Khởi chạy server backend:

```bash
dotnet run
```

> **Ghi chú tự động hóa:** Backend đã được tích hợp sẵn `DbInitializer.Initialize(db, hasher)` trong `Program.cs`. Khi chạy lần đầu, ứng dụng sẽ **tự động tạo file database SQLite `comicstore.db`** và nạp sẵn tài khoản mẫu cùng dữ liệu truyện tranh.

- **Backend API chạy tại:** `http://localhost:5000`
- **Tài liệu Swagger UI:** `http://localhost:5000/swagger`

---

### Bước 2: Khởi Chạy Frontend (React + Vite)

Mở terminal thứ hai và di chuyển vào thư mục frontend:

```bash
cd frontend
```

Cài đặt các gói phụ thuộc:

```bash
npm install
```

Khởi chạy máy chủ phát triển Vite:

```bash
npm run dev
```

- **Frontend chạy tại:** `http://localhost:3000` (đúng chuẩn theo yêu cầu bài thực hành số 1).

---

## 🔑 Tài Khoản Mẫu Để Kiểm Tra Nhanh (Seed Data)

Trang Đăng nhập đã có sẵn các nút **"⚡ Tài khoản test nhanh"** để người chấm có thể bấm 1 click là điền sẵn thông tin:

| Loại tài khoản | Email | Mật khẩu | Quyền (Role) | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Quản trị viên** | `admin@comicstore.com` | `Admin@123` | **Admin** | Toàn quyền quản trị hệ thống |
| **Khách hàng** | `user@comicstore.com` | `User@123` | **User** | Người dùng thành viên thông thường |

Bạn cũng có thể tự do bấm vào **"Đăng ký"** để tạo tài khoản mới với email cá nhân của mình!

---

## 🔍 Chi Tiết Kỹ Thuật Đạt Chuẩn Đề Bài

### 1. Luồng Đăng Ký (Register Flow)
- Người dùng nhập: Họ và tên, Email, Mật khẩu, Nhập lại mật khẩu, Số điện thoại, Địa chỉ.
- **Validation tại Client (`RegisterPage.jsx`):**
  - Họ tên không được rỗng (tối thiểu 2 ký tự).
  - Email phải đúng chuẩn định dạng regex RFC: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
  - Mật khẩu tối thiểu 6 ký tự.
  - Mật khẩu nhập lại phải khớp 100% với mật khẩu chính.
- Gửi yêu cầu qua Axios: `POST /api/auth/register`.
- **Validation & Xử lý tại Backend (`AuthController.cs`):**
  - Kiểm tra `ModelState.IsValid`.
  - Chuẩn hóa email (`Trim().ToLower()`) và query database:
    ```csharp
    var exists = await _context.Users.AnyAsync(u => u.Email.ToLower() == normalizedEmail);
    if (exists) return BadRequest(new { message = "Email này đã được sử dụng..." });
    ```
  - Băm mật khẩu bằng PBKDF2:
    ```csharp
    var passwordHash = _hasher.Hash(dto.Password);
    ```
  - Lưu vào Database: `_context.Users.Add(user); await _context.SaveChangesAsync();`.
  - Trả về mã HTTP `201 Created` kèm token JWT và thông tin user.
- **Frontend tiếp nhận:**
  - `AuthContext` cập nhật state `user` và `token`.
  - Lưu `token` và `user` vào `localStorage`.
  - Tự động chuyển hướng đến `/profile` kèm thông báo thành công.

---

### 2. Luồng Đăng Nhập (Login Flow)
- Người dùng nhập Email và Mật khẩu.
- Client validate bắt buộc nhập và đúng cú pháp email.
- Gửi yêu cầu qua Axios: `POST /api/auth/login`.
- **Xử lý tại Backend (`AuthController.cs`):**
  - Query DB tìm người dùng:
    ```csharp
    var user = await _context.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == normalizedEmail);
    ```
  - Kiểm tra tồn tại và xác minh mã hash mật khẩu:
    ```csharp
    if (user == null || !_hasher.Verify(dto.Password, user.PasswordHash))
    {
        return Unauthorized(new { message = "Email hoặc mật khẩu không chính xác!" });
    }
    ```
  - Tạo Token JWT và trả về DTO an toàn.
- **Frontend tiếp nhận:**
  - Lưu Token vào `localStorage.setItem('token', token)`.
  - Lưu thông tin User vào `localStorage.setItem('user', JSON.stringify(user))`.
  - Context cập nhật state `isAuthenticated = true`.
  - Chuyển hướng người dùng về trang trước đó hoặc `/profile`.

---

### 3. Sử Dụng React Context & LocalStorage (`AuthContext.jsx`)
- Khởi tạo Context:
  ```javascript
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  ```
- Khi F5 (tải lại trang), Context tự động khôi phục phiên từ `localStorage`.
- Trên trang `/profile`, hệ thống hiển thị trực quan cả dữ liệu trong Context lẫn dữ liệu trong `localStorage` để minh chứng rõ ràng.

---

### 4. Kết Hợp Đầy Đủ Bài Tập 1 & Bài Tập 2
- **Bài tập 1 (React Router & Layout):**
  - Menu chuyển trang tức thời giữa `/` (Trang chủ) và `/about-us` (Trang giới thiệu).
  - Hỗ trợ truy cập trực tiếp bằng URL `http://localhost:3000/about-us`.
- **Bài tập 2 (CRUD với Axios & EF Core):**
  - Trang `/comics`:
    - **GET:** Tải danh sách truyện tranh từ database.
    - **POST:** Form modal thêm mới truyện tranh vào database.
    - **PUT:** Modal chỉnh sửa thông tin truyện tranh đã có.
    - **DELETE:** Nút xóa truyện tranh có hộp thoại xác nhận.
  - Tự động đính kèm `Bearer Token` vào Axios Interceptor trong mọi request.

---

## 📡 Danh Sách Các Endpoint API Chính

| Method | Endpoint | Quyền hạn | Mô tả |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Công khai | Đăng ký tài khoản mới & lưu vào DB |
| `POST` | `/api/auth/login` | Công khai | Đăng nhập & đối chiếu mật khẩu trong DB |
| `GET` | `/api/auth/me` | Đã đăng nhập | Lấy thông tin tài khoản hiện hành |
| `GET` | `/api/auth/users` | Đã đăng nhập | Lấy danh sách tài khoản đã đăng ký trong DB |
| `GET` | `/api/comics` | Công khai | Lấy danh sách toàn bộ truyện tranh |
| `GET` | `/api/comics/{id}` | Công khai | Lấy chi tiết một cuốn truyện theo ID |
| `POST` | `/api/comics` | Người dùng/Admin | Thêm cuốn truyện mới |
| `PUT` | `/api/comics/{id}` | Người dùng/Admin | Cập nhật thông tin truyện theo ID |
| `DELETE` | `/api/comics/{id}` | Người dùng/Admin | Xóa cuốn truyện theo ID |

---

*Dự án hoàn thành bởi sinh viên **rap1p1** theo yêu cầu Bài tập thực hành số 3.*
