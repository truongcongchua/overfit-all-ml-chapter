# Bài 8-9 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt theo ủy quyền ngày 25/12/2026, như [ch08.md](ch08.md)) · bản 2 · Bổ sung cho [ch08.md](ch08.md)

## 0. Nguồn và mức độ tin cậy
Chỉ đọc trên web, **không lưu file** vào `refs/`. Dữ liệu mọi câu do Claude soạn mới; chỉ mượn dạng đề.

| Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|
| N1 [CMU 10-601 Fall 2012, Problem Set 4](https://www.cs.cmu.edu/~tom/10601_fall2012/hw/hw4sol.pdf) | hết phần chữ; hình dendrogram không xem | có | ma trận khoảng cách không thỏa bất đẳng thức tam giác | q39, q41, tl4 |
| N2 [IIT Madras, Intro to ML, Assignment 10](https://www.cse.iitm.ac.in/~ravi/courses/Introduction%20to%20Machine%20Learning_files/Solution10.pdf) | hết phần chữ; hình không xem | có | dùng ma trận **độ tương tự** | q35, q40 |
| N3 [CMU 10-315 Spring 2022, Recitation 11](https://www.cs.cmu.edu/~aarti/Class/10315_Spring22/315S22_Rec11.pdf) | hết phần chữ | không | – | q36 |
| UW CSE416 section 6 | **không đọc được**, đòi đăng nhập | – | – | – |
| Đề cũ IT3190 | không có | – | – | – |

Đối chiếu bằng `coverage-audit`: [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md).

## 1. Vì sao quiz cơ bản còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| Phân cấp trên ma trận độ tương tự | q25, q26 (khoảng cách) | đổi chiều so sánh |
| Nhìn kết quả đoán kiểu liên kết | – | suy luận ngược |
| Điểm gần cụm khác hơn cụm mình | q15 (định nghĩa) | phản ví dụ khi K-means đã dừng |
| Đánh giá bằng nhãn thật | – | tính và phê phán |
| Tìm lỗi trong bài giải | – | cả dạng này |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| NC1 | phát hiện lỗi trong bài giải và trong thí nghiệm K-means | Phân tích, Đánh giá | không |
| NC2 | đoán kết quả khi đổi thang đo, thứ tự dữ liệu, k, kiểu liên kết | Phân tích | không |
| NC3 | dựng hoặc nhận ra phản ví dụ về điểm dừng và silhouette | Phân tích | không |
| NC4 | dùng công thức rút gọn của Ward | Vận dụng | công thức rút gọn: có, cho sẵn trong đề |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 / 2 | 0 / 0 | 2 / 13 |
| 3 | 2 | 17 |
| 4 | 12 | 14 |
| Tổng | 14 (12 câu + 2 tự luận) | 46 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Phương án nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q31 | NC2 | 4 | scenario | Khách (28 tuổi, 13 triệu); tâm (25, 10), (45, 14); ba đơn vị: triệu, nghìn, min–max (tuổi 20–60, thu nhập 5–25) | d: 4.24/17.03; 3000.00/1000.14; 0.168/0.428. Đổi đơn vị làm đổi cụm → chuẩn hóa | đơn vị không ảnh hưởng; dùng nghìn vì chi tiết hơn; tăng k | 21, 22 |
| q32 | NC1 | 4 | scenario | {2, 4, 9, 11, 13}, tâm 4 và 13; bài giải cộng cả tâm cũ vào trung bình (3.33, 11.5) | sai ở bước 2; tâm 3 và 11; SSE 10 | bước 1 gán sai; bước 3 không cần bình phương; bước 4 phải lặp tới SSE = 0 | 18, 20 |
| q33 | NC1 | 4 | single | Mỗi k chạy một lần: SSE(3) = 52, SSE(4) = 61 | lần k = 4 kẹt cực tiểu địa phương, chạy lại nhiều khởi tạo | k = 3 là k đúng; SSE vốn tăng theo k; dữ liệu có ngoại lai nên phải bỏ | 23, 24, 28 |
| q34 | NC2 | 4 | scenario | D tới c₁: 5 điểm D = 1; nhóm B 6 điểm D = 5; ngoại lai Z D = 10 | Z 0.392; cả nhóm B 0.588 (0.003) | không bình phương 0.222, 0.667; "chắc chắn chọn Z" | 32, 33 |
| q35 | NC2 | 3 | table | Ma trận độ tương tự 5 đối tượng, complete-link | {A,C} 0.85; {B,D} 0.70; {B,D,E} 0.45; 0.20 | đọc như khoảng cách: {A,E} 0.20; lấy max: 0.65, 0.60 | 22, 47 |
| q36 | NC2 | 4 | scenario | P = {0, 1, 3}, Q = {9}, R = {16, 17}: bước kế tiếp | single PQ, complete QR, average QR; thấy QR thì chỉ loại được single | "chắc chắn là complete"; "chắc chắn average"; "không loại được gì" | 46–48 |
| q37 | NC1 | 4 | single | Điểm trong hình chữ nhật 12 × 9, dendrogram ghi complete, cao 40 | không thể: tối đa 15; có thể là Ward | bình thường vì cộng dồn; do single; do nhiều điểm | 47, 48, 57 |
| q38 | NC4 | 4 | scenario | A (n 10, tâm 0), B (10, 4), C (1, 10); công thức cho sẵn | ΔSSE 80; 32.73; 90.91 (0.01). Ward gộp BC, centroid gộp AB | quên trọng số; hai cách như nhau | 48 |
| q39 | NC3 | 4 | multi, partial | {0, 2, 5, 9}, k = 2: cách chia nào là điểm dừng | {0,2}\|{5,9}; {0,2,5}\|{9} | {0}\|{2,5,9}; {0,5}\|{2,9}; {0,9}\|{2,5} | 17, 20, 23 |
| q40 | NC3 | 4 | scenario | K-means đã dừng: {0, 1, 2}, {5, 12}; điểm 5 | a 7, b 4, s −0.429; gán theo tâm, silhouette theo trung bình khoảng cách | K-means chưa hội tụ; tính sai vì s ≥ 0; phải đổi 5 sang cụm kia rồi mới dừng | 9, 18, 29 |
| q41 | NC1 | 4 | scenario | 3 cụm × 3 nhãn: (40,5,5), (6,30,4), (4,15,41) | tỉ lệ đúng 0.74 (0.003); không dùng để chọn k vì k = n cho 100% | tăng k là tốt hơn; SSE thay được; tỉ lệ này là accuracy trên dữ liệu mới | 9 |
| q42 | NC2 | 3 | table | Tâm 0 và 10, γ = 0.5; dòng 4, 5, 9 và 9, 5, 4 | (3.5, 9.5) và (0, 5.625) (0.01) | tưởng thứ tự không ảnh hưởng | 38, 39 |

### Tự luận
**tl3 (MT3, 5; mức 4).** X = A(0,0), B(1,0), C(0,1), D(7,0), E(8,1), F(3,8), G(4,8); k = 3, c₁ = A. Chọn điểm đầu tiên có xác suất cộng dồn ≥ u, theo thứ tự A → G.
- Lời giải: D² = 0, 1, 1, 49, 65, 73, 80, tổng 269; P(D) = 0.182, P(G) = 0.297; u = 0.6 → F. D² mới = 0, 1, 1, 49, 65, 0, 1, tổng 117; P(c₃ ở nhóm D, E) = 0.974; u = 0.5 → E. K-means dừng với SSE 2.83. Khởi tạo B, F, G dừng ở SSE 64.
- Thang điểm: xác suất lần 1 3 · chọn tâm 2 · D² mới 2 · K-means và SSE 2 · so sánh 1. Cũng chấp nhận: phân số.
- Sai lầm: quên bình phương → P(G) = 0.254; không cập nhật D sau c₂ → xác suất nhóm D, E 0.424.

**tl4 (MT4, 7; mức 4).** Điểm a..f tại 0, 3, 8, 14, 18, 27; single và complete, rồi cắt k = 2.
- Lời giải: single 3, 4, 5, 6, 9; complete 3, 4, 8, 13, 27. Cụm chứa f: {f} và {d, e, f}. Silhouette của d: 0.327 và 0.177; trung bình cả tập 0.326 và 0.529.
- Thang điểm: hai dãy độ cao 5 · hai cách cắt 2 · silhouette 2 · kết luận 1. Cũng chấp nhận: dendrogram thay dãy số.
- Sai lầm: đảo single và complete; kết luận từ một điểm d thay vì trung bình.

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Con số | Câu |
|---|---|---|---|
| S20 | đơn vị đo không ảnh hưởng | | q31 |
| S21 | tâm cũ được tính vào trung bình | 3.33, 11.5 | q32 |
| S22 | điểm xa nhất chắc chắn được K-means++ chọn | | q34 |
| S23 | đọc độ tương tự như khoảng cách | {A,E} | q35 |
| S24 | mỗi cách chia "nhìn hợp lý" đều là điểm dừng | | q39 |
| S25 | K-means hội tụ thì mọi silhouette dương | | q40 |
| S26 | tăng k để tăng độ khớp nhãn | 100% | q41 |
| S27 | online K-means không phụ thuộc thứ tự | | q42 |

## 6. Kiểm đáp án
Trong `check-ch08.js`. q35, tl4 và các silhouette đã đối chiếu SciPy, scikit-learn. q36: script chạy từng thuật toán từ đầu và xác nhận cả ba đều đi qua trạng thái P, Q, R. q37: thử cả bốn kiểu trên dữ liệu sinh ngẫu nhiên, chỉ Ward vượt đường kính. q39: kiểm cả năm cách chia.

## 7. Cách hiển thị, thẻ `tags` mới
Câu nâng cao nằm cùng `ch08.js`, lọc bằng mức 4; mỗi `explanation` ghi nguồn dạng đề. Thẻ mới: `khoang-cach`, `chon-k`, `silhouette`, `kmeans++`, `online`, `thu-vien`, `nang-cao`.

## 8. Quyết định Claude đã tự chọn, bạn có thể đổi
1. q38 dùng công thức rút gọn của Ward (mở rộng ngoài slide), cho sẵn trong đề.
2. Không làm K-medoids, GMM, CURE, p-cluster, DBSCAN chi tiết: ngoài slide.
3. Chưa tải nguồn vào `refs/`. Muốn lưu thì cần bạn đồng ý.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như ở mục 10 | Claude, theo ủy quyền |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q42 | dữ liệu đầu (4, 6, 8) có điểm cách đều hai tâm | đổi thành 4, 5, 9 | đã sửa |
| Nặng | q39 | bộ {1, 5, 8, 14} có điểm cách đều hai tâm | đổi thành {0, 2, 5, 9} | đã sửa |
| Nặng | q36 | trạng thái đầu không thể sinh ra bằng complete-link, làm đề vô lý | chọn P, Q, R mà cả ba kiểu đều đi qua | đã sửa |
| Vừa | tl4 | silhouette của cụm một điểm chưa có quy ước | đề ghi bằng 0 | đã sửa |
| Vừa | tl4 | tính cả 12 silhouette là quá tải | chỉ tính điểm d, cho sẵn trung bình | đã sửa |
| Vừa | q35 | tên "khoảng cách gộp" gây lẫn | gọi là "độ tương tự khi gộp" | đã sửa |
| Vừa | q37 → docs/08 | dạng này lấy từ lỗi ở tr.57; người đã đọc thẻ K9 có thể nhớ | số liệu khác, vẫn phải tính đường kính | chấp nhận |
| Nhẹ | q33 | "SSE không tăng theo k" chỉ đúng với nghiệm tối ưu | ghi rõ trong lời giải | đã sửa |
