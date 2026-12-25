# Bài 10 – độ phủ

Cách đo: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch10.md](ch10.md), [ch10-nang-cao.md](ch10-nang-cao.md) (câu nâng cao in nghiêng).

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Mô hình là tập giả định; ba nguồn bất định | 5, 6 | ● | q07 |
| 2 | Quy trình mô hình hóa | 7 | ○ | bỏ trống |
| 3 | Không gian mẫu, biến cố | 9, 10 | ○ | nền của q02 |
| 4 | Tiên đề, P(A hoặc B), phần bù | 11 | ● | q02, q03 |
| 5 | Biến nhiều giá trị, tổng bằng 1 | 12 | ● | q14, q23 |
| 6 | Xác suất đồng thời | 13, 14 | ● | q02 |
| 7 | Xác suất có điều kiện | 15–17 | ● | q02, q04 |
| 8 | Độc lập và hệ quả | 18, 19 | ● | q03 |
| 9 | Độc lập có điều kiện | 20, 21 | ● | q05, q20, *q33* |
| 10 | Quy tắc chuỗi, tích, tổng | 21, 22 | ● | q04, q05, q06 |
| 11 | Bayes và tên từng thành phần | 23 | ● | q01, q06 |
| 12 | Mô hình xác suất = giả định về cách sinh dữ liệu | 25 | ● | q08, *q34* |
| 13 | Biến quan sát/ẩn, cục bộ/toàn cục; ký hiệu đồ thị | 26, 27 | ● | q08 |
| 14 | Mô hình có hướng, vô hướng, Bayes | 27 | ○ | bỏ trống |
| 15 | Mật độ Gauss | 28 | ● | q10, q12 |
| 16 | Một Gauss không đủ; GMM | 29–31 | ● | q11, q12 |
| 17 | LDA, HMM, CRF, mô hình sinh sâu | 32 | ○ | bỏ trống |
| 18 | Suy diễn và học | 33 | ● | q09 |
| 19 | MLE | 35 | ● | q14, q15, *q32, q35* |
| 20 | MAP; quan hệ với MLE | 36 | ● | q13–q15, *q32, tl3* |
| 21 | Bayes đầy đủ | 35, 36 | ● | q15 |
| 22 | i.i.d., mẹo log | 38 | ● | q16, *q38* |
| 23 | MLE của Gauss | 38 | ● | q17 |
| 24 | GNB: quá trình sinh, học φ, μ, Σ | 39–42 | ● | q18, q19, q21, tl1 |
| 25 | GNB: dự đoán | 43 | ● | q18, q19, q29, tl1, *q30, q31* |
| 26 | Dùng hay bỏ tiên nghiệm lớp | 43 | ● | q19, *q30* |
| 27 | MNB: dữ liệu đếm từ | 44, 45 | ● | q23, q28 |
| 28 | MNB: học θ | 45 | ● | q23, q24, tl2, *q37* |
| 29 | MNB: dự đoán, bỏ hệ số Γ | 46 | ● | q25, q26, tl2 |
| 30 | Giả định độc lập có điều kiện của NB | 46 | ● | q20, *q33, q36* |
| 31 | Không có nghiệm đóng; suy diễn khó | 47 | ● | q27 |

Ý phụ bỏ trống: #2 là hình tổng quan; #14, #17 chỉ nêu tên. Không đo được năng lực nào ngoài nhớ danh sách.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | | q02, q03, q04 | q05 | *q33* |
| MT2 | q01 | | q06 | |
| MT3 | | q07, q08, q09 | | *q34* |
| MT4 | | q10, q11 | q12 | |
| MT5 | q13 | q15 | q14, *q32* | *tl3* |
| MT6 | | q16 | q17, *q35, q38* | |
| MT7 | q20 | | q18, q19, q21, q22, tl1 | q29, *q30, q31, q36* |
| MT8 | | q23, q26, q27, q28 | q24, q25, tl2 | *q37* |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| Bayes | tiên nghiệm rất lệch | q06 |
| MLE/MAP | giả thuyết rời rạc; tham số liên tục | q14; *q32, tl3* |
| MAP | tiên nghiệm đều; ít mẫu; nhiều mẫu | q15; *q32, tl3* |
| Gauss | mật độ > 1; phương sai 0 | q10; q22 |
| GNB | phương sai bằng nhau; khác nhau; trung bình trùng nhau | *q30*; q19, q29; *q31* |
| GNB | tiên nghiệm lệch làm đổi lớp | q19 |
| GNB | thuộc tính tương quan, lặp | *q33, q36* |
| MNB | từ lặp trong văn bản; từ chưa gặp; văn bản rất dài | q25; q24, tl2; *q38* |

## 4. Hiểu sai
16/16 mã S1–S16 có câu bắt được (mục 7 của blueprint). Hiểu sai ra số được `check-ch10.js` kiểm là bị chấm sai.

## 5. Bốn góc hỏi của mỗi thuật toán
| Thuật toán | Tối ưu gì | Một bước làm gì | Khi nào dừng/hỏng | Siêu tham số tăng thì sao |
|---|---|---|---|---|
| MLE/MAP | q13, q15 | q14, q17 | q27 | *q32, tl3* (số mẫu, độ mạnh tiên nghiệm) |
| GNB | q19 | q18, tl1 | q22, *q36* | – (không có) |
| MNB | q25 | q23, tl2 | q24 | *q37* (α) |

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Sự kiện | q01 | q08 | | | | |
| Khái niệm | q13, q20 | q03, q07, q09, q10, q11, q15, q26, q27, q28 | q05, q21, q22, q24 | *q33, q34, q36* | *q37* | |
| Quy trình | | q02, q04, q16, q23 | q06, q12, q14, q17, q18, q19, q25, tl1, tl2, *q32, q35, q38* | q29, *q30, q31, tl3* | | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 27/27 | 100% |
| Mục tiêu có câu | 8/8 | 100% |
| Lớp đầu vào | 8/8 dòng | 100% |
| Hiểu sai | 16/16 | 100% |
| Thuật toán có ≥ 3/4 góc | 3/3 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q02 và q04 cùng chạm ý 7; giữ q04 vì là câu duy nhất tính quy tắc chuỗi ba biến. q28 dễ nhưng là câu chọn phương pháp duy nhất.
2. **Ý lõi chỉ có câu mức 1?** Không có.
3. **Đúng hết mà vẫn chưa làm được gì?** Tự viết phép đạo hàm: web chỉ kiểm thứ tự bước (q16) và kết quả (q17, q35, tl3).

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
