# User Stories - Expense Tracker

## Epic 1: Quản lý Giao dịch (Transaction Management)

| ID        | User Story                                                                                  | Acceptance Criteria (AC)                                                                                                                                                                  | Priority |
| :-------- | :------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------- |
| **US-01** | Là người dùng, tôi muốn **thêm mới một giao dịch (Thu/Chi)** để ghi lại dòng tiền của mình. | 1. Người dùng chọn được loại: Thu hoặc Chi.<br>2. Bắt buộc nhập: Số tiền, Danh mục, Ngày.<br>3. Ghi chú là tùy chọn.<br>4. Sau khi lưu, số dư tổng và báo cáo được cập nhật ngay lập tức. | High     |
| **US-02** | Là người dùng, tôi muốn **sửa thông tin giao dịch** để điều chỉnh sai sót.                  | 1. Người dùng mở được chi tiết giao dịch từ danh sách.<br>2. Cập nhật lại số tiền, ngày, hoặc danh mục.<br>3. Dữ liệu báo cáo thay đổi tương ứng sau khi sửa.                             | Medium   |
| **US-03** | Là người dùng, tôi muốn **xóa giao dịch** để loại bỏ các bản ghi không cần thiết.           | 1. Có popup xác nhận trước khi xóa.<br>2. Sau khi xóa, số tiền được hoàn lại vào tính toán số dư.                                                                                         | Medium   |
| **US-04** | Là người dùng, tôi muốn **gắn danh mục (Category)** cho giao dịch để dễ dàng quản lý.       | 1. Hiển thị danh sách các icon danh mục trực quan (Ăn uống, Nhà cửa, Lương...).<br>2. Có thể chọn danh mục mặc định hoặc tạo mới.                                                         | High     |

## Epic 2: Xem và Theo dõi (Dashboard & Viewing)

| ID        | User Story                                                                                                | Acceptance Criteria (AC)                                                                                                                                    | Priority |
| :-------- | :-------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- | :------- |
| **US-05** | Là người dùng, tôi muốn **xem Dashboard tổng quan** để biết số dư hiện tại và tình hình chi tiêu hôm nay. | 1. Hiển thị đúng số dư Total Balance.<br>2. Hiển thị tổng Thu và tổng Chi trong tháng.<br>3. Hiển thị list 5 giao dịch gần nhất.                            | High     |
| **US-06** | Là người dùng, tôi muốn **lọc danh sách giao dịch** theo khoảng thời gian để xem lại lịch sử.             | 1. Bộ lọc cho phép chọn: Tuần này, Tháng này, hoặc Custom Range.<br>2. Danh sách hiển thị đúng các giao dịch trong khoảng thời gian đã chọn.                | High     |
| **US-07** | Là người dùng, tôi muốn **tìm kiếm giao dịch** theo từ khóa.                                              | 1. Input tìm kiếm hoạt động với Tên danh mục hoặc nội dung Ghi chú.<br>2. Kết quả trả về danh sách các giao dịch khớp từ khóa (không phân biệt hoa thường). | Medium   |

## Epic 3: Báo cáo & Tiện ích (Reports & Utilities)

| ID        | User Story                                                                                              | Acceptance Criteria (AC)                                                                                                                                                           | Priority |
| :-------- | :------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------- |
| **US-08** | Là người dùng, tôi muốn **xem biểu đồ chi tiêu (Pie Chart)** để biết mình tiêu tiền vào đâu nhiều nhất. | 1. Biểu đồ tròn hiển thị % chi tiêu theo danh mục (Ví dụ: 40% Ăn uống, 20% Nhà ở...).<br>2. Khi bấm vào một phần của biểu đồ, hiển thị chi tiết số tiền của danh mục đó.           | Medium   |
| **US-09** | Là người dùng, tôi muốn **xuất dữ liệu ra file CSV** để lưu trữ hoặc phân tích trên Excel.              | 1. Có nút "Export CSV" trong phần Cài đặt hoặc Danh sách.<br>2. File tải về chứa đầy đủ các cột: Date, Category, Type, Amount, Note.<br>3. Format ngày tháng và số tiền chuẩn xác. | Low      |
