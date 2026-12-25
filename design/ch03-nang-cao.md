# Bài 3 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt theo ủy quyền ngày 25/12/2026; bạn chưa đọc) · bản 2 · Bổ sung cho [ch03.md](ch03.md)

## 0. Nguồn và mức độ tin cậy
Đọc trực tuyến, **không tải vào `refs/`** (quy tắc: phải hỏi bạn trước khi tải). Đọc phần liên quan tới hồi quy bằng bản trích chữ, không xem ảnh từng trang.

| Nguồn | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|
| [CMU 10-701, ôn giữa kỳ, xuân 2026](https://www.cs.cmu.edu/~10701-s26/recs/midterm_practice_sol.pdf) | có | X thay A | q27 |
| [CMU 10-601, bài luyện, hè 2025](https://www.cs.cmu.edu/~hchai2/courses/10601/lectures/Midterm_Practice_Solns.pdf) | có; bản trích không giữ được dấu đã chọn ở câu đúng/sai | trung bình bình phương 1/N, θ thay w | q29, q30, q31 |
| [UW CSE 446/546, giữa kỳ, thu 2022](https://courses.cs.washington.edu/courses/cse446/23sp/exams/pastexams/22au-midterm-solutions.pdf) | có | – | q28, q32, q34 |
| [UW CSE 446, giữa kỳ, đông 2023](https://courses.cs.washington.edu/courses/cse446/23au/exams/pastexams/23wi-midterm-solutions.pdf) | có | – | đối chiếu độ phủ |

q33, tl3, tl4 do Claude soạn. Chưa có đề cũ IT3190. Đối chiếu từng dạng: [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md).

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có | Còn thiếu |
|---|---|---|
| Thêm thuộc tính là tổ hợp tuyến tính | q12 chỉ hỏi suy biến | hỏi hậu quả với dự đoán |
| Nhân dữ liệu với hằng số | không | OLS bất biến, Ridge thì không |
| Hồi quy ngược x theo y | không | hiểu OLS tối thiểu sai số theo phương nào |
| Mô hình chỉ có hằng số | không | mất mát nào cho trung bình, trung vị |
| Chọn λ sai quy trình | q18 đọc bảng | λ tốt nhất nằm ở biên lưới |
| Hai thuộc tính trùng | không | Ridge chia đều, LASSO không duy nhất |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| MT3+ | giải thích OLS đo sai số theo y | Phân tích | không |
| MT5+ | phân tích Ridge khi đổi đơn vị, dời y, viết lại thành OLS | Phân tích | tl4: một phần |
| MT6+ | chọn λ trọn quy trình | Đánh giá | không |
| MT7+ | LASSO một biến, thuộc tính trùng | Vận dụng, Phân tích | q34: công thức cho sẵn |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài |
|---|---|---|
| 1 / 2 | 0 / 0 | 3 / 12 |
| 3 | 2 (q30, q34) | 13 |
| 4 | 8 (q27, q28, q29, q31, q32, q33, tl3, tl4) | 10 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q27 | 4 | 4 | single | OLS đã khớp với x₁, x₂; thêm x₃ = x₁ − x₂ | dự đoán tốt nhất không đổi, AᵀA suy biến | RSS giảm vì thêm thuộc tính; hệ số x₃ tự về 0; overfit nặng hơn | 5, 15 |
| q28 | 5 | 4 | table | x 1,2,3; y 1,5,9; x′ = 10x; OLS và Ridge λ = 2 không phạt w₀; dự đoán tại x = 4 | OLS 13, 13; Ridge 9, 12.92 (0.01) | Ridge cũng bất biến: 9 | 12, 19 |
| q29 | 3 | 4 | scenario | x 1–5; y 2,1,6,5,6; hồi quy hai chiều | m₁ 1.2; m₂ 0.55; lý do m₂ ≠ 1/m₁ (0.83) | nghịch đảo 0.83 | 11, 12 |
| q30 | 2 | 3 | table | f = c; y 1,2,3,4,15; bình phương, tuyệt đối, bình phương + 5c² | 5; 3; 2.5 | đảo trung bình, trung vị; quên λ | 9, 16 |
| q31 | 6 | 4 | single | lưới λ 0.1, 1, 10, 100; validation 52, 47, 39, 33 | thử thêm λ > 100 | chốt 100; chọn 0.1; dùng tập kiểm tra | 18, 21 |
| q32 | 7 | 4 | scenario | x₁ = x₂, không w₀; (4,0), (2,2), (1,3) | Ridge chọn (2,2); LASSO hòa cả ba | Ridge chọn (4,0); LASSO luôn bỏ một | 16, 22, 23 |
| q33 | 5 | 4 | scenario | x 1,2,3; y 1,3,5 và y + 100; λ = 2 | không phạt w₀: 1, 1; phạt: 1.27, 28.55 | phạt w₀ không ảnh hưởng độ dốc | 19 |
| q34 | 7 | 3 | table | một biến, Σx² = 4, Σxy = 6; λ = 4, 20; công thức cho sẵn | Ridge 0.75, 0.25; LASSO 1, 0 | dùng λ thay λ/2: 0.5; quên max: −1 | 18, 22 |

### Tự luận
| ID | Đề | Lời giải mẫu (điểm kiểm tra) | Thang điểm (10) | Cũng chấp nhận | Sai lầm hay gặp |
|---|---|---|---|---|---|
| tl3 (MT6) | Học x 1–4, y 1,4,3,8; validation (0,2), (6,8); λ ∈ {0, 5, 15}, không phạt w₀ | w₁ 2, 1, 0.5; w₀ −1, 1.5, 2.75; RSS học 6, 11, 17.25; RSS validation 18, 0.5, 5.625; chọn λ = 5 | hệ số 4 · RSS 3 · chọn 1 · tập báo cáo 2 | giải hệ 2×2 thay công thức | chọn λ = 0 theo RSS học; báo 0.5 là lỗi trên dữ liệu mới |
| tl4 (MT5) | Viết Ridge thành OLS trên dữ liệu thêm; x 0, 2; y −0.5, 6.5; λ = 4, phạt cả w₀ | dòng thêm (2,0), (0,2) với y = 0; A′ᵀA′ 6, 2, 8; A′ᵀy′ 6, 13; w 0.5, 1.5; bỏ dòng (2,0) nếu không phạt w₀ | dòng thêm 3 · hệ 3 · nghiệm 2 · giải thích 2 | dòng (−2,0), (0,−2) khi làm giấy | thêm λ thay √λ: 18, 2, 20 |

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Câu |
|---|---|---|
| N1 | thêm cột phụ thuộc giúp khớp tốt hơn | q27 |
| N2 | Ridge không phụ thuộc đơn vị đo | q28 |
| N3 | đường hồi quy ngược là hàm ngược | q29 |
| N4 | λ tốt nhất trên lưới là tối ưu dù ở biên | q31 |
| N5 | LASSO luôn bỏ một trong hai thuộc tính trùng | q32 |
| N6 | phạt w₀ là vô hại | q33 |
| N7 | dùng λ thay √λ hoặc λ/2 | q34, tl4 |

## 6. Kiểm đáp án
Bản nháp: numpy và scikit-learn 1.7.2 (`Ridge`, `Lasso` với alpha = λ/2 khi có một mẫu), dò lưới cho q34. Bản chính: `check-ch03.js`.

Kết quả: 2353 phép kiểm đều qua (khoảng 2000 phép là thử ngẫu nhiên cho q19). Thử sửa hỏng 11 chỗ (đáp án, dữ liệu đề, phương án), script bắt được cả 11. Đã dựng cả 38 câu trên web với đáp án đúng và đáp án trống: chấm đúng, không còn ký hiệu định dạng thô, không tràn ngang ở cỡ 375 px; đã xem ảnh chụp ba câu và ba thẻ.

Giới hạn: q27, q29 (phần lý do), q32 (kết luận), tl4 (phần giải thích) là lập luận, kiểm bằng đọc. q10 đã chạy numpy ở bản nháp, script chỉ so chuỗi đáp án.

## 7. Cách hiển thị, thẻ `tags` mới
Bảng, scenario sẵn có. Thẻ mới: `hoi-quy`.

## 8. Cần bạn quyết định
1. q34 (công thức LASSO một biến) và tl4 (Ridge là OLS trên dữ liệu thêm) đi quá slide một bước; đề cho sẵn công thức hoặc gợi ý, lời giải ghi "mở rộng ngoài slide". Giữ hay bỏ?
2. **Bạn đã quyết:** giữ cả hai bên năm dạng câu trùng với Bài 13 (q17, q28, q31, q32, q33; xem mục 10), để ôn lặp. Không đổi câu nào.
3. Có tải bốn file nguồn vào `refs/` không?

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như bảng | Claude, theo ủy quyền |
| 2 (không đổi câu) | – | ghi quyết định giữ năm dạng câu trùng với Bài 13 | bạn |

## 10. Kết quả rà soát
Khung `assessment-validity-checker`; so với cả câu đã viết của Bài 4.

| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q31 | bản đầu "chọn λ trên tập kiểm tra" trùng ý ch04-q17 | đổi sang λ ở biên lưới | đã sửa |
| Nặng | q32 | nguồn UW coi LASSO sẽ đưa một hệ số về 0; khi hai cột trùng hệt thì mọi cách chia không âm đều hòa | hỏi theo giá trị hàm mục tiêu | đã sửa |
| Nặng | tl4 | dòng (−2, 0) cũng đúng | đề ghi "số không âm" và thứ tự dòng | đã sửa |
| Vừa | q30 | số mẫu chẵn thì trung vị không duy nhất | dùng 5 mẫu | đã sửa |
| Vừa | q28 | làm tròn w₁ còn 2 chữ số cho 13 | đề đòi giữ 4 chữ số | đã sửa |
| Vừa | q33 | tính hai hệ 2×2 khá dài | cho sẵn định thức và tổng | đã sửa |
| Vừa | q17, q28, q31, q32, q33 | cùng **dạng** với ch13-q16, q24, q26, q27, q21 (Bài 13 được viết song song ở phiên khác); dữ liệu và cách hỏi khác nhau | giữ cả hai bên | bạn đã quyết, không đổi câu |
| Nhẹ | nhiều câu, thẻ | khoảng trắng trong khối công thức bị web gộp; dấu gạch trên x bị lệch | dùng khoảng trắng rộng, viết x_{tb}, y_{tb} | đã sửa |
| Nhẹ | tl3 | chỉ có 2 điểm validation | lời giải nêu đây là giới hạn của ví dụ | chấp nhận |
