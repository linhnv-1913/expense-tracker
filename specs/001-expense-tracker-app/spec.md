# Feature Specification: Expense Tracker App

**Feature Branch**: `001-expense-tracker-app`
**Created**: 2025-12-19
**Status**: Draft
**Input**: User description: "Xây dựng ứng dụng Expense Tracker hoàn chỉnh với quản lý giao dịch, dashboard, báo cáo và phân tích chi tiêu"

**Ngôn ngữ / Language Note**:

- ✅ Nội dung specification này PHẢI viết bằng tiếng Việt (theo Constitution Principle III)
- ✅ Các thuật ngữ technical (API, component, framework names) giữ nguyên tiếng Anh
- ✅ Tên màn hình (screen names) giữ nguyên tiếng Anh như trong thiết kế
- ✅ User-facing text examples (UI labels, messages) phải bằng tiếng Việt

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Thêm Giao Dịch Thu/Chi (Priority: P1)

Người dùng cần ghi lại các khoản thu nhập và chi tiêu hàng ngày của họ. Đây là chức năng cốt lõi nhất của ứng dụng quản lý chi tiêu cá nhân.

**Why this priority**: Không thể quản lý chi tiêu nếu không có dữ liệu giao dịch. Đây là MVP tối thiểu - người dùng phải có khả năng nhập dữ liệu trước khi làm bất cứ điều gì khác.

**Independent Test**: Có thể test hoàn toàn độc lập bằng cách mở màn hình Add Transaction, nhập số tiền, chọn danh mục, chọn ngày, lưu lại và kiểm tra giao dịch xuất hiện trong danh sách. Delivers giá trị: người dùng có thể bắt đầu ghi chép tài chính ngay lập tức.

**Acceptance Scenarios**:

1. **Given** người dùng đang ở màn hình Dashboard, **When** bấm nút FAB (+), **Then** màn hình Add Transaction mở ra với loại mặc định là "Chi tiêu"
2. **Given** người dùng đang ở màn hình Add Transaction, **When** nhập số tiền 50000, chọn danh mục "Ăn uống", chọn ngày hôm nay, **Then** nút "Lưu" được kích hoạt
3. **Given** người dùng đã nhập đầy đủ thông tin giao dịch, **When** bấm "Lưu", **Then** giao dịch được lưu thành công, hiển thị thông báo "Đã thêm giao dịch", và quay về Dashboard
4. **Given** người dùng chưa nhập số tiền, **When** bấm "Lưu", **Then** hiển thị lỗi "Vui lòng nhập số tiền"
5. **Given** người dùng đang ở màn hình Add Transaction, **When** chuyển toggle từ "Chi tiêu" sang "Thu nhập", **Then** danh sách danh mục thay đổi phù hợp (Lương, Thưởng, Đầu tư...)
6. **Given** người dùng nhập số tiền âm hoặc 0, **When** rời khỏi input, **Then** hiển thị lỗi "Số tiền phải lớn hơn 0"
7. **Given** người dùng đã nhập ghi chú (optional), **When** lưu giao dịch, **Then** ghi chú được lưu cùng giao dịch

---

### User Story 2 - Xem Dashboard Tổng Quan (Priority: P1)

Người dùng cần nhìn thấy tổng quan tình hình tài chính ngay khi mở ứng dụng để biết số dư hiện tại và các giao dịch gần nhất.

**Why this priority**: Dashboard là điểm vào chính của ứng dụng. Người dùng cần feedback ngay lập tức về tình trạng tài chính của họ. Cùng với US1, đây là MVP tối thiểu.

**Independent Test**: Sau khi thêm vài giao dịch (từ US1), mở Dashboard và kiểm tra: Total Balance hiển thị đúng (tổng thu - tổng chi), tổng thu/chi trong tháng hiển thị đúng, 5 giao dịch gần nhất xuất hiện theo thứ tự thời gian.

**Acceptance Scenarios**:

1. **Given** người dùng có 3 giao dịch thu 100k, 200k, 150k và 2 giao dịch chi 80k, 50k, **When** mở Dashboard, **Then** Total Balance hiển thị 320.000₫ (450k - 130k)
2. **Given** người dùng có 10 giao dịch trong tháng, **When** xem Dashboard, **Then** chỉ hiển thị 5 giao dịch gần nhất, sắp xếp từ mới đến cũ
3. **Given** người dùng chưa có giao dịch nào, **When** mở Dashboard, **Then** Total Balance hiển thị 0₫, Income/Expense Summary hiển thị 0₫, Recent Transactions hiển thị message "Chưa có giao dịch nào. Bấm + để thêm mới"
4. **Given** người dùng đang ở Dashboard, **When** bấm tab "Hôm nay", **Then** chỉ hiển thị giao dịch của ngày hôm nay
5. **Given** người dùng đang ở Dashboard, **When** bấm tab "Tuần này", **Then** chỉ hiển thị giao dịch từ thứ 2 đến chủ nhật tuần này
6. **Given** người dùng đang ở Dashboard, **When** bấm tab "Tháng này", **Then** hiển thị giao dịch từ ngày 1 đến cuối tháng hiện tại
7. **Given** người dùng đang xem Recent Transactions, **When** bấm vào một giao dịch, **Then** mở màn hình chi tiết/edit giao dịch đó

---

### User Story 3 - Sửa và Xóa Giao Dịch (Priority: P2)

Người dùng đôi khi nhập sai thông tin hoặc cần điều chỉnh giao dịch đã lưu. Họ cũng cần xóa các giao dịch không cần thiết.

**Why this priority**: Chức năng quan trọng nhưng không cần thiết cho MVP tối thiểu. Người dùng có thể thêm giao dịch mới để sửa lỗi trong trường hợp khẩn cấp.

**Independent Test**: Thêm một giao dịch, mở edit, thay đổi số tiền/danh mục/ngày, lưu lại và kiểm tra Dashboard cập nhật đúng. Sau đó xóa giao dịch, kiểm tra số dư được hoàn lại đúng.

**Acceptance Scenarios**:

1. **Given** người dùng đang xem danh sách giao dịch, **When** bấm vào một giao dịch, **Then** màn hình Edit Transaction mở ra với thông tin giao dịch hiện tại đã được điền sẵn
2. **Given** người dùng đang ở màn hình Edit Transaction, **When** thay đổi số tiền từ 50k thành 100k và bấm "Lưu", **Then** giao dịch được cập nhật, Total Balance thay đổi đúng (+50k nếu chi, -50k nếu thu điều chỉnh)
3. **Given** người dùng đang ở màn hình Edit Transaction, **When** bấm nút "Xóa", **Then** popup xác nhận xuất hiện "Bạn có chắc muốn xóa giao dịch này?"
4. **Given** popup xác nhận xóa đang hiển thị, **When** người dùng bấm "Hủy", **Then** popup đóng lại, không xóa giao dịch
5. **Given** popup xác nhận xóa đang hiển thị, **When** người dùng bấm "Xóa", **Then** giao dịch bị xóa, số dư được hoàn lại, hiển thị thông báo "Đã xóa giao dịch", và quay về màn hình trước
6. **Given** người dùng sửa ngày giao dịch từ tháng trước sang tháng này, **When** lưu lại, **Then** tổng thu/chi trong tháng trên Dashboard được cập nhật đúng

---

### User Story 4 - Gắn Danh Mục cho Giao Dịch (Priority: P1)

Người dùng cần phân loại giao dịch theo danh mục để dễ dàng theo dõi và phân tích chi tiêu theo từng lĩnh vực.

**Why this priority**: Danh mục là yếu tố cốt lõi để phân tích chi tiêu. Không có danh mục, người dùng chỉ có một danh sách số liệu vô nghĩa. Đây là phần của MVP.

**Independent Test**: Thêm giao dịch với danh mục "Ăn uống", kiểm tra icon và tên danh mục hiển thị đúng trong danh sách. Tạo danh mục mới "Du lịch", thêm giao dịch với danh mục đó và kiểm tra xuất hiện trong danh sách.

**Acceptance Scenarios**:

1. **Given** người dùng đang ở màn hình Add Transaction, **When** bấm vào Category Selector, **Then** hiển thị grid các danh mục với icon trực quan (Ăn uống 🍔, Nhà cửa 🏠, Di chuyển 🚗, Lương 💰, v.v.)
2. **Given** danh sách danh mục đang hiển thị, **When** người dùng chọn "Ăn uống", **Then** danh mục được chọn, icon và tên hiển thị trong input, grid đóng lại
3. **Given** người dùng đang chọn danh mục cho giao dịch loại "Thu nhập", **When** mở Category Selector, **Then** chỉ hiển thị các danh mục phù hợp với Thu nhập (Lương, Thưởng, Đầu tư, Khác)
4. **Given** người dùng đang chọn danh mục cho giao dịch loại "Chi tiêu", **When** mở Category Selector, **Then** hiển thị các danh mục phù hợp với Chi tiêu (Ăn uống, Nhà cửa, Di chuyển, Giải trí, Sức khỏe, Mua sắm, Khác)
5. **Given** grid danh mục đang mở, **When** người dùng bấm nút "Thêm danh mục mới", **Then** mở màn hình Category Management để tạo danh mục tùy chỉnh
6. **Given** người dùng xem danh sách giao dịch, **When** scroll qua các items, **Then** mỗi giao dịch hiển thị đúng icon và tên danh mục của nó

---

### User Story 5 - Lọc Danh Sách Giao Dịch (Priority: P2)

Người dùng cần lọc giao dịch theo khoảng thời gian để xem lại lịch sử chi tiêu trong một giai đoạn cụ thể.

**Why this priority**: Quan trọng cho việc xem lại lịch sử nhưng không cần thiết cho việc ghi chép hàng ngày. Người dùng có thể scroll trong danh sách tất cả giao dịch nếu chưa có filter.

**Independent Test**: Thêm giao dịch ở các ngày khác nhau (tuần trước, tuần này, tháng trước), áp dụng filter "Tuần này", kiểm tra chỉ giao dịch tuần này xuất hiện. Thử filter "Tháng này" và "Custom Range" tương tự.

**Acceptance Scenarios**:

1. **Given** người dùng đang ở màn hình Transaction List, **When** bấm nút Filter, **Then** popup filter mở ra với các tùy chọn: "Tuần này", "Tháng này", "Custom Range", "Tất cả"
2. **Given** popup filter đang mở, **When** người dùng chọn "Tuần này", **Then** danh sách chỉ hiển thị giao dịch từ thứ 2 đến chủ nhật của tuần hiện tại
3. **Given** popup filter đang mở, **When** người dùng chọn "Tháng này", **Then** danh sách chỉ hiển thị giao dịch từ ngày 1 đến cuối tháng hiện tại
4. **Given** popup filter đang mở, **When** người dùng chọn "Custom Range", **Then** hiển thị date picker để chọn ngày bắt đầu và ngày kết thúc
5. **Given** người dùng đã chọn Custom Range từ 01/12 đến 15/12, **When** áp dụng filter, **Then** danh sách chỉ hiển thị giao dịch trong khoảng thời gian đó
6. **Given** filter đang được áp dụng, **When** người dùng bấm "Tất cả" hoặc xóa filter, **Then** danh sách hiển thị tất cả giao dịch
7. **Given** người dùng đã áp dụng filter, **When** xem Transaction List, **Then** hiển thị badge/chip cho biết filter nào đang active (ví dụ: "Tuần này ×")

---

### User Story 6 - Tìm Kiếm Giao Dịch (Priority: P3)

Người dùng cần tìm kiếm giao dịch cụ thể theo từ khóa trong ghi chú hoặc tên danh mục.

**Why this priority**: Nice-to-have feature. Hữu ích khi có nhiều giao dịch nhưng không bắt buộc cho việc sử dụng cơ bản. Người dùng có thể filter theo thời gian và scroll để tìm.

**Independent Test**: Thêm nhiều giao dịch với ghi chú khác nhau, nhập từ khóa vào search bar, kiểm tra kết quả trả về đúng các giao dịch có chứa từ khóa (không phân biệt hoa thường).

**Acceptance Scenarios**:

1. **Given** người dùng đang ở màn hình Transaction List, **When** bấm vào Search Bar và nhập "cafe", **Then** danh sách filter real-time chỉ hiển thị giao dịch có "cafe" trong ghi chú hoặc tên danh mục
2. **Given** người dùng đang tìm kiếm với từ khóa "CAFE" (hoa), **When** xem kết quả, **Then** hiển thị cả giao dịch có "cafe" (thường) - search không phân biệt hoa thường
3. **Given** người dùng nhập từ khóa không match với giao dịch nào, **When** xem kết quả, **Then** hiển thị message "Không tìm thấy giao dịch nào"
4. **Given** search bar có text, **When** người dùng bấm nút "×" (clear), **Then** xóa text, hiển thị lại tất cả giao dịch
5. **Given** người dùng đang search, **When** vừa search vừa áp dụng filter thời gian, **Then** kết quả là giao dịch thỏa mãn CẢ search keyword VÀ filter thời gian

---

### User Story 7 - Xem Biểu Đồ Chi Tiêu (Priority: P2)

Người dùng muốn phân tích chi tiêu của họ qua biểu đồ trực quan để hiểu rõ họ đang tiêu tiền vào đâu nhiều nhất.

**Why this priority**: Tính năng phân tích quan trọng giúp người dùng insight về thói quen chi tiêu. Tuy nhiên không cần thiết cho việc ghi chép hàng ngày.

**Independent Test**: Thêm giao dịch chi tiêu cho nhiều danh mục khác nhau (Ăn uống 40%, Nhà ở 30%, Di chuyển 20%, Khác 10%), mở màn hình Reports, kiểm tra Pie Chart hiển thị đúng tỷ lệ phần trăm. Bấm vào một phần của biểu đồ, kiểm tra chi tiết số tiền hiển thị.

**Acceptance Scenarios**:

1. **Given** người dùng có giao dịch chi trong tháng này, **When** mở màn hình Reports & Analytics, **Then** Pie Chart hiển thị % chi tiêu theo từng danh mục
2. **Given** Pie Chart đang hiển thị, **When** người dùng bấm vào phần "Ăn uống" chiếm 40%, **Then** hiển thị tooltip hoặc detail: "Ăn uống: 4.000.000₫ (40%)"
3. **Given** người dùng chưa có giao dịch chi nào, **When** mở Reports, **Then** hiển thị message "Chưa có dữ liệu chi tiêu để hiển thị biểu đồ"
4. **Given** người dùng đang ở màn hình Reports, **When** chọn Period Selector "Tháng trước", **Then** Pie Chart cập nhật hiển thị dữ liệu chi tiêu của tháng trước
5. **Given** người dùng đang xem Pie Chart, **When** scroll xuống, **Then** thấy danh sách "Top Categories" xếp hạng các danh mục tốn kém nhất với số tiền và %
6. **Given** người dùng có dữ liệu thu và chi, **When** xem Bar Chart, **Then** hiển thị so sánh Thu vs Chi theo từng ngày/tuần trong khoảng thời gian đã chọn

---

### User Story 8 - Quản Lý Danh Mục Tùy Chỉnh (Priority: P3)

Người dùng muốn tạo các danh mục tùy chỉnh phù hợp với nhu cầu cá nhân của họ, ngoài các danh mục mặc định.

**Why this priority**: Nice-to-have. Các danh mục mặc định đủ cho hầu hết người dùng. Tính năng này chỉ cần thiết cho người dùng có nhu cầu đặc biệt.

**Independent Test**: Mở màn hình Category Management, tạo danh mục mới "Pet Care" với icon 🐶 và màu xanh lá, lưu lại. Thêm giao dịch mới, kiểm tra danh mục "Pet Care" xuất hiện trong Category Selector.

**Acceptance Scenarios**:

1. **Given** người dùng đang ở màn hình Settings hoặc Category Selector, **When** bấm "Quản lý danh mục", **Then** màn hình Category Management mở ra hiển thị danh sách tất cả danh mục (default + custom)
2. **Given** người dùng đang ở Category Management, **When** bấm nút "Thêm danh mục mới", **Then** mở form với các trường: Tên danh mục, Chọn icon, Chọn màu, Chọn loại (Thu/Chi)
3. **Given** form tạo danh mục đang mở, **When** người dùng nhập tên "Pet Care", chọn icon 🐶, chọn màu xanh lá, chọn loại "Chi tiêu", bấm "Lưu", **Then** danh mục mới được tạo và xuất hiện trong danh sách
4. **Given** danh mục "Pet Care" đã được tạo, **When** người dùng thêm giao dịch chi tiêu mới, **Then** "Pet Care" xuất hiện trong Category Selector
5. **Given** người dùng đang ở Category Management, **When** bấm vào một danh mục custom để chỉnh sửa, **Then** mở form edit với thông tin hiện tại, cho phép thay đổi tên, icon, màu
6. **Given** người dùng đang edit danh mục, **When** thay đổi tên từ "Pet Care" thành "Thú cưng" và lưu, **Then** tất cả giao dịch có danh mục này được cập nhật tên mới
7. **Given** người dùng đang ở Category Management, **When** cố gắng xóa danh mục mặc định (Ăn uống, Nhà cửa...), **Then** nút xóa disabled hoặc hiển thị message "Không thể xóa danh mục mặc định"

---

### User Story 9 - Xuất Dữ Liệu CSV (Priority: P3)

Người dùng muốn xuất toàn bộ dữ liệu giao dịch ra file CSV để lưu trữ offline hoặc phân tích trên Excel/Google Sheets.

**Why this priority**: Low priority, nice-to-have feature. Hữu ích cho người dùng muốn backup hoặc phân tích sâu, nhưng không cần thiết cho việc sử dụng hàng ngày.

**Independent Test**: Thêm vài giao dịch, mở Settings hoặc Transaction List, bấm "Export CSV", kiểm tra file tải về có đầy đủ các cột (Date, Category, Type, Amount, Note) và data chính xác với format đúng.

**Acceptance Scenarios**:

1. **Given** người dùng đang ở màn hình Settings hoặc Transaction List, **When** bấm nút "Export CSV", **Then** file CSV được tải về với tên "expense-tracker-YYYY-MM-DD.csv"
2. **Given** file CSV đã tải về, **When** mở file, **Then** có đúng các cột: Date, Category, Type, Amount, Note
3. **Given** file CSV đang được kiểm tra, **When** xem dữ liệu, **Then** format ngày là YYYY-MM-DD, Type là "Thu" hoặc "Chi", Amount là số không có ký tự đặc biệt (ví dụ: 50000 thay vì 50.000₫)
4. **Given** người dùng đang ở Transaction List với filter áp dụng, **When** bấm "Export CSV", **Then** chỉ export các giao dịch đang hiển thị (đã filter), không phải tất cả
5. **Given** người dùng chưa có giao dịch nào, **When** bấm "Export CSV", **Then** hiển thị message "Không có dữ liệu để xuất"

---

### Edge Cases

- **Giao dịch với số tiền rất lớn**: Điều gì xảy ra khi người dùng nhập số tiền > 1 tỷ? UI có hiển thị đúng không (không bị overflow)?
- **Giao dịch cùng thời điểm**: Nếu người dùng tạo nhiều giao dịch cùng ngày giờ, thứ tự sắp xếp thế nào?
- **Xóa danh mục đang có giao dịch**: Nếu người dùng xóa danh mục custom mà vẫn còn giao dịch dùng danh mục đó, xử lý thế nào? (Giả định: Chuyển về danh mục "Khác" hoặc không cho phép xóa)
- **Network failure khi đồng bộ**: Nếu người dùng offline rồi thêm giao dịch, dữ liệu được lưu local như thế nào? Khi online lại, sync thế nào? (Giả định: Local-first với background sync)
- **Date picker với năm khác**: Người dùng có thể chọn ngày ở năm trước hoặc năm sau không? (Giả định: Cho phép chọn quá khứ, không cho phép tương lai)
- **Số dư âm**: Nếu tổng chi > tổng thu, Total Balance hiển thị số âm. Có cảnh báo đặc biệt không?
- **Import data từ ứng dụng khác**: User có thể import CSV từ ứng dụng khác không? (Không có trong scope hiện tại, có thể future feature)
- **Multiple currency**: Người dùng có nhiều loại tiền tệ? (Giả định: Chỉ support một currency per user, set trong Settings)

## Requirements _(mandatory)_

### Functional Requirements

**Quản Lý Giao Dịch (Transaction Management):**

- **FR-001**: Hệ thống PHẢI cho phép người dùng tạo giao dịch mới với các trường bắt buộc: Loại (Thu/Chi), Số tiền, Danh mục, Ngày
- **FR-002**: Hệ thống PHẢI cho phép người dùng nhập ghi chú tùy chọn cho mỗi giao dịch (tối đa 200 ký tự)
- **FR-003**: Hệ thống PHẢI validate số tiền > 0 và không chấp nhận số âm hoặc 0
- **FR-004**: Hệ thống PHẢI cho phép người dùng chọn ngày trong quá khứ, mặc định là ngày hôm nay, không cho phép chọn ngày tương lai
- **FR-005**: Hệ thống PHẢI cho phép người dùng chỉnh sửa tất cả thông tin của giao dịch đã lưu
- **FR-006**: Hệ thống PHẢI hiển thị popup xác nhận trước khi xóa giao dịch
- **FR-007**: Hệ thống PHẢI cập nhật số dư tổng và báo cáo ngay lập tức sau khi thêm/sửa/xóa giao dịch
- **FR-008**: Hệ thống PHẢI lưu trữ giao dịch local-first để hoạt động offline

**Danh Mục (Categories):**

- **FR-009**: Hệ thống PHẢI cung cấp các danh mục mặc định cho Chi tiêu: Ăn uống, Nhà cửa, Di chuyển, Giải trí, Sức khỏe, Mua sắm, Khác
- **FR-010**: Hệ thống PHẢI cung cấp các danh mục mặc định cho Thu nhập: Lương, Thưởng, Đầu tư, Khác
- **FR-011**: Hệ thống PHẢI cho phép người dùng tạo danh mục tùy chỉnh với tên, icon và màu sắc
- **FR-012**: Hệ thống PHẢI cho phép người dùng chỉnh sửa danh mục tùy chỉnh (không cho phép chỉnh sửa danh mục mặc định)
- **FR-013**: Hệ thống PHẢI ngăn chặn xóa danh mục đang có giao dịch, hoặc tự động chuyển các giao dịch đó sang danh mục "Khác"
- **FR-014**: Hệ thống PHẢI hiển thị icon trực quan cho mỗi danh mục trong Category Selector và Transaction List

**Dashboard & Viewing:**

- **FR-015**: Dashboard PHẢI hiển thị Total Balance tính theo công thức: Tổng Thu - Tổng Chi (tất cả thời gian)
- **FR-016**: Dashboard PHẢI hiển thị tổng Thu và tổng Chi trong tháng hiện tại
- **FR-017**: Dashboard PHẢI hiển thị 5 giao dịch gần nhất, sắp xếp từ mới đến cũ
- **FR-018**: Dashboard PHẢI có các tab filter: Hôm nay, Tuần này, Tháng này để filter Recent Transactions
- **FR-019**: Transaction List PHẢI hiển thị tất cả giao dịch, nhóm theo ngày (date headers)
- **FR-020**: Transaction List PHẢI cho phép filter theo khoảng thời gian: Tuần này, Tháng này, Custom Range, Tất cả
- **FR-021**: Transaction List PHẢI có search bar tìm kiếm theo ghi chú hoặc tên danh mục (không phân biệt hoa thường)
- **FR-022**: Transaction List PHẢI có sort options: Ngày (Mới nhất/Cũ nhất), Số tiền (Lớn/Nhỏ)
- **FR-023**: Mỗi transaction item PHẢI hiển thị: Icon danh mục, Tên danh mục, Ghi chú (nếu có), Số tiền (màu xanh cho Thu, đỏ cho Chi)

**Reports & Analytics:**

- **FR-024**: Màn hình Reports PHẢI hiển thị Pie Chart với % chi tiêu theo danh mục
- **FR-025**: Pie Chart PHẢI cho phép người dùng bấm vào từng phần để xem chi tiết số tiền và % của danh mục đó
- **FR-026**: Reports PHẢI có Period Selector: Tháng này, Tháng trước, Tùy chọn
- **FR-027**: Reports PHẢI hiển thị Top Categories xếp hạng các danh mục chi tiêu nhiều nhất
- **FR-028**: Reports PHẢI hiển thị Bar Chart so sánh Thu vs Chi theo ngày/tuần
- **FR-029**: Nếu không có dữ liệu, Reports PHẢI hiển thị message "Chưa có dữ liệu để hiển thị biểu đồ"

**Authentication & Settings:**

- **FR-030**: Hệ thống PHẢI hỗ trợ đăng nhập bằng Google OAuth 2.0
- **FR-031**: Hệ thống PHẢI lưu trữ session người dùng và tự động đăng nhập lại nếu session còn valid
- **FR-032**: Settings PHẢI cho phép người dùng chọn đơn vị tiền tệ (mặc định VND)
- **FR-033**: Settings PHẢI có nút đăng xuất

**Export/Import:**

- **FR-034**: Hệ thống PHẢI cho phép export dữ liệu ra file CSV với các cột: Date, Category, Type, Amount, Note
- **FR-035**: CSV export PHẢI có format chuẩn: Date (YYYY-MM-DD), Amount (số thuần không có định dạng), Type ("Thu"/"Chi")
- **FR-036**: Nếu có filter đang áp dụng, export PHẢI chỉ export các giao dịch đang hiển thị
- **FR-037**: Nếu không có dữ liệu, export PHẢI hiển thị message "Không có dữ liệu để xuất"

**UI/UX Requirements:**

- **FR-038**: Tất cả màn hình PHẢI responsive trên mobile (375px - 428px)
- **FR-039**: Mọi async operation (save, delete, load) PHẢI có loading state (spinner/skeleton)
- **FR-040**: Mọi thao tác quan trọng (save, delete) PHẢI có feedback ngay lập tức (toast notification, animation)
- **FR-041**: Form validation PHẢI real-time và hiển thị message lỗi cụ thể (không dùng "Invalid input")
- **FR-042**: Touch targets (buttons, list items) PHẢI ≥ 44px × 44px
- **FR-043**: Contrast ratio giữa text và background PHẢI ≥ 4.5:1 để đảm bảo accessibility
- **FR-044**: Animations PHẢI hoàn thành trong <300ms

### Key Entities

- **Transaction (Giao dịch)**: Đại diện cho một khoản thu hoặc chi. Attributes: ID (unique), Type (Thu/Chi), Amount (số tiền > 0), Category (danh mục), Date (ngày giao dịch), Note (ghi chú optional), CreatedAt, UpdatedAt. Relationships: Thuộc về một User, thuộc về một Category.

- **Category (Danh mục)**: Đại diện cho loại giao dịch. Attributes: ID, Name (tên danh mục), Icon (emoji hoặc icon reference), Color (mã màu hex), Type (Thu/Chi), IsDefault (boolean - true nếu là danh mục mặc định). Relationships: Có nhiều Transactions.

- **User (Người dùng)**: Đại diện cho người dùng ứng dụng. Attributes: ID, Email, Name, Avatar (URL), Currency (đơn vị tiền tệ, default VND), CreatedAt. Relationships: Có nhiều Transactions, có nhiều custom Categories.

- **Period (Khoảng thời gian)**: Không lưu trữ, chỉ là concept để filter. Có thể là: Hôm nay, Tuần này, Tháng này, hoặc Custom Range (StartDate, EndDate).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Người dùng có thể tạo một giao dịch mới (thêm số tiền, chọn danh mục, lưu) trong vòng 15 giây
- **SC-002**: Dashboard hiển thị Total Balance và 5 giao dịch gần nhất trong vòng 2 giây sau khi mở ứng dụng
- **SC-003**: Tổng số dư (Total Balance) PHẢI chính xác 100% - công thức: Tổng Thu - Tổng Chi khớp với tất cả giao dịch đã lưu
- **SC-004**: Người dùng có thể tìm kiếm và tìm thấy một giao dịch cụ thể trong danh sách 100+ giao dịch trong vòng 10 giây
- **SC-005**: Pie Chart hiển thị phân bổ chi tiêu chính xác theo danh mục với sai số < 0.1% do làm tròn
- **SC-006**: 95% thao tác thêm/sửa/xóa giao dịch hoàn thành thành công mà không có lỗi
- **SC-007**: Ứng dụng hoạt động offline - người dùng có thể thêm giao dịch khi không có internet và dữ liệu sync khi online lại
- **SC-008**: File CSV export chứa 100% dữ liệu giao dịch với format chính xác, có thể mở được bằng Excel/Google Sheets
- **SC-009**: Tất cả animations hoàn thành trong <300ms, không có hiện tượng lag hoặc jank
- **SC-010**: Touch targets (buttons, list items) ≥ 44px × 44px, đảm bảo 100% user có thể tap chính xác trên mobile
- **SC-011**: Contrast ratio text/background ≥ 4.5:1, đảm bảo accessibility cho người dùng kém thị lực
- **SC-012**: First load time < 3 giây trên kết nối 4G
- **SC-013**: Ứng dụng hỗ trợ tối thiểu 10,000 giao dịch mà không bị chậm đáng kể (search/filter < 1 giây)
- **SC-003**: [User satisfaction metric, e.g., "90% of users successfully complete primary task on first attempt"]
- **SC-004**: [Business metric, e.g., "Reduce support tickets related to [X] by 50%"]
