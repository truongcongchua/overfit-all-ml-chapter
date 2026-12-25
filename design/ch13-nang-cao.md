# Bài 13 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (duyệt ủy quyền như [ch13.md](ch13.md); bạn chưa đọc) · bản 3 · 25/12/2026 · Bổ sung cho `ch13.md`

## 0. Nguồn và mức độ tin cậy
Không lưu file vào `refs/` (chưa hỏi quyền tải), chỉ ghi link. Chữ trích bằng `pdftotext`; chỉ đọc các câu liên quan tới Bài 13.

| Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|
| [Berkeley CS189, giữa kỳ xuân 2019](https://people.eecs.berkeley.edu/~jrs/189/exam/mids19.pdf) | câu 1(d), 1(j), 1(l), câu 4 | có | Q4 giống slide: λw² + RSS, không w₀; nhiễu N(0, 1) | tl3 (Q4) |
| [Berkeley CS189, giữa kỳ hè 2019](https://people.eecs.berkeley.edu/~jrs/189/exam/midsu19.pdf) | câu 1(h), ước lượng trung bình có phạt, MAP với Gauss/Laplace, câu 6 | có | có chỗ dùng ½λ; tiên nghiệm N(0, λI) nên λ là **phương sai** | q25, tl3 |
| [Washington CSE446, đề luyện giữa kỳ thu 2022](https://courses.cs.washington.edu/courses/cse446/22au/sections/06/practice-midterm-solutions.pdf) | toàn bộ mục 3–7 | có, chỉ đáp án | không nêu cách chia RSS | q25 |
| [CMU 10-601, đề luyện số 2 xuân 2025](https://www.cs.cmu.edu/~mgormley/courses/10601-s25/handout/exam2_practice_solutions.pdf) | câu 2, 3.3, 3.4 | có | hồi quy logistic | tl4 |
| Claude soạn | – | – | – | q22–q24, q26–q31 |

Đối chiếu từng dạng bài: [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md).

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| Suy ra bias và variance của Ridge | q04 cho sẵn dự đoán | nối bias, variance với λ |
| Nhiễu đo giảm thì λ đổi thế nào | q15 chỉ đổi σ → λ | vai trò của phương sai nhiễu |
| Ridge có bất biến khi đổi thang đo không | – | đã có ở Bài 3 (ch03-q28), không làm lại |
| Bạn chọn λ bằng lỗi test, đúng hay sai | q17 | rò rỉ khi chuẩn hóa, khi tăng cường dữ liệu; mép lưới đã có ở ch03-q31 |
| L1 cho nghiệm thưa | q11 chỉ nhận dạng | tính được lúc nào hệ số bằng 0, nhìn bằng hình học |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| MT9 | tính nghiệm Lasso và Ridge khi AᵀA = I, giải thích ngưỡng về 0 | Vận dụng, Phân tích | công thức ngưỡng mềm: có, đề cho sẵn hoặc suy ra được |
| MT10 | phân tích bias/variance của Ridge theo λ | Phân tích | suy ra từ tr.6 và 12 |
| MT11 | đoán hệ quả khi đổi giả định: giới hạn s, phương sai nhiễu, trung bình của tiên nghiệm | Phân tích | không |
| MT12 | phát hiện lỗi trong quy trình chọn λ và tăng cường dữ liệu | Đánh giá | không |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 | 0 | 2 |
| 2 | 0 | 12 |
| 3 | 4 (q22, q24, q30, q31) | 12 |
| 4 | 8 (q23, q25–q29, tl3, tl4) | 9 |
| Tổng | 12 | 35 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Đủ phương án nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q22 | 9 | 3 | table | AᵀA = I, z = Aᵀy = (4, −0.4, 1.2), λ = 1; công thức cho sẵn | Ridge 2; −0.2; 0.6 · Lasso 3.5; 0; 0.7 (0.01) | ngưỡng λ thay λ/2: 3, 0, 0.2; ridge trừ thay chia | 12, 13 |
| q23 | 9 | 4 | single | RSS + λ‖w‖₁, Aᵀy = (6, −10, 4), không w₀. λ nhỏ nhất để cả vector bằng 0 | 20 | 10 (quên hệ số 2 của đạo hàm RSS); 8 (chỉ xét hệ số nhỏ nhất); không có λ hữu hạn (đúng cho Ridge) | 13 |
| q24 | 11 | 3 | table | Σx² = 2, Σxy = 8; min RSS với w² ≤ s, s = 1, 4, 25; tìm w và λ tương đương | w 1; 2; 4 · λ 6; 2; 0 (0.01) | luôn nằm trên biên: w = 5, λ = −0.4; λ = s | 12, 20 |
| q25 | 11 | 4 | table | nhiễu τ² = 2 rồi 0.5; tiên nghiệm Gauss σ² = 0.25; Laplace b = 0.8; mục tiêu RSS + λg | 8; 2 · 5; 1.25 (0.01) | quên τ²: 4; quên 2 ở Laplace: 2.5; đảo tỉ số 0.125 | 16–18 |
| q26 | 12 | 4 | single | 1000 ảnh, tăng cường lên 10 000 rồi mới chia; validation 98%, ảnh mới 81% | chia ảnh gốc trước, chỉ tăng cường phần huấn luyện | bỏ tăng cường; tăng độ phức tạp; tạo thêm bản sao | 15 |
| q27 | 11 | 4 | multi, partial | tiên nghiệm N(1, 0.25), nhiễu 1, Σx² = 4, Σxy = 12 | phạt 4(w − 1)²; w = 2; σ² → 0 thì w → 1 | w = 1.5 (coi trung bình là 0); σ² → ∞ thì w → 1 | 8, 16–18 |
| q28 | 9 | 4 | table | min (w₁ − 2)² + (w₂ − 0.5)² với ‖w‖₁ ≤ 1 hoặc ‖w‖₂ ≤ 1 | L1 (1, 0) · L2 (0.970, 0.243) (0.005) | chia theo tổng: (0.8, 0.2); chiếu lên đường thẳng rồi quên góc: (1.25, −0.25) | 11, 20 |
| q29 | 11 | 4 | single | AᵀA = (5 4; 4 5), Aᵀy = (11, 7); bảng w theo λ = 0, 1, 3, 7, 15; w₂ = −1, −0.1, 0.25, 0.3125, 0.25 | bảng hợp lý: chỉ độ dài cả vector phải không tăng | code sai vì đổi dấu; code sai vì \|w₂\| tăng; do quên phạt w₀ | 12, 21 |
| q30 | 5 | 3 | table | P (4.5; 0), Q (0.5; 2), R (2; 0.6) là (½⟨w·w⟩; Σξ); C = 0.5, 2, 10; đổi sang λ với Σξ + λ‖w‖² | Q, R, P; λ = 1; 0.25; 0.05 | λ = 1/C: 2; 0.5; 0.1; đảo Q, P | 14 |
| q31 | 6 | 3 | table | val theo epoch 0.90 0.70 0.58 0.60 0.55 0.57 0.59 0.61; kiên nhẫn 1 và 2, quy tắc ghi trong đề | dừng 4, dùng 3 · dừng 7, dùng 5 | dùng trọng số lúc dừng; dừng ngay khi chạm đáy | 15 |

### Tự luận
**tl3 (MT10, mức 4).** y = ωx + N(0, 1), x = (1, 1, 1, 1) cố định, Ridge không w₀, điểm cần đoán z = 1, ω = 0.5.
- Điểm kiểm tra: E[w_λ] = ωSxx/(Sxx + λ), Var = Sxx/(Sxx + λ)²; bảng λ = 0, 4, 12: bias² 0; 0.0625; 0.1406 · variance 0.25; 0.0625; 0.0156 · err 1.25; 1.125; 1.1563 (`tol` 0.002); khi ω = 2, λ = 4: bias² 1, err 2.0625, OLS tốt hơn.
- Thang điểm (10): suy ra kỳ vọng và phương sai 4 · bảng 3 · nhận xét đánh đổi 1 · trường hợp ω = 2 và kết luận có điều kiện 2.
- Cũng chấp nhận: để dạng phân số; bỏ σ² nếu ghi rõ là so phần giảm được.
- Sai lầm: Var = 1/(Sxx + λ) → 0.125; bias = ωλ/Sxx → 0.25; quên σ² → 0.125.

**tl4 (MT12, mức 4).** Báo cáo chọn λ có 5 bước cho 500 mẫu, λ ∈ {0.1, 1, 10, 100}; val 0.48, 0.41, 0.44, 0.70; test 0.50, 0.46, 0.42, 0.69.
- Điểm kiểm tra: ba bước sai (chuẩn hóa trên cả 500 mẫu; chọn λ bằng test; kết luận "luôn"); λ = 1, lỗi báo 0.46; sắp xếp quy trình đúng; chọn theo lỗi huấn luyện sẽ luôn ra λ = 0.1.
- Thang điểm (10): mỗi lỗi kèm lý do 2 (6) · chọn lại λ và số báo cáo 2 · quy trình 2.
- Cũng chấp nhận: kiểm tra chéo thay cho validation; huấn luyện lại trên train + validation trước khi đo test.
- Sai lầm: báo 0.42 (test nhỏ nhất) hoặc 0.41 (lỗi validation).

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Con số | Câu |
|---|---|---|---|
| N1 | ngưỡng Lasso là λ thay vì λ/2 | 3; 0.2 · λ = 10 | q22, q23 |
| N2 | Lasso không thể đưa hết về 0 | – | q23 |
| N3 | nghiệm ràng buộc luôn nằm trên biên | w = 5 | q24 |
| N4 | λ không phụ thuộc phương sai nhiễu | 4 | q25 |
| N5 | tăng cường dữ liệu trước hay sau khi chia đều như nhau | – | q26 |
| N6 | chính quy hóa luôn kéo về 0 | 1.5 | q27 |
| N7 | nghiệm ràng buộc là thu nhỏ theo tỉ lệ | (0.8, 0.2) | q28 |
| N8 | từng hệ số phải đơn điệu theo λ | – | q29 |
| N9 | dùng trọng số lúc dừng thay vì lúc tốt nhất | 4; 7 | q31 |
| N10 | Ridge luôn tốt hơn OLS | – | tl3, tl4 |

## 6. Kiểm đáp án
Gộp trong [check-ch13.js](../web/tools/check-ch13.js). q22, q24, q25, q27, q28, q29, tl3 có đường thứ hai: dò lưới, giải hệ, hoặc mô phỏng.

## 7. Cách hiển thị, thẻ `tags` mới
Câu nâng cao có thẻ `nang-cao`. Thẻ mới của bài: `chinh-quy-hoa`, `overfitting`, `chon-lambda`, `nang-cao`. tl4 dùng loại câu `order` bên trong scenario.

## 8. Cần bạn quyết định
Claude đã chọn theo ủy quyền:
1. Công thức ngưỡng mềm (q22) và "kiên nhẫn" (q31) nằm ngoài slide; đề cho đủ quy tắc, lời giải ghi "mở rộng ngoài slide".
2. Không tải đề vào `refs/`; muốn lưu lâu dài thì cần bạn cho phép.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như dưới | Claude, theo ủy quyền tự duyệt |
| 3 | q24 (đổi đơn vị), q26 (λ ở mép lưới), q27 (hai cột trùng) trùng dạng với ch03-q28, q31, q32 làm song song | thay bằng ba câu mới | Claude, theo ủy quyền tự duyệt |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q22 | bản nháp có hệ số đúng bằng ngưỡng (0.5 = λ/2) | đổi thành −0.4 và 1.2 | đã sửa |
| Nặng | q25 | slide cho λ = 1/b, đề dùng RSS nên phải là 2τ²/b | đề ghi rõ mục tiêu và hai mật độ; lời giải nêu chỗ khác slide | đã sửa |
| Nặng | q31 | "dừng sớm" không có quy tắc duy nhất | đề ghi quy tắc kiên nhẫn đầy đủ | đã sửa |
| Nặng | q24, q26, q27 | bản 2 trùng dạng với ch03-q28, q31, q32 | thay câu | đã sửa |
| Vừa | q22 | cùng công thức với ch03-q34 | q34 một biến; q22 so cách co của ba hệ số trong cùng vector | chấp nhận |
| Vừa | tl4 | cùng ý rò rỉ với ch07-q30 | tl4 thêm chọn lại λ, sắp xếp quy trình, số khác | chấp nhận |
| Vừa | q30 | chỉ có hai ứng viên thì đoán đúng 50% | thêm ứng viên R | đã sửa |
| Nhẹ | tl3 | ω = 2 dễ bị hiểu là ngoài phạm vi | thêm câu dẫn | đã sửa |
