# Bài 7 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch07.md](ch07.md), [ch07-nang-cao.md](ch07-nang-cao.md). Câu q24–q31, tl3, tl4 là nâng cao.

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Nhiều dữ liệu học thì thường tốt hơn; nhiều dữ liệu kiểm tra thì đánh giá tin cậy hơn | 4 | ● | q03 |
| 2 | Hiệu năng phụ thuộc phân bố, cỡ và tính đại diện của tập học | 4 | ● | q14, q22, q24 |
| 3 | Đánh giá lý thuyết và thực nghiệm | 5 | ○ | q03 |
| 4 | Đánh giá mô hình; chiến lược và độ đo | 6 | ● | q01 |
| 5 | Hold-out, hai tập không giao nhau, 2/3–1/3 | 8 | ● | q04, q07, q23 |
| 6 | Phân tầng: lý do, cách làm, giới hạn | 9 | ● | q05, q06, q14 |
| 7 | Hold-out lặp, lấy trung bình | 10 | ● | q04, q07, q08 |
| 8 | K-fold | 11 | ● | q06–q08, q13, tl2 |
| 9 | Kết hợp K-fold với phân tầng | 11 | ● | q06, q14, tl4 |
| 10 | Leave-one-out | 12 | ● | q04, q07, q13, q31, tl3 |
| 11 | Bootstrap: cách lấy, tập kiểm tra | 13 | ● | q09 |
| 12 | 63.2% và 36.8% | 13 | ● | q10 |
| 13 | Siêu tham số, lựa chọn mô hình, Tvalid | 14 | ● | q01, q12 |
| 14 | Chọn bằng hold-out hoặc CV; học lại trên D | 15 | ● | q13, tl2 |
| 15 | Quy trình ba tập | 17 | ● | q11, q12, q30, tl2, tl4 |
| 16 | Năm tiêu chí đánh giá | 18 | ● | q02 |
| 17 | Accuracy | 19 | ● | q12, q20, q26 |
| 18 | MAE | 19 | ● | q19, tl3 |
| 19 | Ma trận nhầm lẫn, TP, FP, FN | 20 | ● | q15, tl1 |
| 20 | Precision, recall từng lớp | 21 | ● | q16, tl1, q26–q28 |
| 21 | Micro, macro | 22 | ● | q17, tl1 |
| 22 | F1 và tính chất | 23 | ● | q16, q18 |
| 23 | So hai phương pháp | 24 | ● | q22, tl4 |
| 24 | Ảnh hưởng của cỡ dữ liệu, của siêu tham số | 16, 25, 26 | ● | q21, q22 |
| 25 | Số liệu bộ tin tức (1135 tin, 10 lớp) | 16 | ○ | bỏ trống |

Ý phụ bỏ trống: #25 là thuộc số liệu, không đo năng lực.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01 | q03 | | |
| MT2 | | q04, q05, q08 | q23 | q31 |
| MT3 | | q06 | q07, q09, q10 | |
| MT4 | | q11 | q12, q13, tl2 | |
| MT5 | | | | q14, tl3 |
| MT6 | | q15, q18, q19 | q16, tl1, q26 | |
| MT7 | | | q17, q20 | |
| MT8 | | q02, q21 | q22 | |
| MT9 | | | q29 | q25, q30 |
| MT10 | | | | q27, q28 |
| MT11 | | | | q24, tl4 |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| Chia dữ liệu | D lớn, học đắt; D rất nhỏ; cỡ vừa; lớp hiếm | q23 |
| K-fold | dữ liệu xếp theo lớp | q14 |
| K-fold | một phần có phân bố khác | q24 |
| LOO | lớp cân bằng tuyệt đối | q31 |
| Bootstrap | có mẫu lặp; n nhỏ và n lớn | q09, q10 |
| Độ đo | lớp lệch | q17, q20, q28, tl4 |
| Độ đo | lớp không được đoán lần nào | tl1 |
| Độ đo | nhiều lớp; hai lớp | q15, q16; q26, q27 |
| Hồi quy | sai số hai dấu | q19 |
| Chọn mô hình | cực đại ở ba cột khác nhau; phần cao bất thường | q12; tl2 |

## 4. Hiểu sai
21/21 mã (S1–S15, N1–N6) có câu bắt được, xem mục 7 của ch07.md và mục 5 của ch07-nang-cao.md. Hiểu sai ra số được `check-ch07.js` kiểm là bị chấm sai. Ngoại lệ: S3 (đảo micro/macro) đổi chỗ được phát hiện ở q17 và tl1 vì hai số khác nhau; micro-P và micro-R luôn bằng nhau nên đảo hai ô này không phát hiện được, và cũng không sai về số.

## 5. Bốn góc hỏi của mỗi kỹ thuật
| Kỹ thuật | Mục đích | Một bước làm gì | Khi nào hỏng | Tham số tăng thì sao |
|---|---|---|---|---|
| Hold-out, phân tầng | q03, q05 | q06, q07 | q14, q23 | q03 (cỡ tập kiểm tra) |
| K-fold, LOO | q08 | q06, q07, tl2, tl3 | q14, q24, q31 | q07, q13 (K tới n) |
| Bootstrap | q04 | q09 | – | q10 (n) |
| Chọn mô hình ba tập | q01 | q11, tl2 | q12, q25, q30 | q13 (cỡ lưới) |

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Sự kiện | | q02 | | | | |
| Khái niệm | q01 | q03, q05, q08, q18, q21 | q20, q22, q23 | q24, q27, q28 | q25 | |
| Quy trình | | q04, q06, q11, q15, q19 | q07, q09, q10, q12, q13, q16, q17, q26, q29, tl1, tl2 | q14, q31, tl3 | q30 | tl4 (một phần: thiết kế) |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 23/23 | 100% |
| Mục tiêu có câu | 11/11 | 100% |
| Lớp đầu vào | 10/10 | 100% |
| Hiểu sai | 21/21 | 100% |
| Kỹ thuật có ≥ 3/4 góc | 4/4 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q08 (đã có q04, q07) và q26 (đã có q16). Giữ q08 vì slide tr.11 nêu đúng lý do này để giới thiệu K-fold; giữ q26 làm bước đệm cho q27, q28.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** Không có.
3. **Đúng hết mà vẫn chưa làm được gì?** Tự viết phần lập luận của tự luận; tự chạy một thí nghiệm trọn vẹn trên dữ liệu thật.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
