# Sắc Mẫu · 24DS2
## Bản công khai
Mở index.html trong trình duyệt. Để cập nhật GitHub Pages, sao lưu bản cũ rồi đưa index.html, app.js, data.js, images.js, style.css và cả thư mục fonts vào đúng thư mục gốc của website, giữ nguyên cấu trúc. Không đưa mật khẩu hoặc dữ liệu nội bộ lên GitHub. Không cần server.mjs cho bản này. Phòng YooLife và trình xem GLB cần mạng.

## Bản nội bộ trên máy tính
Cài Node.js 22 trở lên. Mở terminal tại thư mục đã giải nén, đặt hai biến môi trường ADMIN_PASSWORD và REVIEW_PASSWORD bằng hai mật khẩu khác nhau, mỗi mật khẩu ít nhất 12 ký tự. Ví dụ trên Windows PowerShell 7:

    $env:ADMIN_PASSWORD = Read-Host -MaskInput "Mật khẩu quản trị"
    $env:REVIEW_PASSWORD = Read-Host -MaskInput "Mật khẩu kiểm duyệt"
    node server.mjs

macOS hoặc Linux (bash):

    read -rs -p 'Mật khẩu quản trị: ' ADMIN_PASSWORD; echo
    read -rs -p 'Mật khẩu kiểm duyệt: ' REVIEW_PASSWORD; echo
    export ADMIN_PASSWORD REVIEW_PASSWORD
    node server.mjs

Mở http://127.0.0.1:8080/#/quan-tri hoặc chọn Nội bộ ở chân trang. Tài khoản reviewer lưu bản nháp mô tả. Tài khoản admin duyệt, chỉnh sửa và xuất bản mô tả. Phiên hết hạn sau 1 giờ. Ctrl+C dừng máy chủ. Đây là máy chủ cục bộ cho nhóm thử nghiệm, chưa cấu hình để mở ra Internet.

Dữ liệu ghi ở .sacmau-data.json trong thư mục cá nhân của người chạy máy chủ, tách khỏi mã nguồn. Sao lưu tệp này khi đổi máy. Thao tác xuất bản chỉ cập nhật website chạy trên máy chủ này. Để cập nhật GitHub Pages, chép mô tả đã duyệt vào trường desc của data.js rồi đưa phiên bản mới lên GitHub.

## Thêm tư liệu
Trong data.js sao chép một mục ARTIFACTS, đổi id dạng SM-004, slug duy nhất và thông tin. Giữ ba mục đầu cho trang chủ. Bộ lọc và danh sách giá hầu cập nhật tự động. Dùng images với src lấy từ IMG hoặc đường dẫn ảnh, credit ghi nguồn ảnh, spots có x,y theo phần trăm và note. Với máy chủ nội bộ dùng ảnh nhúng trong images.js. Đưa dữ liệu đã xác minh vào fields theo tên trong FIELDS. Tệp 3D tự chứa đặt tại models/ten-bo.glb, điền model:'models/ten-bo.glb'. Để trống khi chưa có mô hình. Kiểm tra quyền dùng ảnh và hai font người dùng cung cấp trước khi công bố. Be Vietnam Pro kèm giấy phép trong fonts/LICENSE.
