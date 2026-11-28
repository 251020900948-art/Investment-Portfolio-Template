# InvestPro — Portfolio Dashboard (Template Option)

**Bài tập tùy chọn 2:** Demo danh mục đầu tư được thiết kế từ một mẫu giao diện dashboard tài chính, sau đó tùy chỉnh để tạo thành sản phẩm riêng.

## Mẫu tham khảo và thay đổi đã thực hiện
Dự án lấy cảm hứng từ bố cục dashboard quản lý tài chính phổ biến: thanh điều hướng bên, thẻ chỉ số, biểu đồ hiệu suất, bảng danh mục, lịch sử giao dịch và thẻ phân tích. Mã nguồn trong repository này được tự triển khai bằng HTML, CSS và JavaScript, không sao chép nguyên mã nguồn một sản phẩm cụ thể.

Những thay đổi cá nhân hóa:
- Xây dựng nhận diện InvestPro với tông xanh navy/xanh dương và hệ thống kiểu chữ riêng.
- Việt hóa nội dung, điều hướng, thông tin tài sản và các trạng thái giao diện.
- Tùy chỉnh kích thước, khoảng cách, cách chia cột, thẻ thống kê, bảng dữ liệu và vùng phân tích.
- Thiết kế lại cách hiển thị trên máy tính, máy tính bảng và điện thoại.
- Bổ sung biểu mẫu quản lý tài sản, lưu dữ liệu trên trình duyệt, tìm kiếm và xuất dữ liệu.

## Tính năng
1. Tìm kiếm tài sản theo tên.
2. Thêm tài sản mới với kiểm tra dữ liệu đầu vào.
3. Lưu và khôi phục tài sản bằng localStorage.
4. Xuất danh mục thành CSV để mở bằng Excel.
5. Biểu đồ đường hiệu suất và biểu đồ doughnut phân bổ tài sản bằng Chart.js.
6. Menu điều hướng thu gọn trên màn hình nhỏ.

## Chạy dự án
1. Clone hoặc tải repository về máy.
2. Mở thư mục bằng Visual Studio Code.
3. Chạy `index.html` bằng Live Server hoặc mở trực tiếp trong trình duyệt.
4. Cần Internet để tải Google Fonts và Chart.js từ CDN.

## Cấu trúc
- `index.html`: cấu trúc website và nội dung.
- `style.css`: giao diện, bố cục, màu sắc và responsive.
- `script.js`: biểu đồ và chức năng tương tác.

## Lưu ý
Đây là sản phẩm mô phỏng phục vụ học tập. Giá, lợi nhuận, giao dịch và số liệu biểu đồ là dữ liệu minh họa, không phải dữ liệu thị trường trực tiếp hoặc khuyến nghị đầu tư. Dữ liệu người dùng tự thêm được lưu trong localStorage của trình duyệt hiện tại.
