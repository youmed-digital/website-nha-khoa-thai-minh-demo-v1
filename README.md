# Nha khoa Thái Minh — HTML demo

Website tĩnh bằng HTML, CSS và JavaScript. Không cần `npm`, build, backend hoặc database. `index.html` và thư mục `assets/` phải nằm cùng cấp như trong bộ ZIP.

## Upload lên GitHub và mở demo

1. Tạo một repository GitHub mới, ví dụ `thai-minh-demo`.
2. **Giải nén** `Thai-Minh-GitHub-Pages.zip`. Upload **toàn bộ nội dung bên trong** lên gốc repository, gồm `index.html`, các file `.html`, `.css`, `.js`, `assets/`, `.nojekyll` và `.github/workflows/deploy-pages.yml`. Không upload riêng file ZIP hoặc chỉ `index.html`.
3. Trong repository, mở **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Push/commit lên nhánh `main` (hoặc `master`). Workflow **Deploy static demo to GitHub Pages** sẽ chạy. Xem kết quả ở tab **Actions**.
5. Khi workflow hoàn tất, mở link trong **Settings → Pages**. Với repository tên `thai-minh-demo`, URL thường có dạng `https://TEN-TAI-KHOAN.github.io/thai-minh-demo/`.

Nếu muốn dùng **Deploy from a branch**, có thể chọn nhánh `main` và thư mục `/(root)` trong Settings → Pages; website này cũng hoạt động mà không cần workflow.

## Kiểm tra trước khi gửi khách

- Mở trang chủ qua URL Pages. Từ menu, thử các trang Giới thiệu, Bác sĩ, Ưu đãi, Dịch vụ, Tin tức, Kiến thức nha khoa và Trải nghiệm khách hàng.
- Kiểm tra ảnh và font hiển thị. Đường dẫn đã dùng dạng tương đối nên hoạt động cả ở repo Pages dạng `/<ten-repo>/`.
- Trên điện thoại, kiểm tra menu, form và thanh liên hệ.

## Phạm vi bản demo

Form đặt hẹn và đánh giá chỉ mô phỏng trong trình duyệt: **không gửi hoặc lưu dữ liệu**. Một số ảnh là phối cảnh 3D hoặc hình AI minh họa. Các chứng nhận, đánh giá, ảnh trước/sau, thông tin bác sĩ và ưu đãi cần được xác minh trước khi công bố chính thức. Trang chi tiết bài viết và một số trang chi tiết nhỏ chưa được triển khai.
