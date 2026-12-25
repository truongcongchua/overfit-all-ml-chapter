# Bài 12 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch12.md](ch12.md), [ch12-nang-cao.md](ch12-nang-cao.md). Bảng này tính cả hai bản.

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Giỏ hàng, giao dịch | 6, 7 | ● | q28 |
| 2 | Itemset, support | 8, 9, 15 | ● | q01, q02 |
| 3 | Tập phổ biến, ngưỡng ≥ | 8, 9 | ● | q22, q08 |
| 4 | Support của luật là P(X∪Y), nghĩa là có cả hai | 10 | ● | q04, q03 |
| 5 | Confidence | 10, 11 | ● | q03, q13 |
| 6 | Bài toán ARM, hai ngưỡng, hai bước | 12, 23 | ● | q21, q32 |
| 7 | Không gian tìm kiếm 2^d | 12, 24 | ● | q06 |
| 8 | Ứng dụng | 13 | ○ | bỏ trống |
| 9 | Phản đơn điệu và hệ quả | 15, 16, 25 | ● | q05, q06 |
| 10 | Số luật 2^k − 2 | 17 | ● | q12 |
| 11 | Luật từ tập phổ biến không cần kiểm support | 17, 33 | ● | q15 |
| 12 | Confidence theo vế trái, tỉa luật | 18, 19, 34 | ● | q14, tl2 |
| 13 | Hạn chế của support–confidence | 20 | ● | q16, q18, q29, tl3 |
| 14 | Interest, conviction, reliability, CF | 21 | ● | q17, q29, q31, tl3 |
| 15 | Vòng lặp Apriori, điều kiện dừng | 26, 43 | ● | q07, q11 |
| 16 | Đếm support | 27 | ● | q08, q20, q23 |
| 17 | C2 từ các mục phổ biến | 28, 30 | ● | q10 |
| 18 | Ghép và tỉa với k > 1 | 28 | ● | q09, q24 |
| 19 | Ví dụ trên dàn | 29–32 | ● | q10, q08 |
| 20 | Lưu số đếm để tính confidence nhanh | 33 | ○ | q13 (lời giải) |
| 21 | Bộ dữ liệu Groceries | 36 | ○ | bỏ trống |
| 22 | Apyori và kết quả | 37–39 | ○ | q30 |
| 23 | mlxtend | 40–42 | ● | q19 |
| 24 | Số luật giảm khi confidence tăng (đồ thị) | 42 | ○ | q21 |
| 25 | Cài Apriori bằng Python | 43–46 | ● | q20 |

Ý phụ bỏ trống: #8 chỉ là danh sách; #21 là mô tả dữ liệu.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01 | q02, q04, q22 | | |
| MT2 | | q03 | | |
| MT3 | | q05 | q06 | |
| MT4 | | q07, q10 | q08, q09, q11, q21, tl1 | |
| MT5 | | q12, q15 | q13, q14, tl2 | |
| MT6 | | q16 | q17, q18 | |
| MT7 | | q19 | q20 | q30 |
| NC1 | | | q24 | q23 |
| NC2 | | | | q25, q26, q27 |
| NC3 | | | | q29, tl3 |
| NC4 | | | q28 | q31, q32 |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| Apriori | mục đơn không phổ biến | q08, q10, q23 |
| Apriori | mọi mục đều phổ biến | tl1 |
| Apriori | ứng viên bị tỉa trước khi đếm | q08, q09, q24, tl1 |
| Apriori | ứng viên qua tỉa nhưng đếm không đủ | q08, q23, tl1 |
| Apriori | số đếm đúng bằng ngưỡng | q08, q22, tl1 |
| Apriori | tập ứng viên rỗng, dừng | q11 |
| Apriori | giao dịch trùng nhau | tl1 |
| Sinh luật | confidence = 1 | q03, tl1 |
| Sinh luật | confidence đúng bằng ngưỡng | tl2 |
| Sinh luật | một luật hỏng kéo theo luật khác | q14, tl2 |
| Độ đo | interest > 1; < 1 | q17, q18, tl3; q16, q29, tl1 |
| Độ đo | luật hiếm nhưng chắc | q32, tl3 |

## 4. Hiểu sai
21/21 mã M1–M21 có câu bắt được: M1–M15 ở mục 7 của ch12.md, M16–M21 ở mục 5 của ch12-nang-cao.md. Với hiểu sai ra số hoặc ra tập, script kiểm rằng kết quả sai bị chấm sai.

## 5. Bốn góc hỏi của mỗi thuật toán
| Thuật toán | Tối ưu gì | Một bước làm gì | Khi nào dừng/hỏng | Siêu tham số tăng thì sao |
|---|---|---|---|---|
| Apriori | – (tìm **mọi** tập đạt ngưỡng) | q07, q08, q09 | q11, q23 | q21, q32 |
| Sinh luật | – (tìm mọi luật đạt ngưỡng) | q13 | q14, tl2 | q21 |

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Khái niệm | q01 | q04, q05, q15, q16 | q06, q21, q28 | q25, q26, q27, q31 | q29, tl3 | |
| Quy trình | | q02, q03, q07, q10, q12, q19, q22 | q08, q09, q11, q13, q14, q17, q18, q20, q24, tl1, tl2 | q23, q30 | q32 | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 20/20 | 100% |
| Mục tiêu có câu | 11/11 | 100% |
| Lớp đầu vào | 12/12 | 100% |
| Hiểu sai | 21/21 | 100% |
| Thuật toán có ≥ 3/4 góc | 2/2 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q01 (ý 2 đã có q02) và q18 (ý 13 đã có q16, q29). Giữ q01 làm câu khởi động; giữ q18 vì là câu duy nhất so nhiều luật bằng nhiều độ đo ở mức 3.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** Không có.
3. **Đúng hết mà vẫn chưa làm được gì?** Chạy thư viện trên dữ liệu thật và tự chọn ngưỡng; trình bày bảng đếm trên giấy.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
