# Bài 3 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch03.md](ch03.md), [ch03-nang-cao.md](ch03-nang-cao.md) (câu q27–q34, tl3, tl4).

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Hồi quy: học hàm cho ra số từ các cặp (x, y) | 4 | ● | q01 |
| 2 | Mô hình tuyến tính; học là tìm w | 5 | ● | q01 |
| 3 | Tuyến tính theo w, không nhất thiết theo x | 5 | ● | q02 |
| 4 | Dự đoán cho mẫu mới | 7 | ● | q03, q09, tl1 |
| 5 | Vô số hàm, cần thước đo | 8 | ● | q06 |
| 6 | Mất mát bình phương, tuyệt đối, hinge | 9 | ● | q04, q26, q30 |
| 7 | Lỗi kỳ vọng; vì sao không tối thiểu trực tiếp | 9, 10 | ● | q05 |
| 8 | RSS, lỗi thực nghiệm | 11 | ● | q06, tl1 |
| 9 | Lỗi tổng quát hóa (theo slide) | 11 | ● | q07 |
| 10 | OLS: mục tiêu, đạo hàm bằng 0 | 12 | ● | q11, q29 |
| 11 | Ma trận A có cột 1; w* = (AᵀA)⁻¹Aᵀy | 12, 13 | ● | q08, q09, q10, q25, tl1 |
| 12 | Ví dụ OLS tr.14 | 6, 14 | ○ | thẻ K1 |
| 13 | AᵀA không khả nghịch | 15 | ● | q12, q27, tl2 |
| 14 | OLS tốn tính toán khi nhiều chiều | 15 | ○ | thẻ K4 |
| 15 | OLS dễ overfitting | 15 | ● | q13 |
| 16 | Ridge: mục tiêu | 16 | ● | q14, q21 |
| 17 | Dạng ràng buộc, t | 17 | ● | q17 |
| 18 | Nghiệm Ridge | 18, 19 | ● | q15, tl2, tl4 |
| 19 | Ridge luôn có nghiệm; tăng lỗi tập học | 18 | ● | q19, tl2, tl4 |
| 20 | Phụ thuộc mạnh vào λ | 18, 21 | ● | q18, q31, tl3 |
| 21 | Nên bỏ phạt w₀ | 19 | ● | q16, q33 |
| 22 | So sánh OLS/Ridge trên dữ liệu ung thư | 20 | ○ | q19 (lời giải) |
| 23 | Đường hệ số theo λ | 21 | ● | q16, q19 |
| 24 | LASSO: mục tiêu L1 | 22 | ● | q21, q34 |
| 25 | LASSO không khả vi | 22 | ● | q23 |
| 26 | Nghiệm thưa, hình học; co và chọn | 23 | ● | q22, q24, q32, q34 |
| 27 | Hệ số 0 trong bảng | 24 | ● | q20 |
| 28 | Bốn cách nhìn về phạt (Tikhonov, Zaremba, Bayes, Ng) | 16 | ○ | bỏ trống: Bài 13 |

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01 | q02, q03 | | |
| MT2 | q07 | q04, q05 | q06, q26, q30 | |
| MT3 | | q08, q10, q11 | q09, tl1 | q25, q29 |
| MT4 | | | q12, q13, tl2 | q27 |
| MT5 | q14 | | q15, q16 | q28, q33, tl4 |
| MT6 | | q17, q19 | q18 | q31, tl3 |
| MT7 | | q20, q22, q23 | q21, q34 | q24, q32 |

## 3. Kiểu đầu vào
| Lớp | Câu |
|---|---|
| Điểm không thẳng hàng, thường | q09, tl1 |
| Khớp hoàn toàn (RSS = 0) | q13, tl2, q33 |
| Ngoại lai | q26, q30 |
| Cột phụ thuộc; cột hằng; M < n + 1 | q12, q27, tl2 |
| Mẫu trùng (không gây suy biến) | q12 |
| λ = 0; vừa; → ∞ | tl3; q15; q16 |
| λ tốt nhất nằm ở biên lưới | q31 |
| Có / không phạt w₀ | q15, q33 / q16, q33 |
| Đổi đơn vị thuộc tính | q28 |
| Thuộc tính trùng nhau | q32 |
| LASSO: hệ số còn khác 0 / về 0 | q34 |

## 4. Hiểu sai
15/15 mã S1–S15 và 7/7 mã N1–N7 có câu bắt được. Hiểu sai ra số được `check-ch03.js` kiểm là bị chấm sai.

## 5. Bốn góc hỏi
| Phương pháp | Tối ưu gì | Một bước làm gì | Khi nào hỏng | Siêu tham số tăng |
|---|---|---|---|---|
| OLS | q06, q11 | q08, q09 | q12, q13 | – (không có) |
| Ridge | q14, q21 | q15, q16 | q28, q33 | q17–q19, tl3 |
| LASSO | q21 | q34 | q23, q32 | q34 |

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá |
|---|---|---|---|---|---|
| Sự kiện, khái niệm | q01, q07, q14 | q02, q05, q17, q19, q20, q22, q23 | q12, q13, q26 | q27, q32, q33 | q24 |
| Quy trình | | q03, q04, q08, q10, q11 | q06, q09, q15, q16, q18, q21, q30, q34, tl1, tl2 | q25, q28, q29, tl4 | q31, tl3 |

## 7. Chỉ số
Ý lõi 24/24 · mục tiêu 7/7 · lớp đầu vào 11/11 · hiểu sai 22/22 · phương pháp có ≥ 3 góc 3/3.

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q03 (đã có q09) và q11 (đã có q09, q10). Giữ làm bước đệm mức 2.
2. **Ý lõi chỉ có câu mức 1?** Ý 1, 2, 9; ý 1–2 được dùng ngầm ở mọi câu, ý 9 slide chỉ nêu định nghĩa.
3. **Đúng hết mà vẫn chưa làm được gì?** Tự chứng minh công thức, đọc đồ thị thật, chạy trên dữ liệu lớn.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; bạn chưa soát danh sách này.
