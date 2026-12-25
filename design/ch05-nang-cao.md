# Bài 5 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt: ngày 25/12/2026 bạn yêu cầu "thiết kế xong tự duyệt rồi thực hiện luôn"; bạn **chưa đọc** bản này) · bản 2 · 25/12/2026 · Bổ sung cho [ch05.md](ch05.md)

## 0. Nguồn và mức độ tin cậy
Chỉ ghi link, không lưu file vào `refs/`. Câu trong web viết lại với dữ liệu mới; đáp án do script tính, không lấy từ nguồn.

| Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|
| [CMU 10-601 S25, Exam 2 practice](https://www.cs.cmu.edu/~mgormley/courses/10601-s25/handout/exam2_practice_solutions.pdf) câu 4.1–4.6 | phần mạng nơ-ron, bản chữ | có | nhãn 0/1, ngưỡng z > 0, bias b, ∂L/∂w (ngược dấu δ) | q28, q30, q36, q37, tl3 |
| [CMU 10-601 hè 2025, Practice](https://www.cs.cmu.edu/~hchai2/courses/10601/lectures/Midterm_Practice_Solns.pdf) câu 4.1–4.5 | phần perceptron, bản chữ | có tên "Solns"; bản chữ không thấy đáp án | Δw = yx, không có thừa số 2 | q34 |
| [MIT 6.891 F00, giữa kỳ](https://courses.csail.mit.edu/6.891-f00/midterm/solutions.pdf) bài 1 | câu 1–4, bản chữ | có | step tại z ≥ 0; chuỗi nơ-ron | q28, q30, tl3 |
| [GATE DA 2025 Q42](https://iitmbsc-student-projects.github.io/gate-da/papers/GATE-2025/question-42.html) | qua tóm tắt của agent đọc trang | có, trang cộng đồng | đạo hàm của y, không có E, không bias | q33 |
| [GATE DA 2024, hai mạng ReLU](https://www.geeksforgeeks.org/gate-da-2024-question-20/) | chỉ đề; hình không đọc được | không thấy | bias = 0 | q31 |
| [CMU 10-315 S20, recitation 6](https://www.cs.cmu.edu/~10315-s20/recitation/rec6_sol.pdf) | đầu bài và đề mục | có | ½(y − ŷ)², giống slide | tl4 (chỉ mượn dạng) |

Đề cũ IT3190: chưa có.

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có | Còn thiếu |
|---|---|---|
| Thiết kế trọng số cho vùng không tách tuyến tính | q13 chỉ nhận biết | tự ghép nơ-ron ẩn |
| Gradient qua nhiều tầng | q19 một tầng ẩn | nhiều đường, chuỗi dài, triệt tiêu |
| Mạng ReLU tương đương, nơ-ron tắt | q21 một mẫu | xét cả tập dữ liệu, bất biến |
| Perceptron: đổi η, đổi tỉ lệ | q10, q11 | lập luận về hội tụ |
| Gradient của cả mini-batch | q14 chỉ lỗi | trung bình gradient, so với incremental |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| NC1 | thiết kế, biến đổi mạng để biểu diễn một hàm | Phân tích, Sáng tạo | không |
| NC2 | suy luận dòng gradient: triệt tiêu, bùng nổ, nơ-ron tắt, đối xứng | Phân tích | tên gọi thì có, phép tính thì không |
| NC3 | đoán động học khi đổi η, α, kiểu cập nhật | Phân tích, Đánh giá | không |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài |
|---|---|---|
| 1 / 2 / 3 / 4 | 0 / 0 / 2 / 10 | 2 / 12 / 16 / 11 = 41 |

## 4. Danh sách câu
step(z) = 1 khi z > 0, ngược lại 0.

| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q28 | NC1 | 3 | single | Trục số: 1, 2 ○; 4, 5 ×; 7, 8 ○; h₁ = step(x − 3), h₂ = step(x − 6). Chọn nơ-ron ra | step(h₁ − h₂ − 0.5) | h₁ + h₂ − 0.5 (OR); h₁ + h₂ − 1.5 (AND); h₂ − h₁ − 0.5 (luôn 0) | 9, 23, 65 |
| q29 | NC1 | 4 | scenario | Tầng ẩn tuyến tính h₁ = 1 + x₁ + 2x₂, h₂ = 3x₁ − x₂, Net = 1 + 2h₁ − h₂; gộp lại; 100 nơ-ron ẩn tuyến tính có học được XOR? | (3, −1, 5) (0); không | w₀ = 1 hoặc 2 khi quên bias tầng ẩn | 8, 28 |
| q30 | NC2 | 4 | scenario | Chuỗi 4 nơ-ron sigmoid, Net = 0, δ₄ = 0.128; w = 1, 4, 8 | δ₃ 0.032, 0.128, 0.256; δ₁ 0.002, 0.128, 1.024 (0.0005) | quên f′ → không đổi | 11, 37, 39 |
| q31 | NC1 | 4 | single | Phép đổi nào giữ nguyên đầu ra với mọi x | ReLU: trọng số vào và bias × 4, trọng số ra ÷ 4 | bỏ bias; nhân −1; sigmoid | 11, 13 |
| q32 | NC2 | 4 | single | Hai nơ-ron ẩn khởi tạo giống hệt | giống nhau mãi, tương đương một nơ-ron ẩn | | 37, 61 |
| q33 | NC2 | 4 | multi, partial | Batch, 3 mẫu, 5 nơ-ron ẩn ReLU; nơ-ron nào có trọng số đầu vào không đổi | A (luôn tắt), C (trọng số ra 0) | B tắt 2/3 mẫu; E tắt 2/3 mẫu; D trọng số ra âm | 13, 37 |
| q34 | NC3 | 4 | single | Perceptron từ w = 0, η 0.5 → 2 | cùng số vòng, w gấp 4 | hội tụ nhanh hơn; phân kỳ; w y hệt | 22, 23 |
| q35 | NC3 | 4 | table | Momentum giới hạn: gradient hằng 1.9; gradient đổi dấu ±1.9; η = 0.1, α = 0.9 | 1.9 (0.01); 0.1 (0.005) | 0.19 (bỏ momentum) | 63 |
| q36 | NC2 | 3 | single | δ₁ của mạng tr.42 theo δ₆ | tổng hai đường, mỗi đường có f′ | thiếu một đường; nhân hai đường; thiếu f′ tầng giữa | 42, 50–52 |
| q37 | NC2 | 4 | single | Tầng ẩn đổi sang hard-limiter, chạy BP | trọng số vào tầng ẩn đứng yên, tầng ra vẫn học | không gì học; học như cũ; phân kỳ | 9, 25, 28 |

**Tự luận**
| ID | Đề | Điểm kiểm tra | Thang điểm (10) | Cũng chấp nhận | Sai lầm hay gặp |
|---|---|---|---|---|---|
| tl3 (NC1, mức 4) | Mạng ngưỡng nhận miền tam giác x₁ > 1, x₂ > 1, x₁ + x₂ < 6 | bảng h của 4 điểm; w₀ hợp lệ; mạng cho phần bù; tổ hợp h không xảy ra | bảng 3 · w₀ kèm lý do 3 · phần bù 2 · tổ hợp 2 | mọi bộ trọng số cho cùng bảng chân trị | w₀ = −3 (Net = 0 ở trong miền) |
| tl4 (NC3, mức 4) | 1-2-1, ẩn ReLU, ra tuyến tính, batch 2 mẫu (1, 4), (3, 2), η = 0.1 | Out; δ từng mẫu; trọng số mới; E_D trước/sau và chẩn đoán | tiến 2 · δ 3 · gradient trung bình 3 · chẩn đoán 2 | cộng gradient nếu ghi rõ E là tổng (đề cố định trung bình) | cộng không chia 2; E tăng thì kết luận tính sai |

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Câu |
|---|---|---|
| N1 | thêm tầng là thêm khả năng, dù tầng tuyến tính | q29 |
| N2 | δ không suy giảm qua tầng | q30 |
| N3 | chỉ cần sai số lớn là mọi trọng số được sửa | q33, q37 |
| N4 | ngẫu nhiên dữ liệu sẽ tự phá đối xứng | q32 |
| N5 | η lớn luôn phân kỳ hoặc luôn nhanh hơn, kể cả perceptron | q34 |
| N6 | cộng gradient mà quên chia \|D\| | tl4 |
| N7 | E tăng nghĩa là gradient sai | tl4 |
| N8 | momentum chỉ làm nhanh, không giảm dao động | q35 |

## 6. Kiểm đáp án
Xem mục 13 của [ch05.md](ch05.md).

## 7. Cách hiển thị, thẻ mới
Thẻ: `mang-no-ron`, `ham-kich-hoat`, `kien-truc`, `momentum`, `khoi-tao`. Mỗi `explanation` ghi nguồn dạng đề.

## 8. Cần bạn quyết định
Claude chọn: tên "vanishing/exploding gradient", phá đối xứng (q32), "dying ReLU" (q33) có nhãn "mở rộng ngoài slide"; phép tính chỉ dùng công thức trong slide. Dạng bị bỏ vì ngoài slide: softmax, cross-entropy, CNN, L2 trong mạng (để Bài 13), cây perceptron.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như dưới | Claude, theo ủy quyền tự duyệt |

## 10. Kết quả rà soát
Cùng cách soát và cùng giới hạn như ch05.md mục 14. `coverage-audit`: 14 dạng, xem [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md).

| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q33 | cập nhật từng mẫu thì C bắt đầu học sau mẫu đầu, vì trọng số ra của nó đổi | ghi rõ batch, chỉ một lần cập nhật | đã sửa |
| Nặng | q33 | gradient của các mẫu có thể triệt tiêu nhau | ghi d − Out > 0 ở cả ba mẫu, x không âm | đã sửa |
| Nặng | q33 | một Net của B bằng đúng 0 | đổi bias của B, E thành −2.5 và 0.5 | đã sửa, trước khi chốt đề |
| Nặng | tl4 | E_D tổng hay trung bình cho hai đáp án | đề ghi trung bình | đã sửa |
| Nặng | q30 | w đổi thì Net không còn bằng 0 | đề ghi bias được chọn để Net = 0 | đã sửa |
| Vừa | q28, tl3 | cùng ý ghép nơ-ron ngưỡng | q28 một chiều, hiệu hai ngưỡng; tl3 hai chiều, AND ba ngưỡng | chấp nhận |
| Vừa | q28 | xếp mức 4 nhưng chỉ cần thử bốn phương án | hạ xuống mức 3 | đã sửa |
| Vừa | q32, q37 | dễ nhầm hai kiểu "không học" | lời giải so hai trường hợp | đã sửa |
| Nhẹ | q34 | "η lớn vẫn hội tụ" trái với slide tr.23 | lời giải nêu rõ và giới hạn cho perceptron, dữ liệu tách được | đã sửa |
