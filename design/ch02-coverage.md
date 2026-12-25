# Bài 2 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch02.md](ch02.md), [ch02-nang-cao.md](ch02-nang-cao.md). Bảng này tính cả hai bản.

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Phân bổ thời gian | 4 | ○ | thẻ 1 |
| 2 | Vì sao tiền xử lý; đầu ra là vectơ, ma trận | 5, 16 | ● | q01 |
| 3 | Lấy mẫu là gì, vì sao | 8 | ● | q03 |
| 4 | Đa dạng, không lệch | 9, 10 | ● | q03, q23 |
| 5 | Ba cách thu thập | 6, 11 | ● | q04 |
| 6 | Các bước thu thập báo | 12–15 | ● | q05 |
| 7 | Đầy đủ | 17, 19 | ● | q02, q07 |
| 8 | Trung thực, nhiễu có hệ thống | 17, 19 | ● | q02, q18 |
| 9 | Đồng nhất | 17, 21 | ● | q02, q17, tl3 |
| 10 | Có cấu trúc | 17, 22 | ● | q02 |
| 11 | Ngoại lai, nhiễu | 19 | ● | q18, q21, tl3 |
| 12 | Bỏ mẫu hay điền thêm | 19 | ● | q07, q25 |
| 13 | Năm cách điền thiếu | 20 | ● | q06, q20, q25, tl1 |
| 14 | Tích hợp nguồn | 18, 22 | ● | tl3 |
| 15 | Mức ngữ nghĩa | 23, 24 | ● | q14, q26 |
| 16 | One-hot | 25 | ● | q08, tl1 |
| 17 | Rời rạc hóa | 25 | ● | q12 |
| 18 | Chuẩn hóa | 25 | ● | q09, q10, q11, q21, q22 |
| 19 | Ba chiến lược giảm dữ liệu | 26 | ● | q13 |
| 20 | Tách từ, từ điển, tf-idf | 25, 28–30 | ● | q05, q15, q16, q19, q24, tl2 |
| 21 | Từ dừng | 30 | ● | tl2 |
| 22 | Tóm tắt | 31 | ○ | các câu trên |

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01 | q05 | | |
| MT2 | | q03, q04 | | |
| MT3 | | q02, q17, q18 | | tl3 |
| MT4 | | q07 | q06, tl1 | |
| MT5 | | q11 | q08, q09, q10, q12 | |
| MT6 | | q13, q14 | q26 | |
| MT7 | | q16 | q15, q19 | |
| NC1 | | | | q20, q25 |
| NC2 | | | q22 | q21 |
| NC3 | | | | q23 |
| NC4 | | | | q24, tl2 |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| Điền thiếu | biết lớp; không biết lớp | q06; tl1 (mẫu mới) |
| Điền thiếu | cột thiếu quá nửa | q07 |
| Điền thiếu | thiếu không ngẫu nhiên | q25 |
| Chuẩn hóa | max = min | q11 |
| Chuẩn hóa | giá trị mới ngoài khoảng của tập học | q10 |
| Chuẩn hóa | có ngoại lai | q21 |
| One-hot | thuộc tính không có thứ tự | q08 |
| One-hot | giá trị chưa gặp | tl1 |
| Rời rạc hóa | phân bố lệch | q12 |
| tf-idf | từ có ở mọi văn bản | q15, tl2 |
| tf-idf | từ lặp nhiều lần trong một văn bản | q15 |
| tf-idf | tập văn bản đổi | q24 |

## 4. Hiểu sai
16/16 mã S1–S16 có câu bắt được: S1–S11 ở mục 7 của ch02.md, S12–S16 ở mục 5 của ch02-nang-cao.md. Với hiểu sai ra số, script kiểm rằng kết quả sai bị chấm sai.

## 5. Bốn góc hỏi của mỗi thuật toán
| Thuật toán | Nhằm mục đích gì | Một bước làm gì | Khi nào hỏng | Đổi điều kiện thì sao |
|---|---|---|---|---|
| Chuẩn hóa | q22 | q09 | q11, q21 | q10 |
| tf-idf | q16 | q15, q19 | tl2 | q24 |
| Điền thiếu | q07 | q06 | q20, q25 | tl1 |

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Khái niệm | q01 | q02, q03, q04, q13, q14, q16, q18 | q26 | q21, q24 | q17, q25 | |
| Quy trình | | q05, q07, q11 | q06, q08, q09, q10, q12, q15, q19, q22, tl1 | q20, q23, tl2 | tl3 | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 20/20 | 100% |
| Mục tiêu có câu | 11/11 | 100% |
| Lớp đầu vào | 12/12 | 100% |
| Hiểu sai | 16/16 | 100% |
| Thuật toán có ≥ 3/4 góc | 3/3 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q17 (ý 9 đã có q02, tl3). Giữ vì là câu duy nhất hỏi cách **xử lý** một mâu thuẫn có trong slide.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** Ý 2 (q01), về bản chất là định nghĩa.
3. **Đúng hết mà vẫn chưa làm được gì?** Viết trình thu thập thật, dùng bộ tách từ tiếng Việt, làm PCA.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
