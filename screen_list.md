# Screen List - Expense Tracker App

## 1. Authentication Screens (Xác thực)

### 1.1 Login / Register (Đăng nhập / Đăng ký)

- **Mục đích:** Đảm bảo dữ liệu cá nhân của người dùng được bảo mật.
- **UI Elements:**
  - Logo ứng dụng & Tên ứng dụng.
  - Đăng nhập bằng Google.

## 2. Main Screens (Giao diện chính)

### 2.1 Dashboard (Tổng quan)

- **Mục đích:** Cung cấp cái nhìn nhanh về tình hình tài chính hiện tại.
- **UI Elements:**
  - **Header:** Lời chào, Avatar người dùng.
  - **Total Balance Card:** Hiển thị tổng số dư hiện tại (Tiền vào - Tiền ra).
  - **Income/Expense Summary:** 2 thẻ nhỏ hiển thị tổng thu và tổng chi trong tháng hiện tại.
  - **Time Filter Tabs:** Các tab chuyển đổi nhanh: Hôm nay | Tuần này | Tháng này.
  - **Recent Transactions:** Danh sách rút gọn 5 giao dịch gần nhất.
  - **Floating Action Button (FAB):** Nút tròn lớn (+) ở góc dưới để thêm nhanh giao dịch.

### 2.2 Transaction List (Lịch sử giao dịch)

- **Mục đích:** Xem chi tiết, tìm kiếm và lọc toàn bộ giao dịch.
- **UI Elements:**
  - **Search Bar:** Tìm kiếm theo ghi chú (note) hoặc tên danh mục.
  - **Filter Button:** Mở popup lọc nâng cao (Theo khoảng thời gian, theo loại Thu/Chi, theo Danh mục).
  - **Sort Option:** Sắp xếp theo Ngày (Mới nhất/Cũ nhất), Số tiền (Lớn/Nhỏ).
  - **List View:** Danh sách giao dịch được gom nhóm theo Ngày (Date Headers).
    - _Item:_ Icon danh mục, Tên danh mục, Ghi chú (nhỏ), Số tiền (Màu xanh cho Thu, Đỏ cho Chi).
  - **Export Button:** Nút xuất dữ liệu ra file CSV dựa trên bộ lọc hiện tại.

### 2.3 Add/Edit Transaction (Thêm/Sửa giao dịch)

- **Mục đích:** Tạo mới hoặc chỉnh sửa một giao dịch.
- **UI Elements:**
  - **Transaction Type Toggle:** Switch chọn "Chi tiêu" (Expense) hoặc "Thu nhập" (Income).
  - **Amount Input:** Bàn phím số lớn để nhập số tiền.
  - **Category Selector:** Grid hoặc List các icon danh mục (Ăn uống, Di chuyển, Lương, v.v.).
  - **Date Picker:** Mặc định là hôm nay, cho phép chọn ngày quá khứ.
  - **Note Input:** Textbox để nhập ghi chú chi tiết.
  - **Action Buttons:** "Lưu" (Save) và "Hủy" (Cancel). Nếu là mode Edit, có thêm nút "Xóa" (Delete).

### 2.4 Reports & Analytics (Báo cáo)

- **Mục đích:** Phân tích thói quen chi tiêu qua biểu đồ.
- **UI Elements:**
  - **Period Selector:** Tháng này / Tháng trước / Tùy chọn.
  - **Chart Area:**
    - _Pie Chart:_ Tỷ lệ phần trăm chi tiêu theo danh mục.
    - _Bar Chart:_ So sánh Thu vs Chi theo từng ngày/tuần.
  - **Top Categories:** Danh sách xếp hạng các danh mục tốn kém nhất.

## 3. Secondary Screens (Màn hình phụ)

### 3.1 Category Management (Quản lý danh mục)

- **Mục đích:** Tùy chỉnh danh mục theo nhu cầu cá nhân.
- **UI Elements:**
  - Danh sách danh mục hiện có.
  - Button "Thêm danh mục mới".
  - Popup/Screen nhập tên danh mục và chọn icon/màu sắc.

### 3.2 Settings (Cài đặt)

- **UI Elements:**
  - Cài đặt đơn vị tiền tệ (VND, USD).
  - Export Data (Xuất toàn bộ CSV).
  - Đăng xuất.
