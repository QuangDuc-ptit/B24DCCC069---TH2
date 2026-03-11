# Hướng dẫn sử dụng hệ thống ngân hàng câu hỏi

## Tải lên / Tải xuống dữ liệu
- Dùng nút **Xuất dữ liệu** ở góc trên cùng để tải toàn bộ dữ liệu (môn, khối, câu hỏi, cấu trúc, đề thi) dưới dạng JSON.
- Dùng nút **Nhập dữ liệu** để nạp file JSON đã xuất trước đó.

## Quản lý nội dung
1. **Môn học**: Thêm/sửa/xóa môn học và số tín chỉ.
2. **Khối kiến thức**: Các chủ đề để phân loại câu hỏi, không gắn trực tiếp với môn học.
3. **Câu hỏi**: Mỗi câu hỏi có mã, môn, khối kiến thức, độ khó và nội dung.
4. **Cấu trúc đề thi**: Định nghĩa bộ quy tắc (môn, danh sách điều kiện số lượng theo độ khó/khối).
   - Sử dụng khi tạo đề thi tự động.

## Tạo đề thi
- Chuyển sang tab **Đề thi**.
- Chọn cấu trúc đã định và bấm **Tạo đề thi**.
- Hệ thống sẽ chọn ngẫu nhiên các câu hỏi phù hợp với điều kiện của cấu trúc.
- Mỗi đề thi lưu được kèm mã và danh sách câu hỏi.

## Lọc và xem chi tiết
- Ở tab **Đề thi**, có thể lọc theo môn và xem chi tiết đề, số lượng câu hỏi, ngày tạo.

> **Lưu ý**: tất cả dữ liệu được lưu vào `localStorage` nên chỉ phù hợp với môi trường thử nghiệm/trên một trình duyệt.
