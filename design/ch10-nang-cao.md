# Bài 10 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt theo ủy quyền ngày 25/12/2026; bạn **chưa đọc**) · bản 2 · Bổ sung cho [ch10.md](ch10.md)

## 0. Nguồn và mức độ tin cậy
Không tải file nào vào dự án; chỉ đọc và ghi link. Dữ liệu trong web đều viết mới.

| Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|
| [CMU 10-601, giữa kỳ xuân 2009](https://www.cs.cmu.edu/~epxing/Class/10701-20/exams/601-M-S09.pdf) | bản chữ các câu 1, 2, 5, 6; không xem hình | có, chính thức | nhãn 0/1 | dạng của q30, q31, q34, q35 |
| [CMU 10-315, giữa kỳ 2 xuân 2023](https://www.cs.cmu.edu/~10315-s24/10315_S24_Practice_Midterm2_sol.pdf) | bản chữ phần mô hình sinh, MLE/MAP, Naïve Bayes | có, chính thức | φ là tham số Bernoulli; NB Bernoulli, không làm trơn | dạng của q32, q34, q35 |
| Đề cũ IT3190 | không có | – | – | – |

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| Tìm ranh giới quyết định GNB | q19, q29 chỉ dự đoán một điểm | ngưỡng, và khi phương sai khác nhau |
| MAP với tiên nghiệm liên tục, tăng số mẫu | q14 chỉ có giả thuyết rời rạc | tham số liên tục, hội tụ về MLE |
| MLE cho phân bố khác Gauss | q16, q17 | tự lập log-likelihood |
| Mô hình sinh tính được gì | – | cả dạng |
| Giả định naïve bị vi phạm | q20 chỉ hỏi định nghĩa | hậu quả bằng số |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| NC1 | suy ra ranh giới quyết định của GNB | Phân tích | không (dùng công thức tr.43) |
| NC2 | tìm MLE/MAP cho tham số liên tục mới | Vận dụng, Phân tích | dạng phân bố nằm ngoài slide, đề cho công thức |
| NC3 | dự đoán hậu quả khi giả định naïve sai | Phân tích | không |
| NC4 | đánh giá làm trơn và tính số học | Đánh giá | làm trơn: có |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 | 0 | 3 |
| 2 | 0 | 14 |
| 3 | 3 | 16 |
| 4 | 7 | 8 |
| Tổng | 10 (9 câu + 1 tự luận) | 41 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q30 | NC1 | 4 | table | N(1,1) và N(5,1); ngưỡng khi φ_A = 0.5 và 0.8 | 3; 3.35 (0.01) | 2.65 (dời ngược chiều); 4.39 (quên chia hiệu trung bình) | 43 |
| q31 | NC1 | 4 | single | N(2,1) và N(2,9), tiên nghiệm đều | A khi 0.43 < x < 3.57 | một ngưỡng x = 2; trùng trung bình thì không tách được; vùng bị đảo | 43 |
| q32 | NC2 | 3 | table | p(θ) = 6θ(1−θ); 4 ngửa/1 sấp, rồi 40/10 | MLE 0.8, 0.8; MAP 0.714, 0.788 (0.002) | trung bình hậu nghiệm 0.667, 0.778 | 35, 36 |
| q33 | NC3 | 4 | scenario | tỉ số likelihood 3, φ = 0.2; cột bị chép đôi | 0.429; 0.692 (0.002); đổi lớp | bỏ tiên nghiệm 0.75, 0.9 | 21, 46 |
| q34 | NC3 | 4 | multi | Từ φ, μ, σ² của GNB đã học tính được gì | sinh mẫu mới; P(x); P(y\|x₁) khi thiếu x₂ | hiệp phương sai thật trong lớp; khẳng định giả định naïve đúng | 25, 39, 43 |
| q35 | NC2 | 3 | table | mật độ λe^{−λx}, dữ liệu 1, 2, 3, 6 | λ 0.333 (0.002); log-likelihood −8.39 (0.01) | λ = 3 (quên nghịch đảo) | 35, 38 |
| q36 | NC3 | 4 | scenario | hai lớp 4 điểm cùng μ, cùng σ², hiệp phương sai trái dấu | μ 0; σ² 2.5; cov 2 và −2 (0.01); GNB cho 0.5 | | 39, 42, 46 |
| q37 | NC4 | 4 | single | cộng α, α → rất lớn | θ đều dần, quyết định theo φ | về MLE; không đổi; về 0 | 45, 46 |
| q38 | NC4 | 3 | single | Python nhân 200 xác suất ra 0.0 cả hai lớp | cộng log | làm trơn; bỏ tiên nghiệm; kết luận hòa | 38, 46 |
| tl3 | NC2 | 4 | scenario, tự luận | μ ~ N(2, 1), σ² = 4 đã biết, dữ liệu 4, 6, 8, 6 | MLE 6; MAP 4; n = 16 thì 5.2 | trung bình cộng của MLE và μ₀ **trùng** 4 tại n = 4, nên phải có điểm kiểm tra n = 16 (trung bình cộng vẫn ra 4) | 36, 38 |

**Thang điểm tl3 (10):** log hậu nghiệm 3 · đạo hàm và nghiệm 3 · hai kết quả số 2 · nhận xét về n và tiên nghiệm 2. Cũng chấp nhận: viết dạng trung bình có trọng số; cực tiểu hóa tổng bình phương có phạt.

## 5. Ngân hàng nhiễu mới
N1 dời ngưỡng về phía sai · N2 cùng trung bình thì không phân lớp được · N3 lẫn đỉnh và trung bình hậu nghiệm · N4 chép cột không ảnh hưởng · N5 mô hình sinh biết cả tương quan thật · N6 α lớn thì gần MLE.

## 6. Kiểm đáp án
Trong `check-ch10.js`: q30, q31 tìm nghiệm bằng chia đôi; q32, q35, tl3 dò lưới log hậu nghiệm; q36 tính lại từ tọa độ; q37 chạy MNB với α tăng dần; q38 chạy phép nhân thật. Script nháp Python đối chiếu scikit-learn và scipy.

## 7. Cách hiển thị, thẻ `tags` mới
Thẻ mới: `xac-suat`, `naive-bayes`, `gauss`, `gmm`, `mo-hinh-xac-suat`. Câu nâng cao có thêm thẻ `nang-cao`.

## 8. Cần bạn quyết định
Claude tự chọn: giữ q32, q35, tl3 dù phân bố nằm ngoài slide (đề cho đủ công thức, kỹ năng là MLE/MAP của tr.35–38); giữ q37 dù làm trơn ngoài slide.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như mục 10 | Claude, theo ủy quyền |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | tl3 | n = 4 thì MAP trùng trung bình cộng của MLE và μ₀, cách làm sai vẫn ra 4 | thêm ô n = 16 (5.2) | đã sửa |
| Nặng | q31 | biên không nêu | đề hỏi khoảng, làm tròn 2 chữ số | đã sửa |
| Vừa | q36 | gần ý tưởng XOR của Bài 4 q12 | thuật toán, dữ liệu, kết luận đều khác | chấp nhận |
| Vừa | q33 → q34 | cùng chạm giả định naïve | q33 tính hậu quả, q34 hỏi mô hình lưu thông tin gì | chấp nhận |
| Nhẹ | q32, q35, q37, tl3 | nội dung ngoài slide | ghi "mở rộng ngoài slide" trong lời giải | đã sửa |
