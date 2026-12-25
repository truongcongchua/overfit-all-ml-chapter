# Bài 5 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch05.md](ch05.md), [ch05-nang-cao.md](ch05-nang-cao.md). Chỉ số ở mục 7 tính **chỉ với câu cơ bản** (q01–q27, tl1, tl2); câu nâng cao ghi thêm để tham khảo.

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Nơ-ron: Net, f, Out | 7 | ● | q01, q02 |
| 2 | Bias và vai trò | 7, 8 | ● | q02, q03 |
| 3 | Hard-limiter | 9 | ● | q02, q04, q37 |
| 4 | Threshold logic | 10 | ● | q02, q04 |
| 5 | Sigmoid, α, θ, đạo hàm theo chính nó | 11 | ● | q02, q04–q06 |
| 6 | Tanh | 12 | ● | q02, q04 |
| 7 | ReLU | 13 | ● | q02, q04, q05, q21 |
| 8 | Tầng, số nơ-ron, kết nối đầy đủ | 14, 15 | ● | q07 |
| 9 | Tiến / phản hồi / phản hồi bên / hồi quy | 16, 17 | ● | q08 |
| 10 | Học tham số và học cấu trúc | 18 | ● | q09 |
| 11 | Học là cực tiểu hàm lỗi thực nghiệm | 19, 24 | ● | q14 |
| 12 | Perceptron: đầu ra, mặt phân cách | 20 | ● | q10, tl2 |
| 13 | Perceptron: luật cập nhật, batch | 21, 22 | ● | q10–q12, tl2 |
| 14 | Điều kiện hội tụ, không tách được | 23 | ● | q13, q34 |
| 15 | Gradient, hướng giảm | 25, 26 | ● | q15 |
| 16 | Incremental, mini-batch, tiêu chí dừng | 27 | ● | q16, q20 |
| 17 | BP: hai pha, cần f khả vi | 28–30 | ● | q04, q17 |
| 18 | Lan truyền tiến | 31–33, 42–48 | ● | q21, tl1 |
| 19 | δ tầng ra | 34, 35, 49 | ● | q18, tl1 |
| 20 | δ tầng ẩn | 36–38, 50–54 | ● | q19, q21, tl1 |
| 21 | Δw = ηδx, tổng quát nhiều tầng | 39, 55–60 | ● | q19, q21, q27, tl1, q36 |
| 22 | Thuật toán BP đầy đủ, dừng theo ngưỡng E | 40, 41 | ● | q20 |
| 23 | Khởi tạo, bão hòa | 61 | ● | q22 |
| 24 | Tốc độ học | 62 | ● | q15, q24 |
| 25 | Momentum | 63 | ● | q23, q35 |
| 26 | Số nơ-ron ẩn chọn bằng thực nghiệm | 64 | ○ | q25 (lời giải) |
| 27 | Xấp xỉ phổ quát | 65 | ● | q25 |
| 28 | Ưu, nhược, khi nào dùng | 66, 67 | ● | q26 |
| 29 | Nguồn gốc sinh học, AlphaGo | 4–6 | ○ | bỏ trống |
| 30 | Adam, AdaGrad | 19 | ○ | bỏ trống |
| 31 | Thư viện | 68 | ○ | bỏ trống |

Bỏ trống: #29, #31 là thông tin nền; #30 slide chỉ nêu tên.

## 2. Mục tiêu × mức (kèm nâng cao)
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01 | q03 | | |
| MT2 | | q02, q04, q05, q06 | | |
| MT3 | q09 | | q07, q08 | |
| MT4 | | q12 | q10, q11, q13, tl2 | |
| MT5 | | q14, q16 | q15 | |
| MT6 | | q17, q18, q20 | q19, q21, tl1 | q27 |
| MT7 | | | q22, q23, q24 | |
| MT8 | | q25 | q26 | |
| NC1 | | | q28 | q29, q31, tl3 |
| NC2 | | | q36 | q30, q32, q33, q37 |
| NC3 | | | | q34, q35, tl4 |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| Hàm kích hoạt | vùng giữa; bão hòa hai phía | q02; q05 |
| Perceptron | đoán đúng (không cập nhật) | q11, tl2 |
| Perceptron | sai với d = 1; sai với d = −1 | q11; q10 |
| Perceptron | Net = 0; trọng số 0 | q11; tl2 |
| Perceptron | không tách được | q13 |
| Gradient descent | η nhỏ; η quá lớn | q15, q24 |
| Backprop | δ dương; δ âm | q18 |
| Backprop | một đầu ra; nhiều đầu ra | q21, tl1; q19 |
| Backprop | ReLU tắt | q21 |
| Backprop | sigmoid bão hòa | q22 |
| Momentum | cùng hướng; đổi hướng | q23 |

## 4. Hiểu sai
17/17 mã S1–S17 có câu bắt được (mục 7 blueprint). Với hiểu sai ra số, `check-ch05.js` kiểm rằng kết quả sai bị chấm sai. Tám mã N1–N8 thuộc phần nâng cao.

## 5. Bốn góc hỏi
| Thuật toán | Tối ưu gì | Một bước làm gì | Khi nào dừng/hỏng | Siêu tham số tăng thì sao |
|---|---|---|---|---|
| Perceptron | – (không cực tiểu hàm E của tr.24) | q10, q11 | q12, q13, tl2 | q34 |
| Gradient descent | q14 | q15 | q15 | q15, q24 |
| Backpropagation | q14, q18 | q19, q21, tl1 | q20, q22 | q23, q24 |

Perceptron chỉ đủ 3 góc khi tính cả q34 (nâng cao).

## 6. Anderson–Krathwohl (cả nâng cao)
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Khái niệm | q01, q09 | q03, q04, q06, q25 | q08, q13, q22, q24, q26 | q30–q34, q37 | | |
| Quy trình | | q02, q05, q12, q14, q16–q18, q20 | q07, q10, q11, q15, q19, q21, q23, q28, q36, tl1, tl2 | q27, q29, q35 | tl4 | tl3 |

## 7. Chỉ số (câu cơ bản)
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 27/27 | 100% |
| Mục tiêu có câu | 8/8 | 100% |
| Lớp đầu vào | 11/11 dòng | 100% |
| Hiểu sai | 17/17 | 100% |
| Thuật toán có ≥ 3/4 góc | 2/3; 3/3 khi tính nâng cao | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q18 (đã nằm trong tl1) và q12 (đã có q11). Giữ q18 làm bước đệm trước q19, giữ q12 vì mã giả là dạng dễ ra thi.
2. **Ý lõi chỉ phủ bởi câu mức 1?** Chỉ ý 10 (học tham số / học cấu trúc); slide cũng chỉ định nghĩa.
3. **Đúng hết mà vẫn chưa làm được gì?** Tự chứng minh công thức δ bằng quy tắc chuỗi (web không chấm lời văn); huấn luyện mạng bằng thư viện (slide không có code).

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
