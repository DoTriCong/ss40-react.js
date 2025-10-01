# E-commerce Admin Dashboard

Ứng dụng quản lý sản phẩm và danh mục với các tính năng CRUD đầy đủ, tích hợp Cloudinary để upload ảnh.

## 🚀 Tính năng

### ✅ Quản lý danh mục
- ➕ Thêm mới danh mục
- ✏️ Sửa danh mục
- 🗑️ Xóa danh mục  
- 🔍 Tìm kiếm theo tên
- 🔧 Lọc theo trạng thái (Hoạt động/Ngừng hoạt động)
- 📄 Phân trang danh sách

### ✅ Quản lý sản phẩm
- ➕ Thêm mới sản phẩm
- ✏️ Sửa sản phẩm
- 🗑️ Xóa sản phẩm
- 🔍 Tìm kiếm theo tên và mã sản phẩm
- 🔧 Lọc theo trạng thái
- 📄 Phân trang danh sách
- 📷 Upload ảnh với Cloudinary

## 🛠️ Công nghệ sử dụng

### Frontend
- **React.js** với TypeScript
- **Ant Design** - UI Framework
- **Tailwind CSS** - Styling
- **Axios** - HTTP Client
- **Vite** - Build Tool

### Backend  
- **Node.js** với Express.js
- **Mock API** với dữ liệu tạm thời
- **Cloudinary** - Image Upload & Management
- **Multer** - File Upload Middleware
- **CORS** - Cross-Origin Resource Sharing

## 📦 Cài đặt và chạy

### 1. Clone repository
\`\`\`bash
git clone <repository-url>
cd SS40
\`\`\`

### 2. Cài đặt dependencies

#### Frontend
\`\`\`bash
npm install
\`\`\`

#### Backend  
\`\`\`bash
cd server
npm install
\`\`\`

### 3. Cấu hình Cloudinary

Tạo tài khoản tại [Cloudinary](https://cloudinary.com/) và lấy thông tin:

Sửa file \`server/.env\`:
\`\`\`env
CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here  
CLOUDINARY_API_SECRET=your_api_secret_here
\`\`\`

### 4. Chạy ứng dụng

#### Chạy Backend (Terminal 1)
\`\`\`bash
cd server
npm run dev
# Server chạy tại http://localhost:3001
\`\`\`

#### Chạy Frontend (Terminal 2)
\`\`\`bash
npm run dev  
# Frontend chạy tại http://localhost:5173
\`\`\`

## 📁 Cấu trúc dự án

\`\`\`
SS40/
├── src/
│   ├── components/         # Shared components
│   ├── layouts/           # Layout components  
│   ├── pages/             # Page components
│   │   ├── Categories.tsx # Trang quản lý danh mục
│   │   └── Products.tsx   # Trang quản lý sản phẩm
│   ├── services/          # API services
│   │   ├── api.ts         # Categories & Products API
│   │   └── upload.ts      # Cloudinary upload API
│   └── main.tsx          # App entry point
├── server/
│   ├── index.js          # Express server
│   ├── cloudinary.js     # Cloudinary config
│   └── .env             # Environment variables
└── package.json
\`\`\`

## 🔗 API Endpoints

### Categories
- \`GET /api/categories\` - Lấy danh sách danh mục
- \`POST /api/categories\` - Tạo danh mục mới
- \`PUT /api/categories/:id\` - Cập nhật danh mục
- \`DELETE /api/categories/:id\` - Xóa danh mục

### Products  
- \`GET /api/products\` - Lấy danh sách sản phẩm
- \`POST /api/products\` - Tạo sản phẩm mới
- \`PUT /api/products/:id\` - Cập nhật sản phẩm
- \`DELETE /api/products/:id\` - Xóa sản phẩm

### Upload
- \`POST /api/upload\` - Upload ảnh lên Cloudinary
- \`DELETE /api/upload/:public_id\` - Xóa ảnh từ Cloudinary

## 📋 Query Parameters

Tất cả API GET hỗ trợ:
- \`page\` - Số trang (mặc định: 1)
- \`limit\` - Số item trên trang (mặc định: 5) 
- \`search\` - Tìm kiếm theo tên
- \`status\` - Lọc theo trạng thái ('active' hoặc 'inactive')

Ví dụ: \`GET /api/products?page=1&limit=10&search=iphone&status=active\`

## 🎯 Hướng dẫn sử dụng

### Quản lý danh mục
1. Truy cập trang "Danh mục" từ sidebar
2. Click "Thêm mới" để tạo danh mục
3. Sử dụng ô tìm kiếm và bộ lọc trạng thái
4. Click "Sửa" hoặc "Xóa" cho từng danh mục

### Quản lý sản phẩm  
1. Truy cập trang "Sản phẩm" từ sidebar
2. Click "Thêm mới" để tạo sản phẩm
3. Upload ảnh bằng cách:
   - Nhập URL ảnh trực tiếp, HOẶC
   - Click "Upload ảnh (Cloudinary)" để upload file
4. Sử dụng tìm kiếm và lọc như danh mục

## 🔧 Lưu ý kỹ thuật

- Dữ liệu hiện tại lưu trong memory (sẽ mất khi restart server)
- Để production, cần thay thế bằng database thực (MongoDB, PostgreSQL, etc.)
- File .env chứa thông tin nhạy cảm, không commit lên git
- Upload ảnh được resize tự động (800x600) bởi Cloudinary

## 📝 TODO

- [ ] Tích hợp database thực
- [ ] Authentication & Authorization  
- [ ] Validation schema với Joi/Yup
- [ ] Unit tests
- [ ] Docker containerization
- [ ] Deployment guides

## 👥 Đóng góp

1. Fork repository
2. Tạo feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to branch (\`git push origin feature/AmazingFeature\`)
5. Tạo Pull Request

## 📄 License

MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết.