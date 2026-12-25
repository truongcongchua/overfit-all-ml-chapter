# Web ôn thi IT3190 – Nhập môn học máy và khai phá dữ liệu

Web tĩnh (HTML/CSS/JS thuần, không build) ôn thi cuối kỳ. Slide ở `Slides/L*.pdf`, mỗi file là một "Bài", đánh số **theo tên file** (Bài 1–7, 8-9, 10, 10.1, 11, 12, 13, 13.1). Kế hoạch: [PLAN.md](PLAN.md); tài liệu thiết kế: [docs/](docs/README.md). Giao tiếp và nội dung bằng tiếng Việt.

## Quy tắc bắt buộc
- **Thiết kế trước, chờ duyệt rồi mới làm.** Mỗi bài có blueprint `design/chNN.md`; chỉ viết `web/data/chNN.js` khi blueprint ghi "ĐÃ DUYỆT". Quy trình đầy đủ: [docs/06](docs/06-quy-trinh-thiet-ke-bai-tap.md); thứ tự làm: [docs/05](docs/05-design-order.md).
- **Quy trình ra đề 10 giai đoạn** (thu thập → blueprint → độ phủ → script kiểm → rà soát → sửa → duyệt → nội dung → kiểm → commit): [AGENTS.md](AGENTS.md). Áp dụng cho cả blueprint một bài và **đề nâng cao** ([docs/07](docs/07-quy-trinh-de-nang-cao.md)).
- **Đọc slide bằng cả chữ và ảnh.** `pdftotext` làm mất công thức và xáo ô bảng; trang có công thức, bảng, hình phải xem ảnh (`pdftoppm`).
- **Slide có thể sai.** Lỗi đã biết: [docs/08](docs/08-loi-slide.md). Mọi đáp án tính toán phải được script kiểm (mẫu `web/tools/_mau-check.js`).
- **Đáp án số phải duy nhất:** đề nêu đủ quy ước (log cơ số mấy, chia n hay n−1, hòa thì chọn gì, khởi tạo nào, làm tròn mấy chữ số) và có `tol` hợp lý. Bảng quy ước: [docs/06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 7.
- Câu mức 3–4 dùng dữ liệu **không có trong slide**; mọi câu có `explanation`, mọi đáp án có `why`, `ref` ghi số trang PDF.
- **Rà soát trước khi trình duyệt** bằng skill `education-agent-skills:assessment-validity-checker`; `coverage-audit` **bắt buộc** khi có nguồn ngoài mới hoặc làm đề nâng cao. Thay câu, đổi dữ liệu đề hay đáp án đúng thì chờ bạn đồng ý. Chi tiết: mục "Rà soát đề…" trong [AGENTS.md](AGENTS.md).

## Kiểm tra trước khi báo xong
```bash
node web/tools/validate.js
node web/tools/check-slides.js
node web/tools/check-chNN.js   # NN là bài vừa viết, vd check-ch04.js
```
Sau đó mở web (cấu hình `web-on-thi` trong `.claude/launch.json`, cổng 5173) và dựng thử mọi câu của bài vừa viết.

## Git
Chỉ commit và push khi bạn đồng ý (push thẳng lên `main`, dùng Conventional Commits, chia commit nhỏ). Chi tiết: [AGENTS.md](AGENTS.md).
