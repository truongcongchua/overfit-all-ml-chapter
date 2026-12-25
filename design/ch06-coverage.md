# Bài 6 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Gồm cả câu nâng cao (q29–q37, tl3, tl4).

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Lịch sử, vị thế của SVM | 5, 6 | ○ | bỏ trống |
| 2 | Bài toán hai lớp, nhãn ±1, giả thiết tách được | 7 | ● | q02, q12 |
| 3 | f(x) và quy tắc dấu | 8 | ● | q02 |
| 4 | Vô số siêu phẳng, chọn lề lớn nhất | 9, 10 | ● | q01 |
| 5 | H+, H−, không có điểm ở giữa | 11 | ● | q05, q12 |
| 6 | Khoảng cách điểm – siêu phẳng | 12 | ● | q02 |
| 7 | Lề = 2/‖w‖ | 12, 13 | ● | q03, q05 |
| 8 | Bài toán gốc, viết lại thành cực tiểu | 14, 15 | ● | q06, q10 |
| 9 | Tối ưu có ràng buộc, hàm Lagrange | 16–18 | ● | q07 |
| 10 | Gốc và đối ngẫu | 19, 22, 23 | ● | q07, q18, tl4 |
| 11 | KKT, bù trừ, support vector | 20 | ● | q08, q37 |
| 12 | KKT cần và đủ do lồi | 21 | ● | q12, q37 |
| 13 | w*, b* từ α | 24 | ● | q09, tl1 |
| 14 | Dự đoán chỉ cần support vector | 25 | ● | q09, q11, q28 |
| 15 | Dữ liệu nhiễu, không tách được | 26, 27 | ● | tl2, tl3 |
| 16 | Biến bù ξ | 28 | ● | q13, q16 |
| 17 | Hằng số C, số mũ k | 29 | ● | q14, q15, q34 |
| 18 | Bài toán lề mềm, hinge loss | 30 | ● | q13, q14, q27 |
| 19 | Lagrange và KKT lề mềm, μ | 31–33 | ● | q16 |
| 20 | Đối ngẫu lề mềm: α ≤ C | 34 | ● | q18 |
| 21 | b* từ 0 < α < C | 35 | ● | q17, q19, tl2 |
| 22 | Ba trường hợp của α; nghiệm thưa | 36 | ● | q16, q28 |
| 23 | Chọn C bằng validation | 37 | ● | q25, q36 |
| 24 | Ánh xạ sang không gian đặc trưng | 39–42 | ● | q20, q23 |
| 25 | Huấn luyện và dự đoán với φ | 43 | ● | q23, q24 |
| 26 | Khó khăn: tìm φ, lời nguyền số chiều | 44 | ○ | q22 (lời giải) |
| 27 | Kernel trick | 45, 46 | ● | q20, q22, q24, tl4 |
| 28 | Kernel thông dụng | 47 | ● | q21, q32 |
| 29 | Điều kiện Mercer | 47 | ○ | q30 |
| 30 | Thuộc tính thực, nhiều lớp | 48 | ● | q26, q36 |
| 31 | Khó diễn giải | 48 | ○ | bỏ trống |
| 32 | Thư viện | 49 | ○ | bỏ trống |
| 33 | Ba câu hỏi tr.51 | 51 | ● | q27, q28 |

Ý phụ bỏ trống: #1, #32 là thông tin tham khảo; #31 slide chỉ có một dòng nhận xét.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | | q02 | | |
| MT2 | q01 | q03, q04, q06 | q05 | |
| MT3 | | q07, q08, q17 | q09 | |
| MT4 | | | q10, q11, tl1 | q12 |
| MT5 | | q13, q15 | q14, q27 | |
| MT6 | | q18 | q16, q19, tl2 | |
| MT7 | | q20, q21, q22 | q23, q24 | tl4 |
| MT8 | | q26 | q25, q28 | |
| MT9 | | | | q29, q37 |
| MT10 | | | | q32, q33, q36 |
| MT11 | | | q31 | q30 |
| MT12 | | | q34, q35 | tl3 |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| Phân lớp | f > 0, f < 0, f = 0 | q02 |
| Lề cứng | hai SV; ba SV; điểm trên lề; điểm ngoài lề | q10; q09, tl1; q37; q11 |
| Lề cứng | cặp gần nhất không phải nghiệm | q12 |
| Lề mềm | α = 0; 0 < α < C; α = C | q16, q19, tl2 |
| Lề mềm | ngoài lề; trong lề đúng phía; sai phía | q13, tl3 |
| Lề mềm | mọi α = C | q35 |
| Dữ liệu | không tách được; ngoại lai | tl2; tl3 |
| Kernel | đa thức; RBF; ánh xạ tường minh; không hợp lệ | q21, tl4; q21, q32; q20, q23; q30 |
| Nhiều lớp | OVR; OVO | q26 |

## 4. Hiểu sai
24/24 mã S1–S24 có câu bắt được: mục 7 của [ch06.md](ch06.md), mục 5 của [ch06-nang-cao.md](ch06-nang-cao.md). Hiểu sai ra số được `check-ch06.js` kiểm là bị chấm sai.

## 5. Bốn góc hỏi của mỗi thuật toán
| Thuật toán | Tối ưu gì | Một bước làm gì | Khi nào dừng/hỏng | Siêu tham số tăng thì sao |
|---|---|---|---|---|
| SVM lề cứng | q01, q06 | q09, q10 | q12, q33 | – (không có) |
| SVM lề mềm | q14, q34 | q16, q17 | q19, q35 | q15, tl3 |
| SVM kernel | tl4 | q21, q24 | q30, q32 | q32 |

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Khái niệm | q01 | q04, q06, q08, q15, q18, q22, q26 | q11, q28 | q30, q34, q37 | q25, q36 | |
| Quy trình | | q02, q03, q07, q13, q17, q20, q21 | q05, q09, q10, q14, q16, q19, q23, q24, q27, q31, tl1, tl2 | q12, q29, q35, tl3, tl4 | q32, q33 | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 28/28 | 100% |
| Mục tiêu có câu | 12/12 | 100% |
| Lớp đầu vào | 9/9 dòng | 100% |
| Hiểu sai | 24/24 | 100% |
| Thuật toán có ≥ 3/4 góc | 3/3 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q03 (ý 7 có q05) và q19 (ý 21 có q17, tl2). Giữ q03 làm bước đầu; giữ q19 vì "tính b từ điểm α lớn nhất" là lỗi dễ mắc.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** Ý 4 (q01), nhưng ý này là tiền đề của mọi câu tìm lề.
3. **Đúng hết mà vẫn chưa làm được gì?** Giải bài toán đối ngẫu bằng thuật toán lặp (slide tr.23 không dạy); vẽ hình.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
