# 01. Thiết kế module

## Nguyên tắc
- **Bài = một file slide**, là đơn vị học: 1 trang kiến thức + khoảng 18–25 câu.
- **Module = nhóm bài** để điều hướng và để viết câu liên bài.
- `id` của bài là số trong tên file, để truy ngược về slide.

## Đánh số bài
Mục lục in trong phần lớn slide dùng **thứ tự cũ** (Lecture 4+5 = Clustering, 6 = cây/RF, 7 = mạng nơ-ron, 8 = SVM, 9 = đánh giá), lệch với tên file. Dự án dùng số theo **tên file**. Đề hoặc giảng viên nhắc "Lecture 6" thì phải hỏi lại là số nào.

| Bài | File | Trang | Tên | id / file dữ liệu |
|---|---|---|---|---|
| 1 | L1-Intro | 43 | Giới thiệu học máy và khai phá dữ liệu | 1 / ch01 |
| 2 | L2-Data-crawling-preprocessing | 32 | Thu thập và tiền xử lý dữ liệu | 2 / ch02 |
| 3 | L3-linear-regression | 26 | Hồi quy tuyến tính | 3 / ch03 |
| 4 | L4-Random-forests | 36 | Cây quyết định và rừng ngẫu nhiên | 4 / ch04 |
| 5 | L5-Neural-network | 70 | Mạng nơ-ron | 5 / ch05 |
| 6 | L6-SVM | 52 | Máy vectơ hỗ trợ | 6 / ch06 |
| 7 | L7-Model-assessment | 28 | Đánh giá và lựa chọn mô hình | 7 / ch07 |
| 8-9 | L8-9-Clustering | 61 | Phân cụm | 8 / ch08, `label: '8-9'` |
| 10 | L10-prob-models | 49 | Mô hình xác suất | 10 / ch10 |
| 10.1 | L10.1-prob-models-em | 22 | Thuật toán EM | 10.1 / ch10-1 |
| 11 | L11-Data-mining | 32 | Tổng quan khai phá dữ liệu | 11 / ch11 |
| 12 | L12-assoc-rules2 | 47 | Luật kết hợp | 12 / ch12 |
| 13 | L13-Regularization | 26 | Chính quy hóa | 13 / ch13 |
| 13.1 | L13.1-EnsembleLearning | 56 | Học kết hợp | 13.1 / ch13-1 |

`ref` ghi **số trang PDF**. Bài 4 có trang in số lệch (PDF tr.33 in là 35, tr.34 in là 36).

## Đề xuất: 6 module
| Module | Bài | Trang | Ghi chú |
|---|---|---|---|
| M1. Nền tảng | 1, 2 | 75 | Bài toán học, dữ liệu, overfitting |
| M2. Học có giám sát | 3, 4, 13.1, 5, 6 | 240 | Lớn nhất. Hai nhánh gần độc lập: cây (4 → 13.1) và hàm tuyến tính (3 → 5, 6) |
| M3. Đánh giá và tổng quát hóa | 7, 13 | 54 | Chọn λ bằng CV là câu liên bài tự nhiên |
| M4. Học không giám sát | 8-9 | 61 | Chia mục: K-means tr.15–35, online tr.36–41, phân cấp tr.42–50, thực hành tr.51–60 |
| M5. Mô hình xác suất | 10, 10.1 | 71 | EM đối chiếu với K-means |
| M6. Khai phá dữ liệu | 11, 12 | 79 | Apriori là phần tính toán |

Câu liên bài gợi ý: cùng một tập nhỏ, so K-means với EM (M4–M5); Ridge theo ba cách nhìn: phạt, giới hạn không gian, MAP (Bài 3, 13, 10); bagging giảm phương sai (Bài 13 và 13.1).

Trạng thái: **đề xuất**. Trang chủ đã dùng tên module làm nhãn (`PHASES` trong `web/js/app.js`); đổi cách chia thì sửa cả hai chỗ.
