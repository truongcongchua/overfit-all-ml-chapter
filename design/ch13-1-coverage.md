# Bài 13.1 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch13-1.md](ch13-1.md), [ch13-1-nang-cao.md](ch13-1-nang-cao.md). Câu nâng cao (q25–q34, tl3) in nghiêng.

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Bias cao ↔ underfitting, variance cao ↔ overfitting | 6 | ● | q01, q02 |
| 2 | Bộ học không ổn định | 7, 8 | ● | q03 |
| 3 | Mục tiêu của học kết hợp | 9 | ● | q03, *q27* |
| 4 | Dùng cho cả học không giám sát (consensus clustering) | 10 | ○ | bỏ trống |
| 5 | Các bộ phải khác nhau | 12, 17, 32 | ● | q07, *q25, q26* |
| 6 | Bỏ phiếu đa số, trung bình | 13 | ● | q04, q05, tl2 |
| 7 | Trung bình có trọng số, học trên validation | 14 | ● | q04, q05, q06 |
| 8 | Gating | 15 | ● | q04 |
| 9 | Stacking, tầng hai học trên validation | 16 | ● | q04, q06 |
| 10 | Bootstrap: n lần, có hoàn lại, ~36.8% vắng mặt | 19 | ● | q08, q09, q10 |
| 11 | Bootstrap phân tầng | 19 | ○ | bỏ trống |
| 12 | Ba bước của bagging | 20 | ● | q08, tl2 |
| 13 | Đánh giá trên dữ liệu ngoài bootstrap | 21 | ● | q08, q09, tl2, *q28* |
| 14 | Ưu, nhược điểm của bagging | 21, 22 | ● | q22, *q34* |
| 15 | Random subspaces: mục tiêu, cách làm | 23, 25 | ● | q11, q12 |
| 16 | Rừng = bagging + subspaces mức nút | 27 | ● | q11 |
| 17 | Rừng: không tỉa, ưu nhược điểm | 28, 30 | ● | q13 |
| 18 | Thư viện scikit-learn cho rừng | 29 | ○ | q13 (lời giải) |
| 19 | Boosting nhằm giảm bias | 33 | ● | q02, q14, *q34* |
| 20 | Quy tắc đơn giản, bộ học yếu | 34–36 | ● | tl1, *q32* |
| 21 | Tuần tự, tập trung mẫu khó | 35, 37 | ● | q14 |
| 22 | Arcing và AdaBoost | 38 | ● | q15 |
| 23 | Viola–Jones | 39 | ○ | bỏ trống |
| 24 | Boosting khi ít dữ liệu, khi bộ đầu khớp hết | 40 | ● | q12, *q32* |
| 25 | ε theo D_t | 42, 43 | ● | q17, q19, q24, tl1 |
| 26 | α | 43 | ● | q16, q21, *q33* |
| 27 | Cập nhật và chuẩn hóa D | 43 | ● | q17, q18, q19, *q29* |
| 28 | H = sign(Σ αh) | 43, 48 | ● | q17, q20, *q33* |
| 29 | Vì sao gộp stump tạo được biên phức tạp | 44–48 | ● | q20, *tl3* |
| 30 | Đưa trọng số vào việc học | 49 | ● | q15, *q31* |
| 31 | Lỗi huấn luyện giảm nhanh, O(log n) | 50 | ● | *q30*, q23 |
| 32 | Bộ gốc nên yếu | 50, 53 | ● | q22, *q31, q32* |
| 33 | Ngoại lai, nhiễu nặng dần | 51, 53 | ● | q22, *q34* |
| 34 | Overfitting và số vòng L | 52, 53 | ● | q23 |
| 35 | Gradient Boosting | 54 | ○ | bỏ trống |

Ý phụ bỏ trống: #4, #23, #35 slide chỉ nêu tên; #11 chỉ là một ghi chú.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01 | q03 | q02 | |
| MT2 | | q04 | q05 | q06 |
| MT3 | | q07 | | |
| MT4 | | q08 | q09, q10, tl2 | |
| MT5 | | q11, q13 | q12 | |
| MT6 | q14 | q15 | | |
| MT7 | | q16, q17 | q18, q19, q20, q21, tl1 | q24 |
| MT8 | | | q23 | q22 |
| MT9 | | | q25, q27 | q26 |
| MT10 | | | | q28 |
| MT11 | | | q30, q31 | q29, q32, q33, tl3 |
| MT12 | | | | q34 |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| Bỏ phiếu | phiếu đa số và trọng số trái nhau; giống nhau | q05 |
| Bỏ phiếu | bộ độc lập; trùng lỗi một phần; bản sao; kém hơn ngẫu nhiên | q25, q26 |
| Bagging | mẫu lặp; mẫu vắng mặt; một mẫu ngoài bootstrap | q09, tl2 |
| Bootstrap | n nhỏ; n rất lớn | q10 |
| AdaBoost | D đều; D lệch | q18; q19 |
| AdaBoost | ε = 0.5; ε > 0.5; ε = 0 | q21; q21; q32 |
| AdaBoost | một bộ át các bộ khác | q20, q33 |
| AdaBoost | nhãn sai, ngoại lai | q22 |
| Bộ gốc | ổn định, bias cao; không ổn định, variance cao | q34 |

## 4. Hiểu sai
26/26 mã S1–S26 có câu bắt được (mục 7 của blueprint, mục 5 của bản nâng cao). Với hiểu sai ra số, `check-ch13-1.js` kiểm rằng kết quả sai bị chấm sai. Hiểu sai không ra số (S9–S17, S23–S25) là phương án nhiễu hoặc ô mã, kiểm bằng đọc.

## 5. Bốn góc hỏi của mỗi thuật toán
| Thuật toán | Tối ưu gì | Một bước làm gì | Khi nào dừng/hỏng | Siêu tham số tăng thì sao |
|---|---|---|---|---|
| Bagging | q02, q34 | q08, tl2 | q34 (bộ gốc bias cao) | q27 (L) |
| Random subspaces | q12 | q11 | – | – |
| AdaBoost | q14 | q18, q19 | q21, q22, q32 | q23, q30 (L) |

Random subspaces chỉ có 2/4 góc: slide không nói khi nào nó hỏng hay ảnh hưởng của q, ngoài q ≪ p. Cỡ tập con thuộc tính trong rừng đã hỏi ở ch04-q26.

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Sự kiện | q01, q14 | | | | | |
| Khái niệm | | q03, q04, q07, q11, q13 | q02, q12, q21, q23, q25, q27 | q06, q26, q32, q33 | q22, q34 | |
| Quy trình | | q08, q15, q16, q17 | q05, q09, q10, q18, q19, q20, q30, q31, tl1, tl2 | q24, q28, q29, tl3 | | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 30/30 | 100% |
| Mục tiêu có câu | 12/12 | 100% |
| Lớp đầu vào | 9/9 dòng | 100% |
| Hiểu sai | 26/26 | 100% |
| Thuật toán có ≥ 3/4 góc | 2/3 | 100% (random subspaces: lý do ở mục 5) |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q18 (ý 27 đã có q19). Giữ vì là bước đệm trước khi trọng số lệch.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** Không có.
3. **Đúng hết mà vẫn chưa làm được gì?** Tự chọn và tinh chỉnh ensemble trên dữ liệu thật; tự viết lập luận, vì web chỉ kiểm điểm kiểm tra.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
