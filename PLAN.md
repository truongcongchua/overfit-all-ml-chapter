# PLAN – Web ôn thi cuối kì IT3190 (Nhập môn học máy và khai phá dữ liệu)

Khung web, engine và quy trình lấy từ web ôn thi IT3323 (`C:\can-this-love-be-compiled`), chỉnh lại cho môn này ngày 25/12/2026.

## 0. Quyết định chung
- **Stack:** web tĩnh (HTML + CSS + JS thuần, script thường), không backend, không build. Mở `web/index.html` là chạy, kể cả bằng `file://`; dữ liệu nạp bằng file `.js`.
- **Thư viện:** Tabler 1.8.5 (lưu sẵn), Prism.js (CDN, tô màu Python). Công thức viết bằng Unicode, `x_{i}`, `x^{2}` và khối ` ```math `; chưa dùng KaTeX để web vẫn chạy khi không có mạng.
- **Lưu trạng thái:** `localStorage`, khóa `it3190.v1`, tách biệt với web IT3323.
- **Ngôn ngữ:** tiếng Việt; giữ thuật ngữ tiếng Anh mà slide dùng (overfitting, support vector, kernel, itemset…), lần đầu kèm nghĩa tiếng Việt.

## 1. Khác gì so với quy trình gốc
| Gốc (chương trình dịch) | Ở đây (học máy) | Lý do |
|---|---|---|
| Đáp án là tập ký hiệu, chuỗi | Thêm ô số `mode: 'num'` với `tol`, và `modes`/`tols` cho từng ô | Phần lớn bài tính ra số thập phân |
| Slide là ảnh chữ, không trích được | Trích được chữ nhưng mất công thức, xáo ô bảng: đọc chữ **và** ảnh | Đã gặp ở Bài 4 tr.17 |
| Đề mơ hồ do thiếu quy tắc văn phạm | Bảng quy ước tính bắt buộc ([06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 7) | log₂ hay ln, n hay n−1, xử lý hòa |
| Script kiểm sinh xâu, đếm cây | Cài lại từ định nghĩa, đối chiếu numpy/scikit-learn khi có thể, kiểm thêm dung sai | Lỗi hay gặp là lỗi số và lỗi quy ước |
| Đục lỗ code C của bài thực hành | Đục lỗ mã giả, công thức, Python trong slide (Bài 8-9 tr.53–60, Bài 12 tr.36–46) | Môn này không có thư mục code thực hành |
| Lớp đầu vào: ε, đệ quy trái… | Lớp đầu vào: nút thuần, hòa, cụm rỗng, ngoại lai… ([04](docs/04-content-priorities.md) mục 3) | Biên của thuật toán học máy khác |

## 2. Schema dữ liệu
Mô tả đầy đủ và ví dụ: [web/README.md](web/README.md). Mọi câu **bắt buộc** có `explanation`; mọi đáp án của single/multi có `why`.

| Loại | Chấm điểm | Dùng cho |
|---|---|---|
| `single` | đúng/sai | khái niệm, kết quả một phép tính |
| `multi` | đủ và không thừa = 1đ; `partial` để chấm từng phần | tính chất, giả định, ưu nhược |
| `cloze` | theo số lỗ đúng | mã giả thuật toán, công thức, code Python |
| `table` | theo số ô đúng; ô `set`, `text`, `num` | gain, bảng khoảng cách, tâm cụm, support/confidence, ma trận nhầm lẫn |
| `order` | đúng toàn bộ | bước của ID3, backprop, Apriori, EM, KDD |
| `scenario` | trung bình các câu con | bài nhiều bước; tự luận dùng thêm `essay: true` |

## 3. Lộ trình
- **A. Khung và engine:** đã có, kèm ô số.
- **B0. Thiết kế từng bài** (làm TRƯỚC khi viết nội dung), hai tầng:
  - *Tầng bài:* `design/chNN.md` + `design/chNN-coverage.md` cho mỗi slide.
  - *Tầng module:* `design/moduleN.md`, ngắn, chỉ chứa phần liên bài (đường học, câu tình huống liên bài, bài ôn cuối module). Viết SAU khi các bài của module xong. Module: [01](docs/01-module-design.md).
- **B. Nội dung** theo blueprint đã duyệt: thẻ kiến thức → câu hỏi → tự luận → script kiểm → validate → xem trên web.
- **C. Câu đục lỗ và "tìm lỗi"** từ mã giả và code Python trong slide; code phải chạy thật trước khi dùng.
- **D. Hoàn thiện:** thi thử theo phân bố đề thật (khi biết), cheatsheet công thức, xuất/nhập tiến độ.
- **E. Kiểm thử:** validator, script từng bài, xem trên máy tính và điện thoại.

Số câu: khung chung **18–25 câu/bài**; bài nhóm 1 ([04](docs/04-content-priorities.md)) được vượt khung khi đo độ phủ đòi hỏi. Phân bố chốt riêng trong blueprint từng bài.

## 4. Rủi ro
| Rủi ro | Cách xử lý |
|---|---|
| Hai người làm đúng ra hai số khác nhau vì làm tròn | dữ liệu nhỏ, số đẹp; `tol` được script kiểm với nhiều cách làm tròn |
| Trích chữ sai từ slide mà không biết | trang có bảng, công thức phải xem ảnh |
| Slide sai | [08](docs/08-loi-slide.md) và `check-slides.js` |
| Bài tính tay quá dài | giới hạn cỡ dữ liệu ở [06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 5 |
| Chưa biết dạng đề cuối kỳ | mọi trọng tâm đang là suy luận; xem [03](docs/03-decisions-and-open-questions.md) |

## 5. Checklist
- [x] A: khung web, 6 loại câu, ô số
- [x] Đọc toàn bộ 14 slide (580 trang), ghi lỗi slide
- [ ] B0 + B theo thứ tự ở [05](docs/05-design-order.md):
  - [x] Bài 4 (M2) · [x] Bài 7 (M3) · [x] Bài 3 (M2) · [x] Bài 13 (M3)
  - [x] Bài 8-9 (M4) · [x] Bài 12 (M6) · [x] Bài 10 (M5) · [x] Bài 10.1 (M5)
  - [x] Bài 5 (M2) · [x] Bài 6 (M2) · [x] Bài 13.1 (M2)
  - [x] Bài 2 (M1) · [x] Bài 1 (M1) · [x] Bài 11 (M6)
  - [ ] Tổng hợp liên bài từng module
- [x] Đồng bộ khung web với bản IT3323 mới (đề cũ, trộn đề, xuất đề) và nạp 9 bộ đề cũ từ `quiz-json/`
- [ ] C, D, E
