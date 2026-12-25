# Bài 13 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch13.md](ch13.md), [ch13-nang-cao.md](ch13-nang-cao.md) (q22 trở đi, tl3, tl4).

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Hàm càng phức tạp càng dễ khớp D; nhiều hàm khớp hoàn toàn | 4 | ● | q02 |
| 2 | Khớp hoàn toàn có thể tổng quát kém | 4 | ● | q02, q05 |
| 3 | Mô hình y = y* + ε; lỗi của phương pháp là kỳ vọng theo D và ε | 5 | ● | q04 |
| 4 | err = σ² + bias² + variance | 6 | ● | q03, q04, tl3 |
| 5 | σ² không giảm được | 6 | ● | q03 (lời giải), q04 |
| 6 | Đánh đổi bias–variance theo độ phức tạp | 6, 7 | ● | q03, q05, tl3 |
| 7 | Chính quy hóa thêm thông tin, giảm overfitting, xử lý bài toán đặt không chỉnh | 8 | ● | q01, q27; bài toán suy biến ở Bài 3 (ch03-tl2, q32) |
| 8 | Ưu tiên hàm đơn giản trong số các hàm khớp tốt | 8 | ● | q08 |
| 9 | Hàm mục tiêu L + λg(w), vai trò từng phần | 9, 10 | ● | q01, q08 |
| 10 | λ lớn thì phạt nặng; không quá lớn, không quá nhỏ | 10 | ● | q08, q17 |
| 11 | L0, L1, L2, Lp | 11 | ● | q06, q07 |
| 12 | Hình dạng vùng L1, L2 | 11 | ● | q07, q28 |
| 13 | Ridge | 12 | ● | q10, q11 |
| 14 | Lasso, nghiệm thưa | 13, 24 | ● | q11, q22, q23 |
| 15 | Tiên nghiệm Laplace | 13, 18 | ● | q14, q15, q25 |
| 16 | SVM: số hạng phạt và C | 14 | ● | q12, q30 |
| 17 | Dropout, BN, tăng cường dữ liệu, dừng sớm | 15 | ● | q13, q26, q31 |
| 18 | Chính quy hóa là MAP | 16 | ● | q14, tl2, q27 |
| 19 | Ridge ↔ tiên nghiệm Gauss, λ = σ⁻² | 17, 18 | ● | q15, tl2, q25 |
| 20 | λ lớn thì tiên nghiệm tập trung quanh 0 | 19 | ● | tl2 |
| 21 | Dạng ràng buộc g(w) ≤ s | 20 | ● | q16, tl1, q24, q28 |
| 22 | Đường hệ số theo λ | 21 | ● | q09, q29 |
| 23 | Hiệu quả thực tế, chọn λ | 22 | ● | q17, q19, tl1, tl4 |
| 24 | Quan điểm hiện đại, mô hình rất giàu | 23 | ● | q20 |
| 25 | Lợi ích và hạn chế | 24 | ● | q18, q11 |
| 26 | Tên các tác giả | 8, 15, 25 | ○ | bỏ trống |

Ý phụ bỏ trống: tên tác giả không đo năng lực.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | | q02 | q05 | |
| MT2 | | q03 | q04 | tl3 |
| MT3 | q01 | | q08 | |
| MT4 | | q06, q07 | | q28 |
| MT5 | | q09, q12 | q10, q11, q22, q30 | q23, q29 |
| MT6 | | q13 | q31 | q26 |
| MT7 | | q14, q15 | tl2 | q25, q27 |
| MT8 | q18 | q16, q19, q20 | q17, tl1, q24 | q21, tl4 |

## 3. Kiểu đầu vào
| Đối tượng | Lớp đầu vào | Câu |
|---|---|---|
| Ridge | λ = 0 | q10, tl1, tl3 |
| Ridge | λ vừa; λ lớn | q10, q21 |
| Ridge | thuộc tính tương quan, hệ số đổi dấu | q29 |
| Ridge | phạt cả w₀ | q21 |
| Lasso | dưới ngưỡng, trên ngưỡng; hệ số âm | q22 |
| Lasso | λ đủ lớn để mọi hệ số bằng 0 | q23 |
| Chuẩn | phần tử âm; phần tử 0 | q06 |
| Ràng buộc | chặt; lỏng (không chạm biên) | q24 |
| Ràng buộc | nghiệm ở góc; nghiệm trên cung tròn | q28 |
| Chọn λ | cực tiểu nằm trong lưới (mép lưới: ch03-q31) | q17 |
| Tăng cường | trước hay sau khi chia | q26 |
| MAP | σ² nhỏ, σ² → ∞; nhiễu khác 1; trung bình khác 0 | tl2; q25; q27 |

Thuộc về Bài 3, không làm lại: hai cột trùng nhau, đổi đơn vị thuộc tính, cực tiểu ở mép lưới.

## 4. Hiểu sai
S1–S18 của [ch13.md](ch13.md) và N1–N10 của [ch13-nang-cao.md](ch13-nang-cao.md) đều có câu bắt được. Hiểu sai ra số được `check-ch13.js` kiểm là bị chấm sai.

## 5. Bốn góc hỏi
| Đối tượng | Tối ưu gì | Một bước làm gì | Khi nào dừng/hỏng | Siêu tham số tăng thì sao |
|---|---|---|---|---|
| Ridge | q08 | q10 | q21, tl3 | q09, q29 |
| Lasso | q14 | q22 | – | q23 |
| Chọn λ | q17 | tl1 | tl4 | q19 |
| Dừng sớm | – | q31 | q31 | q31 (lời giải) |

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Sự kiện | q18 | q13 | | | | |
| Khái niệm | q01 | q02, q07, q09, q12, q14, q16, q19, q20 | q05, q11 | q23, q27, q29 | q21, q26 | |
| Quy trình | | q03, q06, q15 | q04, q08, q10, q17, q22, q24, q30, q31, tl1, tl2 | q25, q28, tl3 | tl4 | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 25/25 | 100% |
| Mục tiêu có câu | 8/8 | 100% |
| Lớp đầu vào | 12/12 | 100% |
| Hiểu sai | 28/28 | 100% |
| Đối tượng có ≥ 3/4 góc | 4/4 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q19 (ý 23 đã có q17). Giữ vì tập đọc bảng của slide mà không suy diễn quá số liệu.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** Không có ý nào: phần hạn chế ở ý 25 dựa vào q18, phần lợi ích của L1 với dữ liệu thưa có ở q11.
3. **Đúng hết mà vẫn chưa làm được gì?** Chạy Ridge/Lasso bằng thư viện và tự viết phép suy ra MAP: web không chấm được.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
