# Bài 4 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch04.md](ch04.md).

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Cây biểu diễn hàm; tập luật IF-THEN | 4 | ● | q03 |
| 2 | Nút trong, nhánh, lá | 8 | ● | q01 |
| 3 | Dự đoán bằng cách đi từ gốc tới lá | 5, 6, 8 | ● | q02, tl1 |
| 4 | Đường đi là AND, cây là OR | 9, 10 | ● | q03 |
| 5 | Bài toán phân lớp, thuộc tính định danh | 7 | ○ | nền của mọi câu |
| 6 | ID3 tham lam, từ trên xuống | 11 | ● | q08, q13 |
| 7 | Điều kiện dừng: thuần, hết thuộc tính | 11, 12 | ● | q08, q11 |
| 8 | Nhánh rỗng lấy đa số tại nút | 12 | ● | q10, tl1 |
| 9 | Mỗi thuộc tính tối đa một lần trên một đường | 11, 12 | ● | q08 |
| 10 | Thuộc tính có tính phân biệt | 13 | ● | q06 |
| 11 | Entropy: công thức, 0·log 0 = 0 | 14 | ● | q05 |
| 12 | Giá trị biên của entropy | 15 | ● | q04, q05 |
| 13 | Entropy trong lý thuyết thông tin (số bit) | 14 | ○ | q04 (lời giải) |
| 14 | Gain: công thức, ý nghĩa | 16, 18 | ● | q06, q07, q09 |
| 15 | Chọn thuộc tính ở gốc và ở nút con | 19, 20 | ● | q09, q27, tl1 |
| 16 | Một cây, không quay lui, tối ưu cục bộ | 21 | ● | q12, q13 |
| 17 | Nhiều cây cùng khớp; ưu tiên cây đơn giản, gain cao gần gốc | 22, 23 | ● | q12, q13 |
| 18 | Nhiễu làm cây phức tạp | 25 | ● | q14 |
| 19 | Accuracy huấn luyện tăng, kiểm tra giảm | 26 | ● | q15 |
| 20 | Dừng sớm và tỉa sau | 27 | ● | q15, q16 |
| 21 | Tập validation để tỉa | 27 | ● | q16, q17 |
| 22 | Gain thiên vị thuộc tính nhiều giá trị | 28 | ● | q18, q19 |
| 23 | Gain ratio | 28 | ● | q19 |
| 24 | Rời rạc hóa thuộc tính thực | 29 | ● | q21 |
| 25 | Hai cách điền giá trị thiếu | 29 | ● | q20 |
| 26 | Chi phí thuộc tính | 24 | ○ | bỏ trống |
| 27 | Rừng: trung bình dự đoán của nhiều cây | 30, 32 | ● | q22, q25, tl2 |
| 28 | Tập con thuộc tính ngẫu nhiên tại mỗi nút | 32, 33 | ● | q22, q24, tl2 |
| 29 | Bagging, lấy mẫu có hoàn lại | 32, 33 | ● | q22, tl2 |
| 30 | Không tỉa cây trong rừng | 32, 33 | ● | q22 |
| 31 | Các cây phải khác nhau | 30 | ● | q23, q26 |
| 32 | Kết quả so sánh thực nghiệm; ít biết về lý thuyết | 31, 34 | ○ | bỏ trống |

Ý phụ bỏ trống: #26 slide chỉ đặt câu hỏi, không có nội dung; #32 là thuộc số liệu, không đo năng lực.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01 | q02 | q03 | |
| MT2 | | q04, q05 | | |
| MT3 | q07 | q06 | q09, tl1 | q27 |
| MT4 | | q08 | q10, q11, tl1 | |
| MT5 | | q13 | | q12 |
| MT6 | | | q14, q15, q16 | q17 |
| MT7 | | q18 | q19, q20, q21 | |
| MT8 | | q22, q23, q25 | q24, tl2 | q26 |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| Entropy | thuần; 50/50; lệch; nhiều hơn 2 lớp | q05 |
| ID3 | nút thuần | q09, tl1 |
| ID3 | hòa gain | q12 (A, B cùng gain 0) |
| ID3 | giá trị không có mẫu | q10, tl1 |
| ID3 | hết thuộc tính, mẫu mâu thuẫn | q11 |
| ID3 | thuộc tính đã dùng | q08 |
| ID3 | mẫu nhiễu | q14 |
| Gain | thuộc tính rất nhiều giá trị | q18, q19 |
| Tiền xử lý | thuộc tính thực; giá trị thiếu | q21; q20 |
| Rừng | mẫu lặp và mẫu không được chọn | tl2 |
| Rừng | thuộc tính tốt nhất nằm ngoài S; S là toàn bộ | q24, tl2; q26 |
| Rừng | hồi quy; phân lớp | q25 |

## 4. Hiểu sai
18/18 mã S1–S18 có câu bắt được, xem mục 7 của blueprint. Với hiểu sai ra số (S1–S4, S18), `check-ch04.js` kiểm rằng kết quả sai bị chấm sai. Ngoại lệ: S3 (ln) không phát hiện được ở ô gain ratio, vì đổi cơ số triệt tiêu ở tỉ số; ô gain và SplitInformation cùng câu bắt được.

## 5. Bốn góc hỏi của mỗi thuật toán
| Thuật toán | Tối ưu gì | Một bước làm gì | Khi nào dừng/hỏng | Siêu tham số tăng thì sao |
|---|---|---|---|---|
| ID3 | q07 | q09, tl1 | q10, q11, q12, q14 | q15 (cỡ cây) |
| Tỉa sau | q16 | q16 | q17 | q15 |
| Rừng ngẫu nhiên | – (không tối ưu một hàm chung) | q22, q24, tl2 | q23 | q26 |

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Sự kiện | q01 | | | | | |
| Khái niệm | q07 | q04, q13, q18, q23 | q03, q14, q15 | q12, q26 | q17 | |
| Quy trình | | q02, q05, q06, q08, q22, q25 | q09, q10, q11, q16, q19, q20, q21, q24, tl1, tl2 | q27 | | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 28/28 | 100% |
| Mục tiêu có câu | 8/8 | 100% |
| Lớp đầu vào | 12/12 | 100% |
| Hiểu sai | 18/18 | 100% |
| Thuật toán có ≥ 3/4 góc | 3/3 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q07 (ý 14 đã có q06, q09) và q13 (ý 16–17 đã có q12). Giữ q07 để bắt nhầm lẫn "gain là entropy còn lại", mà slide tr.16 dễ gây ra; giữ q13 làm bước đệm mức 2 trước q12.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** Chỉ ý 2 (tên các thành phần của cây); nó được dùng lại ngầm ở q02 và tl1.
3. **Đúng hết mà vẫn chưa làm được gì?** Tự vẽ cây trên giấy và viết lập luận: web chỉ kiểm được điểm kiểm tra. Chạy rừng bằng thư viện cũng chưa đo, slide không có code.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
