# Bài 1 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch01.md](ch01.md), [ch01-nang-cao.md](ch01-nang-cao.md). Bảng này tính cả hai bản.

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Vì sao cần ML và DM, câu chuyện thành công | 4–15 | ○ | bỏ trống |
| 2 | ML và DM khác nhau ở mục đích | 16, 21 | ● | q01 |
| 3 | Dữ liệu có và không cấu trúc | 17 | ○ | Bài 2 q02, Bài 11 thẻ 5 |
| 4 | Quy trình hướng insight | 18 | ● | q09 |
| 5 | Quy trình hướng sản phẩm | 19 | ● | q08 |
| 6 | Tiến bộ của Watson | 20 | ○ | bỏ trống |
| 7 | Máy học khi nào; (T, P, E) | 22–24 | ● | q02, q03, q07, q17, q21 |
| 8 | Ánh xạ, mô hình, tham số | 25 | ● | q11 |
| 9 | Tập học, nhãn | 26 | ● | q03, q11 |
| 10 | Có giám sát: phân lớp, hồi quy | 27, 29 | ● | q04, q05 |
| 11 | Nhiều lớp và đa nhãn | 28 | ● | q04, q06 |
| 12 | Không giám sát | 30–32 | ● | q04 |
| 13 | Xác định loại hàm cần học | 33 | ● | q10, tl1 |
| 14 | Chọn tập học đại diện | 33 | ● | q10, q19, tl1 |
| 15 | Chọn mô hình và thuật toán | 34 | ● | q10, q11 |
| 16 | No-free-lunch | 35 | ● | q12, q18 |
| 17 | Cỡ dữ liệu, nhiễu | 36 | ● | q13, q20 |
| 18 | Tổng quát hóa | 37 | ● | q17, q22 |
| 19 | Định nghĩa và nguyên nhân overfitting | 38 | ● | q13, q14, tl2 |
| 20 | Lỗi theo độ phức tạp | 39, 40 | ● | q15, q16 |
| 21 | Chính quy hóa | 41 | ○ | thẻ 7, Bài 13 |

Ý phụ bỏ trống: #1, #6 là sự kiện minh họa, không hỏi thuộc lòng.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01 | q09 | | |
| MT2 | q02 | q03, q07 | tl1 | |
| MT3 | | q05, q06 | q04 | |
| MT4 | | q08, q10, q11 | | |
| MT5 | | q12 | | |
| MT6 | | q13, q15 | q14, q16 | |
| NC1 | | | q17, q22 | |
| NC2 | | | | q18 |
| NC3 | | | | q19, q20, tl2 |
| NC4 | | | | q21 |

## 3. Kiểu đầu vào
| Kỹ năng | Lớp đầu vào | Câu |
|---|---|---|
| Phân loại bài toán | nhãn hai giá trị; nhiều giá trị; tập nhãn; số thực; không nhãn | q04 |
| Phân loại bài toán | nhãn rời rạc viết bằng số | q05 |
| Đọc overfitting | lỗi học thấp, lỗi mới cao | q14, q16, tl2 |
| Đọc overfitting | cả hai lỗi cao | q14, q16, tl2 |
| Đọc overfitting | hai lỗi thấp, triển khai kém | q19 |
| Đọc overfitting | chênh ít nhưng vẫn overfit theo định nghĩa | q14 |

## 4. Hiểu sai
12/12 mã T1–T12 có câu bắt được: T1–T9 ở mục 7 của ch01.md, T10–T12 ở mục 5 của ch01-nang-cao.md.

## 5. Bốn góc hỏi của mỗi thuật toán
Bài này không dạy thuật toán nào. Bỏ qua.

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Khái niệm | q01, q02 | q03, q05, q07, q09, q11, q12, q13, q15 | q04, q06, q14, q16, q17 | q18, q19, q20 | q21 | |
| Quy trình | | q08, q10 | q22, tl1 | tl2 | | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 17/17 | 100% |
| Mục tiêu có câu | 10/10 | 100% |
| Lớp đầu vào | 6/6 | 100% |
| Hiểu sai | 12/12 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q15 (ý 20 đã có q16). Giữ vì là đồ thị duy nhất có số thật trong slide.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** Ý 2 (q01).
3. **Đúng hết mà vẫn chưa làm được gì?** Tự viết (T, P, E) cho một yêu cầu mới bằng lời của mình.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
